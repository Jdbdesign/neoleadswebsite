'use client';

// Section 10 — two-column FAQ accordion. Items toggle independently;
// the answer collapses via the 0fr -> 1fr grid-rows transition.

import { useState } from 'react';
import Icon from '../Icon';
import { FAQ_COLUMNS } from './pricingData';

function FaqItem({ item, id }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`pp-faq-item${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="pp-faq-q"
        aria-expanded={open}
        aria-controls={`pp-faq-a-${id}`}
        onClick={() => setOpen((v) => !v)}
      >
        {item.q}
        <span className="pp-faq-chevron" aria-hidden="true"><Icon name="chevron-down" /></span>
      </button>
      <div className="pp-faq-a" id={`pp-faq-a-${id}`} role="region">
        <div className="pp-faq-a-inner"><p>{item.a}</p></div>
      </div>
    </div>
  );
}

export default function PricingFaq() {
  return (
    <section className="pp-faq" id="faq">
      <div className="container">
        <div className="pp-faq-head" data-reveal>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="pp-faq-cols" data-reveal-stagger="80">
          {FAQ_COLUMNS.map((col, c) => (
            <div className="pp-faq-col" key={c} data-reveal>
              {col.map((item, i) => (
                <FaqItem key={item.q} item={item} id={`${c}-${i}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
