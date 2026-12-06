import { useEffect, useState } from "react";
import { linkKind, SITE } from "../config.js";
import { playClick } from "../utils/audio.js";

const PRIMARY_KINDS = ["demo", "portal", "external"];

function useLocalClock(timeZone = "Europe/Madrid") {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(id);
  }, []);
  try {
    return new Intl.DateTimeFormat("ca-ES", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit"
    }).format(now);
  } catch {
    return now.toTimeString().slice(0, 5);
  }
}

export default function Hero({ profile, onNavigate, onPortal, visions = 0 }) {
  const clock = useLocalClock();
  const links = profile?.links || [];
  const primary = links.filter((l) => PRIMARY_KINDS.includes(linkKind(l))).slice(0, 3);
  const secondary = links.filter((l) => !primary.includes(l));

  function run(link) {
    playClick();
    const kind = linkKind(link);
    if (kind === "portal") {
      onPortal(link.url);
      return;
    }
    if (kind === "external") {
      window.open(link.url, "_blank", "noopener,noreferrer");
      return;
    }
    if (kind === "demo") {
      onNavigate("demo");
      return;
    }
    onNavigate(kind);
  }

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="grid-lines" />
        <span className="hero-scan" />
      </div>

      <div className="hero-grid">
        <div className="hero-content">
          <p className="hero-kicker">
            <span className="dot" /> SECTOR REUS · TARRAGONA · ONLINE
          </p>

          <h1 className="hero-name">
            REUS <span className="hero-name-slash">/</span> TARRAGONA
            <span className="hero-name-sub">NEON EDITION · 2077</span>
          </h1>

          <p className="hero-byline">
            Un panell de {profile?.name || SITE.author}
            <span className="hero-byline-sep">·</span>
            <span className="hero-byline-alias">@{profile?.alias || SITE.alias}</span>
          </p>

          <p className="hero-tagline">{profile?.tagline}</p>
          <p className="hero-bio">{profile?.bio}</p>

          <div className="hero-meta">
            <span className="meta-pill">📍 {profile?.location || SITE.location}</span>
            <span className="meta-pill meta-pill-live">
              <span className="dot" /> Disponible per a projectes
            </span>
            <span className="meta-pill meta-pill-count">✦ {visions} visions del futur</span>
          </div>

          <div className="hero-actions">
            {primary.map((l) => (
              <button
                key={l.label}
                type="button"
                className={`cta ${linkKind(l) === "portal" ? "cta-portal" : "cta-primary"}`}
                onClick={() => run(l)}
              >
                {l.label}
                {linkKind(l) === "portal" && <span aria-hidden="true"> ↗</span>}
              </button>
            ))}
            {secondary.length > 0 && (
              <div className="hero-secondary">
                {secondary.map((l) => (
                  <button key={l.label} type="button" className="cta-ghost" onClick={() => run(l)}>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="hero-hud" aria-label="Estat del sistema">
          <div className="hud-head">
            <span>// SISTEMA_2077</span>
            <span className="hud-live">
              <span className="dot" /> LIVE
            </span>
          </div>

          <div className="hud-rows">
            <div className="hud-row">
              <span className="hud-k">SECTOR</span>
              <span className="hud-v">Baix Camp · Tarragonès</span>
            </div>
            <div className="hud-row">
              <span className="hud-k">COORD</span>
              <span className="hud-v">41.1556 N · 1.1076 E</span>
            </div>
            <div className="hud-row">
              <span className="hud-k">HORA LOCAL</span>
              <span className="hud-v hud-clock">{clock}</span>
            </div>
            <div className="hud-row">
              <span className="hud-k">ESTAT</span>
              <span className="hud-v hud-ok">OPERATIU</span>
            </div>
          </div>

          <div className="hud-terminal" aria-hidden="true">
            <p><span className="hud-prompt">$</span> init --region=reus,tarragona</p>
            <p className="hud-line-2">▸ 10 zones carregades · 9 missions</p>
            <p className="hud-line-3">▸ arxiu 2077 desbloquejat<span className="hud-caret" /></p>
          </div>

          <div className="hud-chips">
            {["React", "Vite", "Node", "Express", "Docker"].map((t) => (
              <span key={t} className="hud-chip">{t}</span>
            ))}
          </div>

          <button
            type="button"
            className="hud-portal"
            onClick={() => {
              playClick();
              onPortal(SITE.website);
            }}
          >
            <span className="hud-portal-label">PORTAL DE L'AUTOR</span>
            <span className="hud-portal-url">urukais.com ↗</span>
          </button>
        </aside>
      </div>
    </section>
  );
}
