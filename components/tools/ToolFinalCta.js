import Link from 'next/link';

// Section 8 — final CTA band. Reuses the same visual pattern already built
// for the integrations page (.ig-final-cta), reusable across tool pages.
export default function ToolFinalCta({ header, subheadline, primaryHref = '/pricing', primaryLabel = 'View Pricing Plans', secondaryLabel = 'Start Your Free Trial' }) {
  return (
    <section className="ig-final-cta">
      <div className="container" data-reveal-stagger="100">
        <h2 data-reveal>{header}</h2>
        <p data-reveal>{subheadline}</p>
        <div className="ig-final-cta-buttons" data-reveal>
          <Link href={primaryHref} className="btn-primary">{primaryLabel}</Link>
          <button className="btn-light">{secondaryLabel}</button>
        </div>
      </div>
    </section>
  );
}
