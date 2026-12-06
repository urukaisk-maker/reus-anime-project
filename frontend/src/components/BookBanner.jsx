import { SITE } from "../config.js";
import { playClick } from "../utils/audio.js";

export default function BookBanner({ onPortal }) {
  return (
    <section className="book-banner" aria-label="El llibre del desenvolupador web">
      <div className="book-banner-glow" aria-hidden="true" />
      <div className="book-banner-copy">
        <p className="book-kicker">// MANUAL OBERT · GRATUÏT</p>
        <h2 className="book-title">
          El llibre del <em>desenvolupador web</em>
        </h2>
        <p className="book-desc">
          El projecte que sosté aquest panell: 38 capítols en castellà, del primer
          <code> &lt;html&gt; </code> fins a Docker i edge computing. Codi a la vista,
          exercicis resolts i cap fum.
        </p>
        <div className="book-stats">
          <span><strong>38</strong> capítols</span>
          <span><strong>7</strong> nivells</span>
          <span><strong>38</strong> exercicis</span>
          <span><strong>32</strong> diagrames</span>
        </div>
        <div className="book-actions">
          <button
            type="button"
            className="cta cta-primary"
            onClick={() => {
              playClick();
              onPortal(SITE.book, { width: 1200, height: 820 });
            }}
          >
            Obrir el llibre ↗
          </button>
          <button
            type="button"
            className="cta-ghost"
            onClick={() => {
              playClick();
              onPortal(SITE.website);
            }}
          >
            urukais.com
          </button>
        </div>
      </div>
      <div className="book-banner-visual" aria-hidden="true">
        <div className="book-spine">
          <span className="book-spine-top">URUKAIS</span>
          <span className="book-spine-mid">Desenvolupador web</span>
          <span className="book-spine-bot">Manual · ES</span>
        </div>
        <div className="book-orbit" />
      </div>
    </section>
  );
}
