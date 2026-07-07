import Link from 'next/link';
import Icon from '../Icon';

// Section 2 — related-tools cross-sell. Reusable across every tool page;
// each page passes its own header/body copy and 2 (or more) related-tool
// cards. Strong internal linking between the authentication-tool trio
// (SPF/DKIM/DMARC) matters for both UX and SEO per the content spec.
export default function ToolCrossSell({ header, body, cards }) {
  return (
    <section className="tool-crosssell">
      <div className="container">
        <div className="section-head" data-reveal-stagger="100">
          <h2 data-reveal>{header}</h2>
          <p data-reveal>{body}</p>
        </div>
        <div className="tool-crosssell-grid" data-reveal-stagger="120">
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className="card tool-crosssell-card" data-reveal>
              <span className="tool-crosssell-icon"><Icon name={card.icon} /></span>
              <div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
              <span className="tool-crosssell-link">
                {card.linkLabel} <Icon name="arrow-right" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
