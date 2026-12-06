export default function Tabs({ tabs, active, onChange }) {
  return (
    <nav className="tabs" aria-label="Vistes del panell">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`tab ${t.id === active ? "active" : ""}`}
          onClick={() => onChange(t.id)}
          aria-current={t.id === active ? "page" : undefined}
        >
          <span className="tab-icon" aria-hidden="true">{t.icon}</span>
          {t.label}
        </button>
      ))}
    </nav>
  );
}
