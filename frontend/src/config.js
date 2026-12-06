// ---------------------------------------------------------------------------
// Configuració central del projecte.
// Un sol lloc per a enllaços, accions i la finestra emergent del portal.
// ---------------------------------------------------------------------------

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
  version: "2.0.0"
};

// Si un enllaç no porta `kind`, l'endevinem pel text (compatibilitat amb db.json antic).
const KIND_BY_LABEL = {
  github: "external",
  "el libro": "external",
  libro: "external",
  "urukais.com": "portal",
  web: "portal",
  portfolio: "portfolio",
  demo: "demo",
  "aviso legal": "legal",
  "avís legal": "legal",
  privacidad: "privacidad",
  privacitat: "privacidad"
};

export function linkKind(link) {
  if (!link) return null;
  if (link.kind) return link.kind;
  return KIND_BY_LABEL[String(link.label || "").toLowerCase()] || "external";
}

/**
 * Obre una finestra emergent centrada. Si el navegador la bloqueja,
 * cau cap a una pestanya nova perquè el botó mai no quedi mort.
 */
export function openPopup(url, name = "urukais-portal", options = {}) {
  if (!url) return null;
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

  if (!win) {
    // Bloquejada o no suportada: obrim pestanya normal.
    window.open(url, "_blank", "noopener,noreferrer");
    return null;
  }

  try {
    win.opener = null;
  } catch {
    /* cross-origin: no cal fer res */
  }
  win.focus();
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
