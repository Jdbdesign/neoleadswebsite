'use client';

// Section 9 — FAQ accordion for the integrations page.
// Same expand/collapse pattern as PricingFaq, with the integrations-specific
// questions from the content spec.

import { useState } from 'react';
import Icon from '../Icon';
import { INTEGRATIONS_FAQ } from './integrationsData';

function FaqItem({ item, id }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`ig-faq-item${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="ig-faq-q"
        aria-expanded={open}
        aria-controls={`ig-faq-a-${id}`}
        onClick={() => setOpen((v) => !v)}
      >
        {item.q}
        <span className="ig-faq-chevron" aria-hidden="true"><Icon name="chevron-down" /></span>
      </button>
      <div className="ig-faq-a" id={`ig-faq-a-${id}`} role="region">
        <div className="ig-faq-a-inner"><p>{item.a}</p></div>
      </div>
    </div>
  );
}

export default function IntegrationsFaq() {
  return (
    <section className="ig-faq" id="faq">
      <div className="container">
        <div className="ig-faq-head" data-reveal>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="ig-faq-list" data-reveal-stagger="80">
          {INTEGRATIONS_FAQ.map((item, i) => (
            <FaqItem key={item.q} item={item} id={i} data-reveal />
          ))}
        </div>
      </div>
    </section>
  );
}
