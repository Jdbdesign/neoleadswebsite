// Section 5 — 3 real-world scenario cards. Reusable; each tool page passes
// its own header and scenario list ({ title, desc }).
export default function ToolScenarios({ header, scenarios }) {
  return (
    <section className="section alt tool-scenarios">
      <div className="container">
        <div className="section-head" data-reveal-stagger="100">
          <h2 data-reveal>{header}</h2>
        </div>
        <div className="tool-scenarios-grid" data-reveal-stagger="120">
          {scenarios.map((s, i) => (
            <article key={s.title} className="card tool-scenario-card" data-reveal>
              <span className="tool-scenario-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
