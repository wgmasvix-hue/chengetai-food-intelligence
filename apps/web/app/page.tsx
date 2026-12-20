import { WeatherPanel } from "./components/weather-panel";\n\nconst modules = [
  { name: "ClimateWatch", description: "Weather observations and seasonal context", state: "Provider connection pending", icon: "/icons/climatewatch.svg" },
  { name: "HarvestGuard", description: "Harvest plans, readiness and produce lots", state: "Foundation", icon: "/icons/harvestguard.svg" },
  { name: "DrySmart", description: "Drying batches and moisture records", state: "Foundation", icon: "/icons/drysmart.svg" },
  { name: "GrainGuard", description: "Storage inspections and stock movement", state: "Foundation", icon: "/icons/grainguard.svg" },
  { name: "ColdChain", description: "Temperature events and cold storage", state: "Planned", icon: "/icons/coldchain.svg" },
  { name: "FoodSecure", description: "Inventory, shelf life and loss events", state: "Planned", icon: "/icons/foodsecure.svg" },
  { name: "MarketLink", description: "Buyer discovery and order coordination", state: "Source validation pending", icon: "/icons/marketlink.svg" },
  { name: "AgroSave Academy", description: "Practical post-harvest learning", state: "Planned", icon: "/icons/agrosave-academy.svg" }
];

const priorities = [
  "Capture harvest and produce-lot records",
  "Record drying measurements with units and method",
  "Track storage inspections and stock movements",
  "Document losses with cause, quantity and evidence"
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="ChengetAi Zim home">
          <img className="brand-logo" src="/brand/chengetai-mark.svg" alt="" width="42" height="42" />
          <span><strong>ChengetAi Zim</strong><small>AGROSAVE</small></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          <a className="nav-link active" href="#overview"><span>⌂</span> Overview</a>
          <a className="nav-link" href="#modules"><span>▦</span> Operations</a>
          <a className="nav-link" href="#priorities"><span>◎</span> Field priorities</a>
          <a className="nav-link" href="#evidence"><span>◫</span> Evidence & sources</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="status-dot" />
          <span>Development workspace</span>
          <small>Zimbabwe · Africa/Harare</small>
        </div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar">
          <div className="breadcrumb">ChengetAi Zim <span>/</span> Overview</div>
          <div className="top-actions"><span className="country-pill">🇿🇼 Zimbabwe</span><span className="avatar">CZ</span></div>
        </header>

        <div className="content">
          <div className="eyebrow">ZIMBABWE’S POST-HARVEST OPERATING SYSTEM</div>
          <section className="hero">
            <div className="hero-copy">
              <h1>Protect every harvest.<br/><em>Preserve its value.</em></h1>
              <p>Coordinate harvest, drying, storage and trade with trusted data and practical tools built for Zimbabwe’s food system.</p>
              <div className="hero-actions"><a className="primary-button" href="#modules">Explore operations <span>→</span></a><a className="text-button" href="#evidence">Our evidence principles</a></div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="sun-disc" />
              <div className="field field-one" />
              <div className="field field-two" />
              <div className="field field-three" />
              <div className="art-caption"><span>01</span> FARM → STORE → MARKET</div>
            </div>
          </section>

          <WeatherPanel />\n\n          <section className="section-heading">
            <div><div className="eyebrow">YOUR OPERATIONS</div><h2>Platform modules</h2></div>
            <span className="subtle-tag">Connected data is labelled by source and quality</span>
          </section>

          <section className="module-grid" id="modules">
            {modules.map((module) => (
              <article className="module-card" key={module.name}>
                <div className="module-top"><span className="module-icon"><img src={module.icon} alt="" width="34" height="34" /></span><span className="module-arrow">↗</span></div>
                <h3>{module.name}</h3>
                <p>{module.description}</p>
                <div className="module-state"><span className="state-dot" />{module.state}</div>
              </article>
            ))}
          </section>

          <section className="lower-grid">
            <article className="panel-card" id="priorities">
              <div className="eyebrow">FIRST IMPLEMENTATION MILESTONE</div>
              <h2>Make every harvest traceable</h2>
              <p className="panel-intro">Start with clear records that help teams understand what happened, when it happened and what to do next.</p>
              <ul className="priority-list">{priorities.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>
            </article>
            <article className="panel-card evidence-card" id="evidence">
              <div className="eyebrow">TRUST BY DESIGN</div>
              <h2>No invented numbers.</h2>
              <p>Every observation must carry its source, timestamp, unit, method and quality status. Forecasts, measurements, rules and AI explanations remain distinct.</p>
              <div className="evidence-note"><span>✓</span><div><strong>Evidence-first intelligence</strong><small>Scientific sources and operational records stay traceable.</small></div></div>
            </article>
          </section>
          <footer><span>ChengetAi Zim · AgroSave</span><span>Zimbabwe-first · Built for low-bandwidth realities</span></footer>
        </div>
      </section>
    </main>
  );
}
