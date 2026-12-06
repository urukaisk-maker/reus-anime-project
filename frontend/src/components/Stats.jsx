export default function Stats({ locations, categories, people, messages, visions = 0 }) {
  const stats = [
    { label: "Zones", value: locations, icon: "◉" },
    { label: "Categories", value: categories, icon: "◆" },
    { label: "Personatges", value: people, icon: "✦" },
    { label: "Visions 2077", value: visions, icon: "◈" },
    { label: "Missatges", value: messages, icon: "◐" }
  ];
  return (
    <section className="stats" aria-label="Estadístiques del sector">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <span className="stat-icon" aria-hidden="true">{s.icon}</span>
          <span className="stat-value">{String(s.value ?? 0).padStart(2, "0")}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
