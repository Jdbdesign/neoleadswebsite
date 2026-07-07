'use client';

// Section 9 — FAQ accordion, reusable across tool pages. Same expand/collapse
// pattern as PricingFaq / IntegrationsFaq — each tool page passes its own
// question list.

import { useState } from 'react';
import Icon from '../Icon';

function FaqItem({ item, id }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`ig-faq-item${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="ig-faq-q"
        aria-expanded={open}
        aria-controls={`tool-faq-a-${id}`}
        onClick={() => setOpen((v) => !v)}
      >
        {item.q}
        <span className="ig-faq-chevron" aria-hidden="true"><Icon name="chevron-down" /></span>
      </button>
      <div className="ig-faq-a" id={`tool-faq-a-${id}`} role="region">
        <div className="ig-faq-a-inner"><p>{item.a}</p></div>
      </div>
    </div>
  );
}

export default function ToolFaq({ items }) {
  return (
    <section className="ig-faq" id="faq">
      <div className="container">
        <div className="ig-faq-head" data-reveal>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="ig-faq-list" data-reveal-stagger="80">
          {items.map((item, i) => (
            <FaqItem key={item.q} item={item} id={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
