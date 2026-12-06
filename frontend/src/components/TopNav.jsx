import { useEffect, useState } from "react";
import MusicToggle from "./MusicToggle.jsx";
import { SITE, popupClick } from "../config.js";
import { playClick } from "../utils/audio.js";

export default function TopNav({ tabs, active, onTab, onHome, page }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function go(id) {
    playClick();
    setOpen(false);
    if (id === "home") {
      onHome();
      return;
    }
    onTab(id);
  }

  return (
    <header className={`topnav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-inner">
        <button type="button" className="brand" onClick={() => go("home")} aria-label="Inici · Reus Tarragona 2077">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-copy">
            <span className="brand-text">
              REUS<span className="brand-slash">//</span>TARRAGONA
            </span>
            <span className="brand-sub">Cyberpunk Edition · 2077</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Seccions del panell">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`nav-link ${!page && active === t.id ? "is-active" : ""}`}
              onClick={() => go(t.id)}
              aria-current={!page && active === t.id ? "page" : undefined}
            >
              <span className="nav-link-icon" aria-hidden="true">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <MusicToggle />
          <a
            className="portal-btn"
            href={SITE.website}
            target="_blank"
            rel="noopener noreferrer"
            title="Obrir urukais.com en una finestra emergent"
            onClick={(e) => popupClick(e, SITE.website)}
          >
            <span className="portal-dot" aria-hidden="true" />
            urukais.com
            <span className="portal-arrow" aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className={`nav-burger ${open ? "is-open" : ""}`}
            onClick={() => {
              playClick();
              setOpen((v) => !v);
            }}
            aria-label={open ? "Tancar menú" : "Obrir menú"}
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav-drawer ${open ? "is-open" : ""}`}>
        <p className="nav-drawer-kicker">// NAVEGACIÓ</p>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`drawer-link ${!page && active === t.id ? "is-active" : ""}`}
            onClick={() => go(t.id)}
          >
            <span aria-hidden="true">{t.icon}</span>
            {t.label}
          </button>
        ))}
        <button type="button" className="drawer-link" onClick={() => go("home")}>
          <span aria-hidden="true">↖</span>
          Tornar a l'inici
        </button>
        <p className="nav-drawer-foot">{SITE.location} · SISTEMA OPERATIU</p>
      </div>
    </header>
  );
}
