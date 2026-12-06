#!/usr/bin/env bash
# ===========================================================================
#  Reus // Tarragona 2077 · doctor
#  Esbrina en quin port s'està servint el panell i si és la versió correcta.
#  Ús:  bash scripts/doctor.sh
# ===========================================================================
set -u

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 1

bold() { printf "\033[1m%s\033[0m\n" "$1"; }
ok()   { printf "  \033[32m✓\033[0m %s\n" "$1"; }
bad()  { printf "  \033[31m✗\033[0m %s\n" "$1"; }
warn() { printf "  \033[33m!\033[0m %s\n" "$1"; }

echo
bold "══ REUS // TARRAGONA 2077 · doctor ══"
echo

# ---------------------------------------------------------------- .env
if [ -f .env ]; then
  echo "· .env detectat:"
  grep -E '^(FRONTEND_PORT|BACKEND_PORT)=' .env || echo "  (sense ports definits)"
  echo
  # shellcheck disable=SC1091
  . ./.env 2>/dev/null || true
fi

FRONT_PORT="${FRONTEND_PORT:-3080}"
BACK_PORT="${BACKEND_PORT:-5000}"

# ---------------------------------------------------------------- docker
DOCKER=""
if command -v docker >/dev/null 2>&1; then
  if docker info >/dev/null 2>&1; then
    DOCKER="docker"
  elif sudo -n docker info >/dev/null 2>&1; then
    DOCKER="sudo docker"
    warn "docker necessita sudo en aquest equip (socket de root); s'usa 'sudo docker'"
  fi
fi

if [ -n "$DOCKER" ] && $DOCKER compose version >/dev/null 2>&1; then
  bold "· Docker"
  PS_OUT="$($DOCKER compose ps 2>/dev/null || true)"
  if [ -z "$(printf '%s' "$PS_OUT" | tail -n +2)" ]; then
    warn "cap contenidor del projecte en marxa"
    echo "    arrenca'ls en segon pla (sobreviuen al fet de tancar la terminal):"
    echo "      sudo docker compose up -d --build"
  else
    printf '%s\n' "$PS_OUT" | sed 's/^/  /'
  fi
  echo

  MAPPING="$($DOCKER port reus-anime-frontend 2>/dev/null || true)"
  if [ -n "$MAPPING" ]; then
    ok "frontend publicat a: $(printf '%s' "$MAPPING" | tr '\n' ' ')"
    DOCKER_FRONT_PORT="$(printf '%s' "$MAPPING" | head -1 | sed -E 's/.*:([0-9]+)$/\1/')"
    [ -n "${DOCKER_FRONT_PORT:-}" ] && FRONT_PORT="$DOCKER_FRONT_PORT"
  else
    warn "el contenidor reus-anime-frontend no publica cap port (aturat o mai creat)"
  fi
  echo
  B_MAPPING="$($DOCKER port reus-anime-backend 2>/dev/null || true)"
  if [ -n "$B_MAPPING" ]; then
    ok "backend publicat a: $(printf '%s' "$B_MAPPING" | tr '\n' ' ')"
    DOCKER_BACK_PORT="$(printf '%s' "$B_MAPPING" | head -1 | sed -E 's/.*:([0-9]+)$/\1/')"
    [ -n "${DOCKER_BACK_PORT:-}" ] && BACK_PORT="$DOCKER_BACK_PORT"
  fi
else
  warn "Docker no disponible o sense permisos: es comprovaran només servidors Node/Vite"
fi
echo

# ---------------------------------------------------------------- ports
bold "· Candidats"

check_web() {
  local port="$1"
  local body status version
  body="$(mktemp)"
  status="$(curl -s -m 3 -o "$body" -w '%{http_code}' "http://localhost:$port/" 2>/dev/null || true)"
  status="${status:-000}"
  if [ "$status" = "200" ]; then
    version="$(grep -o 'app-version" content="[^"]*' "$body" 2>/dev/null | sed 's/.*content="//')"
    if [ -n "$version" ]; then
      ok "http://localhost:$port  →  PANELL 2077 · v$version"
    elif grep -qi "pardo\|racha\|h[aá]bitos\|diario" "$body" 2>/dev/null; then
      warn "http://localhost:$port  →  una ALTRA app (sembla Pardo Agenda)"
    else
      warn "http://localhost:$port  →  respon alguna cosa, però no és aquest panell"
    fi
  elif [ "$status" = "000" ]; then
    bad "http://localhost:$port  →  res escoltant (connexió refusada)"
  elif [ "$status" = "404" ]; then
    warn "http://localhost:$port  →  respon però no és el panell (HTTP 404)"
  else
    bad "http://localhost:$port  →  HTTP $status"
  fi
  rm -f "$body"
}

for p in "$FRONT_PORT" 3000 3080 5173 8080; do
  case " ${SEEN:-} " in *" $p "*) continue ;; esac
  SEEN="${SEEN:-} $p"
  check_web "$p"
done
echo

# ---------------------------------------------------------------- API
bold "· API"
HEALTH="$(curl -s -m 3 "http://localhost:$BACK_PORT/health" 2>/dev/null || true)"
if printf '%s' "$HEALTH" | grep -q '"status":"ok"'; then
  ok "http://localhost:$BACK_PORT/health → $(printf '%s' "$HEALTH" | sed -E 's/.*"version":"([^"]+)".*/v\1/')"
else
  warn "http://localhost:$BACK_PORT/health no respon (prova BACKEND_PORT)"
fi
echo

# ---------------------------------------------------------------- resum
bold "· Resum"
echo "  Obre el port que apareix com a PANELL 2077 a la llista de dalt."
echo "  Si el contenidor està aturat:        sudo docker compose up -d --build"
echo "  Un altre port:                       FRONTEND_PORT=4000 sudo docker compose up -d --build"
echo "  Desenvolupament sense Docker:        cd frontend && npm run dev   (+ backend a :5000)"
echo
echo "  Verifica la versió al navegador:  Ctrl+Shift+R  →  footer: v2.0.1"
echo
