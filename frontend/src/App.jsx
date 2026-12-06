import { useEffect, useRef, useState } from "react";
import TopNav from "./components/TopNav.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Ticker from "./components/Ticker.jsx";
import Footer from "./components/Footer.jsx";
import Tabs from "./components/Tabs.jsx";
import ZonesGrid from "./components/ZonesGrid.jsx";
import CardModal from "./components/CardModal.jsx";
import Missions from "./components/Missions.jsx";
import Inventory from "./components/Inventory.jsx";
import Categories from "./components/Categories.jsx";
import People from "./components/People.jsx";
import MessagesWall from "./components/MessagesWall.jsx";
import FutureVisions from "./components/FutureVisions.jsx";
import BookBanner from "./components/BookBanner.jsx";
import CyberRain from "./components/CyberRain.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Legal from "./pages/Legal.jsx";
import NotFound from "./pages/NotFound.jsx";
import { NAV_TABS, SITE, apiUrl } from "./config.js";
import snapshot from "./data/snapshot.json";
import { playClick } from "./utils/audio.js";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState("zones");
  const [page, setPage] = useState(null);
  const [msgCount, setMsgCount] = useState(0);
  const [selected, setSelected] = useState(null);
  // "api" si respon el backend; "snapshot" si tirem de les dades del build.
  const [dataSource, setDataSource] = useState("api");
  const panelRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    console.info(
      `%c REUS // TARRAGONA · v${SITE.version} `,
      "background:linear-gradient(90deg,#22e6ff,#ff2fa4);color:#05030d;font-weight:700;padding:2px 6px;border-radius:4px"
    );
    // Si l'API no respon en 5s (host adormit, xarxa lenta), tirem del snapshot.
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);

    fetch(apiUrl("/api/data"), { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then((d) => {
        setData(d);
        setDataSource("api");
      })
      .catch((e) => {
        // Sense backend (Vercel, offline): dades del snapshot generat al build.
        console.warn("[2077] API no disponible, es fa servir el snapshot:", e.message);
        setData(snapshot);
        setDataSource("snapshot");
      })
      .finally(() => clearTimeout(timer));
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    fetch(apiUrl("/api/messages"), { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((m) => setMsgCount(Array.isArray(m) ? m.length : 0))
      .catch(() => setMsgCount(0))
      .finally(() => clearTimeout(timer));
  }, [tab]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const target = page ? document.querySelector(".page-top") : panelRef.current;
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [page, tab]);

  function goTab(id) {
    playClick();
    setPage(null);
    setTab(id);
  }

  function goHome() {
    playClick();
    setPage(null);
    setTab("zones");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPage(id) {
    playClick();
    if (id === "demo") {
      setPage(null);
      setTab("zones");
      // Si ja érem al panell, cal baixar-hi igualment.
      if (panelRef.current) {
        panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    setPage(id);
  }

  const visions = data?.future?.visions || [];

  const shell = (children) => (
    <div className="app">
      <a className="skip-link" href="#panell">Saltar al contingut</a>
      <CyberRain />
      <TopNav
        tabs={NAV_TABS}
        active={tab}
        page={page}
        onTab={goTab}
        onHome={goHome}
      />
      <div className="shell">{children}</div>
    </div>
  );

  if (error && !data) {
    return shell(
      <div className="state state-error">
        <span className="state-label">ERROR DE CONNEXIÓ</span>
        <p>No s'ha pogut carregar el sector ({error}).</p>
        <p className="state-hint">Comprova que el backend escolta al port 5000 o aixeca Docker.</p>
        <button type="button" className="cta cta-primary" onClick={() => window.location.reload()}>
          Reintentar
        </button>
      </div>
    );
  }

  if (!data) {
    return shell(
      <div className="state">
        <span className="state-label">DESCOMPRIMINT SECTOR</span>
        <div className="loader" />
        <p className="state-hint">Carregant zones, missions i l'arxiu 2077…</p>
      </div>
    );
  }

  return shell(
    <>
      {selected && <CardModal loc={selected} onClose={() => setSelected(null)} />}

      {page ? (
        <>
          <div className="page-top">
            <button type="button" className="back-btn" onClick={() => openPage("demo")}>
              ← Tornar al panell
            </button>
          </div>
          {page === "portfolio" && <Portfolio />}
          {page === "legal" && <Legal type="aviso" />}
          {page === "privacidad" && <Legal type="privacidad" />}
          {!["portfolio", "legal", "privacidad"].includes(page) && <NotFound />}
        </>
      ) : (
        <>
          <Hero
            profile={data.profile}
            onNavigate={openPage}
            visions={visions.length}
          />
          <Ticker />
          <Stats
            locations={(data.locations || []).length}
            categories={(data.categories || []).length}
            people={(data.people || []).length}
            messages={msgCount}
            visions={visions.length}
          />

          <section className="panel" id="panell" ref={panelRef}>
            <div className="panel-head">
              <p className="panel-kicker">// CONSOLA DEL SECTOR</p>
              <h2 className="panel-title">Tria la teva ruta</h2>
              <p className="panel-desc">
                Zones reals del Camp de Tarragona, missions de desenvolupador, inventari
                llegendari, còdex cultural i un arxiu del futur.
              </p>
            </div>

            <Tabs tabs={NAV_TABS} active={tab} onChange={goTab} />

            <main className="content">
              {tab === "zones" && <ZonesGrid locations={data.locations} onOpen={setSelected} />}
              {tab === "future" && <FutureVisions future={data.future} />}
              {tab === "missions" && <Missions missions={data.missions || []} />}
              {tab === "inventory" && <Inventory items={data.items || []} />}
              {tab === "codex" && (
                <>
                  <Categories categories={data.categories || []} />
                  <People people={data.people || []} />
                </>
              )}
              {tab === "wall" && <MessagesWall />}
            </main>
          </section>

          <BookBanner />
        </>
      )}

      <Footer
        profile={data.profile}
        tabs={NAV_TABS}
        activeTab={page ? null : tab}
        onTab={goTab}
        onNavigate={openPage}
        dataSource={dataSource}
      />
    </>
  );
}
