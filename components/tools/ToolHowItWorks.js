// Section 3 — 3-step "how it works" strip. Reusable; each tool page passes
// its own header and 3 step objects ({ title, desc }).
export default function ToolHowItWorks({ header, steps }) {
  return (
    <section className="section alt tool-how">
      <div className="container">
        <div className="section-head" data-reveal-stagger="100">
          <h2 data-reveal>{header}</h2>
        </div>
        <div className="tool-how-grid" data-reveal-stagger="120">
          {steps.map((step, i) => (
            <div key={step.title} className="tool-how-step" data-reveal>
              <span className="tool-how-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
