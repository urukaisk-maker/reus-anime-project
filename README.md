<div align="center">

# REUS // TARRAGONA · NEON EDITION 2077

**El patrimoni del Camp de Tarragona, convertit en un panell RPG de neó.**

Zones reals · Missions de desenvolupador · Inventari llegendari · Còdex cultural · Un arxiu del futur

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Node](https://img.shields.io/badge/Node-20-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)](https://docs.docker.com/compose/)
[![CI](https://img.shields.io/badge/CI-Docker%20build-2ea44f?style=flat-square&logo=githubactions&logoColor=white)](.github/workflows/docker-build.yml)

[El projecte](#-què-és-això) · [Vista prèvia](#-vista-prèvia) · [Futur 2077](#-futur-2077--el-futur-de-reus-i-tarragona) · [Arrencar](#-arrencar-en-local) · [API](#-api) · [Autor](#-autor)

</div>

---

## 🌸 Què és això

Un panell web interactiu on cada racó real de **Reus** i **Tarragona** és una carta col·leccionable: el Campanar de Sant Pere és una masmorra vertical, la Casa Navàs un gremi de disseny, l'Amfiteatre de Tarraco una arena. Al voltant d'aquestes zones hi ha missions de desenvolupador, un inventari de vermut i avellanes, un còdex de cultura popular i un mur de missatges obert.

La novetat de la versió **2.0** és **Futur 2077**: sis imatges generades amb IA que imaginen com seran la Plaça de Prim, el Campanar, el Mercat Central, l'Amfiteatre, el Balcó del Mediterrani i la Catedral d'aquí a cinquanta anys, acompanyades d'una línia temporal de 2026 a 2077.

> Projecte personal de **Manuel Casimiro Carrasco** ([@urukaisk-maker](https://github.com/urukaisk-maker)), desenvolupador a Reus amb base operativa a Tarragona.
> Més a [urukais.com](https://urukais.com) · El llibre obert a [libro.urukais.com](https://libro.urukais.com/).

---

## 🖼️ Vista prèvia

| Reus · 2077 | Tarragona · 2077 |
|:---:|:---:|
| ![Plaça de Prim el 2077](frontend/public/img/futur/reus-2077-placa-prim.jpg) | ![Amfiteatre de Tarraco el 2077](frontend/public/img/futur/tarragona-2077-amfiteatre.jpg) |
| **Plaça de Prim · Districte Zero** | **Amfiteatre de Tarraco · Arena de combat** |
| ![Campanar de Sant Pere el 2075](frontend/public/img/futur/reus-2077-campanar.jpg) | ![Balcó del Mediterrani el 2077](frontend/public/img/futur/tarragona-2077-balco.jpg) |
| **Campanar de Sant Pere · Nucli de dades** | **Balcó del Mediterrani · Mirador orbital** |

<sub>Totes les imatges del futur són generades amb IA i formen part de l'arxiu 2077 del projecte. Les zones "reals" conserven les fotografies originals del patrimoni.</sub>

---

## ⚡ Funcionalitats

| Mòdul | Què hi trobes |
|---|---|
| **Zones** | 10 llocs reals de Reus i Tarragona amb foto, nivell, poder, raresa (R / SR / SSR), recompensa i modal hologràfic. Cercador i filtre per ciutat. |
| **Futur 2077** | 6 visions generades amb IA + línia temporal 2026 → 2077 + modal d'arxiu amb fitxa tècnica. |
| **Missions** | 9 missions de desenvolupador amb dificultat, barra de progrés i recompensa. |
| **Inventari** | 10 objectes llegendaris del Camp (vermut, avellana, Mulassa, Drac…) amb efecte i raresa. |
| **Còdex** | 5 categories culturals desplegables (història, modernisme, gastronomia, festes, cultura popular) i 13 personatges històrics. |
| **Mur** | Missatges públics amb àlies, cooldown de 20 s per IP, límit de 250 caràcters i sistema de *kudos* amb memòria local. |
| **Portal de l'autor** | Botó **urukais.com** que obre una **finestra emergent centrada** (amb *fallback* a pestanya nova si el navegador la bloqueja). |
| **Detalls** | CyberRain en canvas, HUD amb rellotge local, efectes de so amb Web Audio, ràdio synthwave opcional, disseny responsive i suport de `prefers-reduced-motion`. |

---

## 🧱 Stack

| Capa | Tecnologia |
|---|---|
| Frontend | React 18 · Vite 5 · CSS propi (sense frameworks) |
| Backend | Node.js 20 · Express 4 · persistència en JSON |
| Infra | Docker · Docker Compose · Nginx (proxy `/api`) · GitHub Actions |
| Tipografia | Orbitron · Rajdhani · JetBrains Mono |
| Imatge | 6 il·lustracions generades amb IA (arxiu 2077) |

---

## 🚀 Arrencar en local

### Opció A — Docker (recomanat)

```bash
git clone https://github.com/urukaisk-maker/reus-anime-project.git
cd reus-anime-project
sudo docker compose up -d --build
```

| Servei | URL per defecte | Canviar el port |
|---|---|---|
| Panell | http://localhost:3080 | `FRONTEND_PORT=3000 docker compose up` |
| API | http://localhost:5000/api/data | `BACKEND_PORT=5050 docker compose up` |
| Salut | http://localhost:5000/health | — |

```bash
docker compose logs -f   # logs en directe
docker compose down      # aturar
```

O amb les dreceres del repo (`make help` per veure-les totes):

```bash
make up        # arrenca en segon pla i et diu el port exacte
make logs
make down
make doctor    # diagnòstic: ports, versions, API
```

> **Important:** `docker compose up` sense `-d` deixa els contenidors en primer pla.
> Si tanques la terminal o fas `Ctrl+C`, **s'aturen**. Fes servir `-d` (o `make up`).

> **Per què el 3080 i no el 3000?** Perquè el 3000 és el port més disputat: si hi tens
> qualsevol altra app (Pardo Agenda, un dashboard, un `npm run dev`…), el contenidor no
> pot publicar-hi i sembla que "no funcioni".
>
> Pots canviar-lo quan vulguis:
>
> ```bash
> FRONTEND_PORT=4000 docker compose up --build   # → http://localhost:4000
> ```
>
> O deixar-lo fixat en un `.env` al costat del `docker-compose.yml`:
>
> ```bash
> echo "FRONTEND_PORT=4000" >> .env
> ```

### Opció B — Node directe (desenvolupament)

```bash
# Terminal 1 · API
cd backend
npm install
npm run dev          # http://localhost:5000

# Terminal 2 · Frontend
cd frontend
npm install
npm run dev          # http://localhost:5173 (proxy /api → 5000)
```

---

## 📁 Estructura

```
reus-anime-project/
├── backend/
│   ├── server.js              # API Express + validació + cooldown
│   └── data/
│       ├── db.json            # perfil, zones, missions, inventari, còdex, arxiu 2077
│       └── messages.json      # mur públic (persistència)
├── frontend/
│   ├── index.html
│   ├── public/img/            # fotos del patrimoni + /futur (6 imatges IA)
│   └── src/
│       ├── App.jsx            # estat, rutes internes i composició
│       ├── config.js          # enllaços, accions i finestra emergent
│       ├── components/        # TopNav, Hero, FutureVisions, Footer, mur, cards…
│       ├── pages/             # Portfolio, Legal, 404
│       ├── styles/cyberpunk.css
│       └── utils/audio.js
├── docker-compose.yml
├── Dockerfile.koyeb
└── .github/workflows/docker-build.yml
```

---

## 🌐 API

| Mètode | Endpoint | Descripció |
|---|---|---|
| `GET` | `/health` | Estat, versió i uptime del servei |
| `GET` | `/api/data` | Totes les dades del panell |
| `GET` | `/api/locations/:id` | Una zona concreta |
| `GET` | `/api/categories` | Categories del còdex |
| `GET` | `/api/people` | Personatges històrics |
| `GET` | `/api/future` | Arxiu 2077 (visions + línia temporal) |
| `GET` | `/api/messages` | Missatges del mur |
| `POST` | `/api/messages` | Enviar missatge (`author`, `text`) |
| `POST` | `/api/messages/:id/like` | Donar un kudo |

**Exemple**

```bash
curl http://localhost:5000/api/future | jq '.visions[0].name'
# "Plaça de Prim · Districte Zero"

curl -X POST http://localhost:5000/api/messages \
  -H "Content-Type: application/json" \
  -d '{"author":"urukais","text":"Visc a Reus i això és patrimoni digital."}'
```

> El backend aplica `trust proxy`, limit de 64 kB al body, validació de longitud, cooldown per IP i retorna 404 en JSON per a rutes d'API desconegudes.

---

## 🌆 Futur 2077 — el futur de Reus i Tarragona

L'arxiu parteix del patrimoni real i l'estira cap al 2077 sense inventar-se una altra ciutat:

| Any | Coordenada | Idea |
|---|---|---|
| 2077 | Plaça de Prim | L'estàtua de Prim és una projecció hologràfica; el vermut, sintètic; el mercat de dades, sota els porxos. |
| 2075 | Campanar de Sant Pere | La torre allotja el nucli de dades del Camp i goteja codi per les façanes. |
| 2071 | Mercat Central | Ferro i vidre intactes; etiquetes AR, robòtica de barra i calçots traçables. |
| 2077 | Amfiteatre de Tarraco | Les grades romanes s'omplen per a combats hologràfics. |
| 2077 | Balcó del Mediterrani | Granges verticals flotants, airships i una onada hologràfica de 30 metres. |
| 2073 | Catedral de Tarragona | Vitralls hologràfics i un rosetó projectat des del campanar. |

La línia temporal connecta el present (2026) amb aquestes visions: Xarxa Camp (2034), Vermut 2.0 (2045), Tarraco Vertical (2058) i Districte Zero (2077).

> **Nota artística:** són simulacions generades amb IA, no plànols ni prediccions. El codi i el text són meus; les imatges existixen per fer visible el relat.

---

## 🎨 Sistema de disseny

- **Paleta:** magenta `#ff2fa4`, cian `#22e6ff`, violeta `#8b5cf6`, llima `#c6ff4a` sobre negre violeta `#05030d`.
- **Tipografia:** Orbitron per a display, Rajdhani per a text, JetBrains Mono per a HUD i dades.
- **Components:** targetes amb vora de raresa, HUD amb *brackets*, modals amb revelat, bafarades de filtres, banner del llibre.
- **Accessibilitat:** contrast alt, `focus-visible` a tots els controls, `aria-current` a la navegació, *skip link* i mode `prefers-reduced-motion`.
- **Responsive:** 1180 / 1024 / 900 / 720 / 480 px, amb menú lateral al mòbil.

---

## 🩺 Doctor (saber en quin port es veu)

Si no saps si el panell està aixecat, en quin port o si és la versió nova:

```bash
bash scripts/doctor.sh
```

Comprova `.env`, contenidors, ports publicats (`docker port`), tots els candidats
(3000, 3080, 5173, 8080), la versió real del panell a cada URL i la salut de l'API.
Et diu exactament quina URL obrir.

---

## 🧯 Problemes habituals

| Símptoma | Causa | Solució |
|---|---|---|
| A `localhost:3000` surt **una altra aplicació** (una agenda, un dashboard…) | Un altre projecte ocupa el port 3000 | Obre el **3080** (port per defecte del projecte) o para l'altre projecte (`docker ps`, `docker stop <nom>`) |
| Segueixo veient el disseny antic, el footer vell o sense imatges | Bundle JS en caché o imatge Docker antiga | `docker compose down && docker compose up --build --force-recreate` + **Ctrl+Shift+R** |
| Els enllaços `urukais.com` / `El llibre` no fan res | Versió antiga del JS carregada | `curl -s localhost:3080/ -o /tmp/p.html && grep app-version /tmp/p.html` → ha de dir `2.0.1` |
| Les imatges del 2077 donen 404 | Build antic sense `public/img/futur` | Reconstrueix la imatge del frontend (`--build` sense caché: `docker compose build --no-cache frontend`) |
| Tanco la terminal i el panell deixa de respondre | `docker compose up` en **primer pla**: `Ctrl+C` atura els contenidors | Arrenca en segon pla: `sudo docker compose up -d --build` (o `make up`) |
| `permission denied ... unix:///var/run/docker.sock` | El teu usuari no pot parlar amb el dimoni de Docker | Prefixa `sudo` (`sudo docker compose ps`) o afegeix-te al grup: `sudo usermod -aG docker $USER` i torna a entrar a la sessió |
| `docker compose ps` surt buit | No hi ha contenidors aixecats | `sudo docker compose up -d --build` i després `sudo docker port reus-anime-frontend` |
| El mur diu *Error de connexió* | El backend no escolta o Nginx no el troba | `curl localhost:5000/health` i `docker compose logs backend` |
| El cooldown del mur no funciona darrere de proxy | Cal confiar en el proxy | Ja configurat: `app.set("trust proxy", 1)` |

**Saber quin projecte ocupa un port**

```bash
sudo ss -lptn 'sport = :3000'      # canvia el port que vulguis comprovar
docker ps --format '{{.Names}}\t{{.Ports}}'
```

---

## 🐳 Desplegament

```bash
# Producció amb Compose
docker compose up -d --build

# Només imatges
docker build -t reus-anime-backend ./backend
docker build -t reus-anime-frontend ./frontend
```

- Nginx serveix el build de Vite i fa proxy de `/api` cap al backend (`BACKEND_PRIVATE_DOMAIN`).
- `Dockerfile.koyeb` inclou el desplegament de la pila completa a Koyeb.
- El workflow `Docker Build Check` valida `docker compose config` i construeix les imatges a cada push i PR.

---

### ▲ Vercel (panell estàtic)

El panell es pot publicar com a web estàtica: les dades viatgen al build.

- `scripts/sync-data.mjs` copia `backend/data/db.json` a `frontend/src/data/snapshot.json`
  (s'executa sol amb `prebuild`).
- Si `/api/data` no respon, l'app fa servir el snapshot: **zones, futur 2077, missions,
  inventari i còdex funcionen igual**. El mur queda en **mode lectura** i ho explica.
- El peu mostra l'origen: `DADES: API` o `DADES: SNAPSHOT`.

Configuració del projecte a Vercel:

| Camp | Valor |
|---|---|
| Root Directory | **`frontend`** (imprescindible) |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

> **Per què no "Services"?** Vercel detecta el monorepo i proposa desplegar
> `backend` (Express) + `frontend` com a serveis. No és bona idea aquí: el backend
> desa els missatges en un JSON al disc, i les funcions de Vercel tenen el sistema
> de fitxers **efímer i de només lectura** — el mur i els kudos es trencarien.
> Publica només el frontend (snapshot) i, si vols el mur actiu, allotja l'Express
> en un contenidor (Koyeb/Render) i apunta-hi `VITE_API_URL`.

`frontend/vercel.json` ja fixa framework, comandes, output i capçaleres de caché,
així que l'import només necessita el *Root Directory* correcte.

Si el backend viu en un altre host (Koyeb, Render, un VPS…), defineix la variable i
redeploya; el mur i els kudos tornaran a funcionar:

```bash
VITE_API_URL=https://el-teu-backend.example.com
```

Regenerar el snapshot a mà:

```bash
node scripts/sync-data.mjs   # o: cd frontend && npm run sync:data
```

---

## 🔌 Backend extern (muro actiu)

El desplegament estàtic deixa el mur en mode lectura. Perquè torni a funcionar,
allotja l'Express en un contenidor i apunta-hi el frontend.

### Variables del backend

| Variable | Per a què | Exemple |
|---|---|---|
| `PORT` | Port del servei | `10000` (Render) / el que injecti l'host |
| `DATA_DIR` | On es desen els missatges | `/var/data` (volum muntat) |
| `ALLOWED_ORIGINS` | Dominis amb CORS permès | `https://reus-anime-project.vercel.app` |

Si `DATA_DIR` no té cap `db.json`, l'API llegeix el que ve dins de la imatge;
els missatges sempre van al volum.

### Render (ràpid)

1. Substitueix el domini a `render.yaml` (`ALLOWED_ORIGINS`) o defineix-lo al panell.
2. Render → **New → Blueprint** → connecta el repo → **Apply**.
3. Quan acabi, copia la URL (`https://reus-anime-api.onrender.com`).

> Al pla gratuït el disc és efímer: els missatges es reinicien en cada desplegue.
> Per persistència, afegeix un **Disk** a `/var/data` i `DATA_DIR=/var/data`.

### Koyeb

`Dockerfile.koyeb` + `backend/Dockerfile` ja estan preparats: crea un servei Docker
amb context `backend`, port `5000`, health check `/health` i les mateixes variables.

### Connectar el frontend

A Vercel → *Project → Settings → Environment Variables*:

```bash
VITE_API_URL=https://reus-anime-api.onrender.com
```

Redeploya. El peu passarà a `DADES: API`, el mur acceptarà missatges i els kudos
funcionaran. Sense aquesta variable, tot segueix funcionant amb el snapshot.

---

## 🗺️ Roadmap

- [x] Redisseny 2.0 + navegació sticky + footer complet
- [x] Finestra emergent del portal (urukais.com)
- [x] Arxiu **Futur 2077** amb 6 visions i línia temporal
- [x] Desplegament estàtic a Vercel amb snapshot de dades
- [ ] Comptes d'usuari i *kudos* persistents al servidor
- [ ] Mapa interactiu real amb Leaflet sobre les coordenades
- [ ] Versió en castellà i anglès del còdex
- [ ] Tests E2E amb Playwright

---

## 👤 Autor

**Manuel Casimiro Carrasco** · *Urukais*
Desenvolupador web · Reus, Tarragona (Catalunya)

[![Web](https://img.shields.io/badge/urukais.com-ff2fa4?style=flat-square&logo=googlechrome&logoColor=white)](https://urukais.com)
[![Libro](https://img.shields.io/badge/El%20libro-22e6ff?style=flat-square&logo=gitbook&logoColor=white)](https://libro.urukais.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/urukaisk-maker)
[![Email](https://img.shields.io/badge/Email-8b5cf6?style=flat-square&logo=gmail&logoColor=white)](mailto:urukaisk@gmail.com)

> *"No hago software para las masas: hago software para las personas."*

---

<div align="center">
<sub>© 2026 Manuel Casimiro Carrasco · Tots els drets reservats. Les marques i noms citats pertanyen als seus titulars. Les imatges del futur són generades amb IA.</sub>
</div>
