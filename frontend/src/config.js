// ---------------------------------------------------------------------------
// Configuració central del projecte.
// Un sol lloc per a enllaços, accions i la finestra emergent del portal.
// ---------------------------------------------------------------------------

// Si el backend viu en un altre domini (Koyeb, Render...), defineix VITE_API_URL.
// Buit = mateix origen (Nginx fa proxy de /api al backend).
export const API_BASE = (import.meta.env?.VITE_API_URL || "").replace(/\/$/, "");

export const apiUrl = (path) => `${API_BASE}${path}`;

export const SITE = {
  author: "Manuel Casimiro Carrasco",
  alias: "urukaisk-maker",
  email: "urukaisk@gmail.com",
  website: "https://urukais.com",
  book: "https://libro.urukais.com/",
  github: "https://github.com/urukaisk-maker",
  repo: "https://github.com/urukaisk-maker/reus-anime-project",
  portfolio: "https://urukais-portafolio.vercel.app/",
  location: "Reus · Tarragona · Catalunya",
  version: "2.1.0"
};

// Si un enllaç no porta `kind`, l'endevinem pel text.
// (Així una versió nova del frontend funciona també amb un db.json antic.)
const KIND_BY_LABEL = {
  "entrar al sector": "demo",
  explorar: "demo",
  demo: "demo",
  github: "external",
  "el libro": "external",
  "el llibre": "external",
  libro: "external",
  llibre: "external",
  "urukais.com": "portal",
  web: "portal",
  portal: "portal",
  portfolio: "portfolio",
  "aviso legal": "legal",
  "avís legal": "legal",
  privacidad: "privacidad",
  privacitat: "privacidad"
};

// Si l'URL del db és només "#", agafem la URL real del destí conegut.
const URL_BY_KIND = {
  portal: SITE.website,
  legal: null,
  privacidad: null,
  demo: null,
  portfolio: null
};

export function linkKind(link) {
  if (!link) return null;
  if (link.kind) return link.kind;
  return KIND_BY_LABEL[String(link.label || "").toLowerCase()] || "external";
}

/** URL efectiva d'un enllaç (mai retorna "#"). */
export function linkUrl(link) {
  if (!link) return null;
  const raw = typeof link.url === "string" ? link.url.trim() : "";
  if (raw && raw !== "#") return raw;

  const kind = linkKind(link);
  if (URL_BY_KIND[kind]) return URL_BY_KIND[kind];

  const label = String(link.label || "").toLowerCase();
  if (/llibre|libro/.test(label)) return SITE.book;
  if (/github/.test(label)) return SITE.github;
  return null;
}

/**
 * Obre una finestra emergent centrada.
 * Retorna la finestra o `null` si el navegador la bloqueja.
 * Els enllaços que l'utilitzen són <a href> reals, així que si retorna null
 * el navegador obre la pestanya normalment: el botó mai no queda mort.
 */
export function openPopup(url, name = "urukais-portal", options = {}) {
  if (!url || typeof window === "undefined") return null;

  const width = options.width || 520;
  const height = options.height || 780;
  const screenLeft = window.screenLeft ?? window.screenX ?? 0;
  const screenTop = window.screenTop ?? window.screenY ?? 0;
  const outerWidth = window.outerWidth || window.innerWidth;
  const outerHeight = window.outerHeight || window.innerHeight;
  const left = Math.round(screenLeft + (outerWidth - width) / 2);
  const top = Math.round(screenTop + (outerHeight - height) / 2);

  const features = [
    "popup=yes",
    `width=${width}`,
    `height=${height}`,
    `left=${Math.max(left, 0)}`,
    `top=${Math.max(top, 0)}`,
    "resizable=yes",
    "scrollbars=yes",
    "toolbar=no",
    "menubar=no",
    "location=yes",
    "status=no"
  ].join(",");

  let win = null;
  try {
    win = window.open(url, name, features);
  } catch {
    win = null;
  }

  if (!win) return null;

  try {
    win.opener = null;
  } catch {
    /* cross-origin: no cal fer res */
  }
  try {
    win.focus();
  } catch {
    /* alguns navegadors no deixen enfocar */
  }
  return win;
}

/**
 * Handler per a un <a href> que ha d'obrir finestra emergent.
 * Si el popup s'obre, cancel·la la navegació perquè no surtin dues finestres.
 */
export function popupClick(event, url, options) {
  const win = openPopup(url, "urukais-portal", options);
  if (win) event.preventDefault();
  return win;
}

/** Per a botons (no enllaços): popup amb fallback a pestanya nova. */
export function openPopupWithFallback(url, options) {
  const win = openPopup(url, "urukais-portal", options);
  if (!win) window.open(url, "_blank", "noopener,noreferrer");
  return win;
}

export const NAV_TABS = [
  { id: "zones", label: "Zones", icon: "◉" },
  { id: "future", label: "Futur 2077", icon: "✦" },
  { id: "missions", label: "Missions", icon: "▲" },
  { id: "inventory", label: "Inventari", icon: "◈" },
  { id: "codex", label: "Còdex", icon: "◆" },
  { id: "wall", label: "Mur", icon: "◐" }
];
