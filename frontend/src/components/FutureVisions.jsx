import { useEffect, useState } from "react";
import { playClick, playOpen } from "../utils/audio.js";

function FutureModal({ vision, onClose }) {
  useEffect(() => {
    playOpen();
    const onEsc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target.classList.contains("modal-backdrop")) onClose();
      }}
    >
      <div className="modal-card future-modal">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Tancar">
          ✕
        </button>

        <div className="modal-image future-modal-image">
          <img src={vision.image} alt={vision.name} />
          <div className="modal-image-glow" />
          <span className="future-year-badge">{vision.year}</span>
        </div>

        <div className="modal-body">
          <div className="modal-badges">
            <span className="modal-region">{vision.region}</span>
            <span className="future-badge">{vision.tag}</span>
          </div>
          <h2 className="modal-name">{vision.name}</h2>
          <p className="modal-tag">{vision.coords}</p>
          <p className="modal-desc">{vision.description}</p>

          {vision.tech?.length > 0 && (
            <ul className="future-tech-list">
              {vision.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}

          <p className="future-disclaimer">
            Imatge generada amb IA · simulació artística, no un plànol real.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FutureVisions({ future }) {
  const [active, setActive] = useState(null);
  const visions = future?.visions || [];
  const timeline = future?.timeline || [];

  if (!visions.length) {
    return <p className="empty">L'arxiu 2077 encara s'està descompressant.</p>;
  }

  const [featured, ...rest] = visions;

  function open(v) {
    playClick();
    setActive(v);
  }

  return (
    <section className="future">
      <header className="future-head">
        <p className="page-kicker">// ARXIU 2077 · SIMULACIÓ OBERTA</p>
        <h2 className="future-title">
          El futur del Camp, <em>ja cartografiat</em>
        </h2>
        <p className="future-intro">
          {future.intro ||
            "Sis coordenades del futur de Reus i Tarragona, reconstruïdes a partir del patrimoni actual."}
        </p>
      </header>

      <article
        className="future-feature"
        onClick={() => open(featured)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open(featured);
          }
        }}
      >
        <img src={featured.image} alt={featured.name} />
        <div className="future-feature-shade" />
        <div className="future-feature-body">
          <div className="future-feature-tags">
            <span className="future-year-badge">{featured.year}</span>
            <span className="future-badge">{featured.region}</span>
            <span className="future-badge future-badge-ghost">{featured.tag}</span>
          </div>
          <h3>{featured.name}</h3>
          <p>{featured.description}</p>
          <span className="future-open">Ampliar l'arxiu <span aria-hidden="true">→</span></span>
        </div>
      </article>

      <div className="future-grid">
        {rest.map((v) => (
          <article
            key={v.id}
            className="future-card"
            onClick={() => open(v)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open(v);
              }
            }}
          >
            <div className="future-card-media">
              <img src={v.image} alt={v.name} loading="lazy" />
              <span className="future-year-badge">{v.year}</span>
            </div>
            <div className="future-card-body">
              <span className="future-card-region">{v.region} · {v.tag}</span>
              <h4>{v.name}</h4>
              <p>{v.description}</p>
            </div>
          </article>
        ))}
      </div>

      {timeline.length > 0 && (
        <section className="future-timeline-wrap">
          <header className="future-timeline-head">
            <p className="page-kicker">// LÍNIA TEMPORAL</p>
            <h3>De 2026 a 2077, sense salts quàntics</h3>
          </header>
          <ol className="timeline">
            {timeline.map((step) => (
              <li key={step.year} className="timeline-step">
                <span className="timeline-dot" aria-hidden="true" />
                <span className="timeline-year">{step.year}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {active && <FutureModal vision={active} onClose={() => setActive(null)} />}
    </section>
  );
}
