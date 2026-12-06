import ActionLink from "./ActionLink.jsx";
import { SITE, linkKind, popupClick } from "../config.js";
import { playClick } from "../utils/audio.js";

export default function Footer({ profile, tabs = [], activeTab, onTab, onNavigate, dataSource = "api" }) {
  const year = new Date().getFullYear();
  const links = (profile?.links || []).filter((l) => linkKind(l) !== "demo");

  function goTab(id) {
    playClick();
    onTab && onTab(id);
  }

  function goPage(id) {
    playClick();
    onNavigate && onNavigate(id);
  }

  return (
    <footer className="footer">
      <div className="footer-status">
        <span className="footer-status-item">
          <span className="dot" /> SISTEMA OPERATIU
        </span>
        <span className="footer-status-item">SECTOR: BAIX CAMP · TARRAGONÈS</span>
        <span className="footer-status-item footer-status-hide">v{SITE.version}</span>
        <span className="footer-status-item footer-status-hide">
          DADES: {dataSource === "api" ? "API" : "SNAPSHOT"}
        </span>
        <span className="footer-status-item footer-status-right">41.1556 N · 1.1076 E</span>
      </div>

      <div className="footer-grid">
        <div className="footer-block footer-brand">
          <div className="footer-logo">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="footer-logo-text">
              REUS<span className="brand-slash">//</span>TARRAGONA
            </span>
          </div>
          <p className="footer-tagline">
            Un panell que converteix el patrimoni del Camp de Tarragona en un univers
            RPG de neó, missions i memòria local.
          </p>
          <p className="footer-dim">
            Projecte personal de {profile?.name || SITE.author} (@{profile?.alias || SITE.alias}),
            desenvolupador a Reus i Tarragona.
          </p>
          <div className="footer-brand-actions">
            <a
              className="portal-btn portal-btn-sm"
              href={SITE.website}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => popupClick(e, SITE.website)}
            >
              <span className="portal-dot" aria-hidden="true" />
              urukais.com
              <span className="portal-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              className="footer-icon-link"
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de l'autor"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="footer-block">
          <h4>EXPLORAR</h4>
          <ul>
            {tabs.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  className={`link-btn ${activeTab === t.id ? "is-active" : ""}`}
                  onClick={() => goTab(t.id)}
                >
                  <span className="footer-bullet" aria-hidden="true">{t.icon}</span>
                  {t.label}
                </button>
              </li>
            ))}
            <li>
              <button type="button" className="link-btn" onClick={() => goPage("portfolio")}>
                <span className="footer-bullet" aria-hidden="true">▸</span>
                Portfolio
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-block">
          <h4>ENLLAÇOS</h4>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <ActionLink
                  link={l}
                  className="link-btn"
                  onNavigate={onNavigate}
                  title={l.label}
                >
                  <span className="footer-bullet" aria-hidden="true">▸</span>
                  {l.label}
                  {["portal", "external"].includes(linkKind(l)) && (
                    <span className="footer-ext" aria-hidden="true">↗</span>
                  )}
                </ActionLink>
              </li>
            ))}
            <li>
              <a className="link-btn" href={SITE.book} target="_blank" rel="noopener noreferrer">
                <span className="footer-bullet" aria-hidden="true">▸</span> El llibre
                <span className="footer-ext" aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a className="link-btn" href={SITE.repo} target="_blank" rel="noopener noreferrer">
                <span className="footer-bullet" aria-hidden="true">▸</span> Codi font
                <span className="footer-ext" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-block">
          <h4>CONTACTE</h4>
          <ul>
            <li>
              <a className="link-btn" href={`mailto:${SITE.email}`}>
                <span className="footer-bullet" aria-hidden="true">✉</span> {SITE.email}
              </a>
            </li>
            <li>
              <span className="footer-dim">📍 {profile?.location || SITE.location}</span>
            </li>
            <li>
              <span className="footer-dim">Resposta en un o dos dies.</span>
            </li>
          </ul>
          <h4 className="footer-subhead">LEGAL</h4>
          <ul>
            <li>
              <button type="button" className="link-btn" onClick={() => goPage("legal")}>
                Avís legal
              </button>
            </li>
            <li>
              <button type="button" className="link-btn" onClick={() => goPage("privacidad")}>
                Privacitat
              </button>
            </li>
          </ul>
          <p className="footer-dim footer-legal-note">
            Projecte cultural sense ànim de lucre. Marques i noms citats pertanyen als
            seus titulars. Les imatges del futur són generades amb IA.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} {profile?.name || SITE.author} · Tots els drets reservats</span>
        <span className="footer-sig">// FORJAT AL MEDITERRANI · VERMUT &amp; COMMITS</span>
        <button
          type="button"
          className="to-top"
          onClick={() => {
            playClick();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          ↑ Tornar a dalt
        </button>
      </div>
    </footer>
  );
}
