// Reusable tool-page hero — headline, subheadline, and the interactive
// checker widget slotted in as children. Every priority tool page (SPF,
// DMARC, Email Verifier, Blacklist Checker) uses this same shell with its
// own headline/subheadline copy and its own <DomainCheckerWidget> config.
export default function ToolHero({ headline, subheadline, children }) {
  return (
    <section className="tool-hero">
      <div className="container" data-reveal-stagger="110" data-reveal-onload>
        <h1 data-reveal>{headline}</h1>
        <p className="hero-sub tool-hero-sub" data-reveal>{subheadline}</p>
        <div className="tool-hero-widget" data-reveal>
          {children}
        </div>
      </div>
    </section>
  );
}
