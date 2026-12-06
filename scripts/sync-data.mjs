#!/usr/bin/env node
// Copia backend/data/db.json a frontend/src/data/snapshot.json.
// Així el panell pot funcionar sense backend (Vercel, GitHub Pages, offline).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "../backend/data/db.json");
const target = resolve(here, "../frontend/src/data/snapshot.json");

const raw = readFileSync(source, "utf8");
const data = JSON.parse(raw);

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, JSON.stringify(data, null, 2) + "\n", "utf8");

const count = (k) => (Array.isArray(data[k]) ? data[k].length : data[k]?.visions?.length || 0);
console.log(
  `snapshot.json · ${count("locations")} zones · ${count("missions")} missions · ` +
  `${count("items")} objectes · ${count("people")} personatges · ${count("future")} visions`
);
