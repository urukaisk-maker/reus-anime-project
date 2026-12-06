const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const pkg = require("./package.json");

const app = express();
const PORT = process.env.PORT || 5000;

// Directori d'escriptura. En un host amb volum persistent (Koyeb, Render, VPS)
// apunta'l al punt de muntatge:  DATA_DIR=/var/data
const BUNDLED_DATA = path.join(__dirname, "data");
const DATA_DIR = process.env.DATA_DIR || BUNDLED_DATA;

// CORS: "*" per defecte; en producció restringeix-ho a la teva web:
//   ALLOWED_ORIGINS=https://reus-anime-project.vercel.app,http://localhost:5173
const ORIGINS = String(process.env.ALLOWED_ORIGINS || "*")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const lastPost = new Map();
const COOLDOWN_MS = 20_000;

// Darrere de Nginx / Docker / Koyeb, perquè el cooldown per IP funcioni.
app.set("trust proxy", 1);

app.use(
  cors({
    origin: ORIGINS.includes("*") ? true : ORIGINS,
    methods: ["GET", "POST"],
    maxAge: 86400
  })
);
app.use(express.json({ limit: "64kb" }));

function ensureDataDir() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error("No s'ha pogut crear DATA_DIR:", DATA_DIR, err.message);
  }
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

// Escriptura atòmica: escriu a un temporal i renombra, per no deixar
// el fitxer a mitges si el procés mor (o el contenidor es reinicia).
function writeJson(file, data) {
  ensureDataDir();
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmp, file);
}

// db.json és de només lectura: si el volum encara no en té una còpia,
// es llegeix la que ve dins de la imatge.
function dbFile() {
  const inVolume = path.join(DATA_DIR, "db.json");
  return fs.existsSync(inVolume) ? inVolume : path.join(BUNDLED_DATA, "db.json");
}

function messagesFile() {
  ensureDataDir();
  const file = path.join(DATA_DIR, "messages.json");
  if (!fs.existsSync(file)) writeJson(file, []);
  return file;
}

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "reus-anime-backend",
    version: pkg.version,
    author: "Manuel Casimiro Carrasco",
    uptime: Math.round(process.uptime()),
    storage: {
      dir: DATA_DIR,
      persistent: path.resolve(DATA_DIR) !== path.resolve(BUNDLED_DATA),
      writable: (() => {
        try {
          ensureDataDir();
          fs.accessSync(DATA_DIR, fs.constants.W_OK);
          return true;
        } catch {
          return false;
        }
      })()
    },
    cors: ORIGINS
  });
});

app.get("/api/data", (_req, res) => {
  try {
    res.json(readJson(dbFile()));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo leer la base de datos." });
  }
});

app.get("/api/locations/:id", (req, res) => {
  try {
    const data = readJson(dbFile());
    const loc = data.locations.find((l) => l.id === req.params.id);
    if (!loc) return res.status(404).json({ error: "Localización no encontrada." });
    res.json(loc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error leyendo la base de datos." });
  }
});

app.get("/api/categories", (_req, res) => {
  try {
    const data = readJson(dbFile());
    res.json(data.categories || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error leyendo categorías." });
  }
});

app.get("/api/people", (_req, res) => {
  try {
    const data = readJson(dbFile());
    res.json(data.people || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error leyendo gente." });
  }
});

app.get("/api/future", (_req, res) => {
  try {
    const data = readJson(dbFile());
    res.json(data.future || { intro: "", visions: [], timeline: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error llegint l'arxiu 2077." });
  }
});

app.get("/api/messages", (_req, res) => {
  try {
    res.json(readJson(messagesFile()));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error leyendo mensajes." });
  }
});

app.post("/api/messages", (req, res) => {
  try {
    const { author, text } = req.body || {};
    const cleanAuthor = String(author || "").trim();
    const cleanText = String(text || "").trim();

    if (!cleanAuthor || !cleanText) {
      return res.status(400).json({ error: "Falten 'author' o 'text'." });
    }
    if (cleanAuthor.length > 40) {
      return res.status(400).json({ error: "El nom no pot superar els 40 caràcters." });
    }
    if (cleanText.length > 250) {
      return res.status(400).json({ error: "El missatge no pot superar els 250 caràcters." });
    }

    const ip = req.ip || req.connection.remoteAddress || "unknown";
    const now = Date.now();
    const last = lastPost.get(ip);
    if (last && now - last < COOLDOWN_MS) {
      const wait = Math.ceil((COOLDOWN_MS - (now - last)) / 1000);
      return res.status(429).json({ error: `Espera ${wait}s abans d'enviar un altre missatge.` });
    }
    lastPost.set(ip, now);

    const messages = readJson(messagesFile());
    const msg = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      author: cleanAuthor,
      text: cleanText,
      likes: 0,
      createdAt: new Date().toISOString()
    };
    messages.unshift(msg);
    writeJson(messagesFile(), messages.slice(0, 200));
    res.status(201).json(msg);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error guardant el missatge." });
  }
});

app.post("/api/messages/:id/like", (req, res) => {
  try {
    const messages = readJson(messagesFile());
    const idx = messages.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: "Missatge no trobat." });
    }
    messages[idx].likes = (messages[idx].likes || 0) + 1;
    writeJson(messagesFile(), messages);
    res.json(messages[idx]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error guardant el kudo." });
  }
});

// 404 en JSON per a rutes d'API desconegudes (la resta les resol Nginx / Vite).
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Ruta d'API no trobada." });
});

app.listen(PORT, () => {
  console.log(`Backend Reus Anime 2077 escoltant a http://localhost:${PORT}`);
  console.log(`Dades a: ${DATA_DIR}${path.resolve(DATA_DIR) === path.resolve(BUNDLED_DATA) ? " (dins del contenidor: efímer!)" : " (volum persistent)"}`);
  console.log(`CORS: ${ORIGINS.join(", ") || "(cap)"}`);
  console.log(`Salut: http://localhost:${PORT}/health`);
  console.log("Autor: Manuel Casimiro Carrasco · @urukaisk-maker");
});
