'use client';

// Section 7 — "Explore our value-added features". Five-tab carousel where each
// tab swaps in its own pricing layout: credit sliders for Zeus/Verifyrit,
// a 6-card provider grid for Sendrit, a 3-card tier grid for Snaarpmail,
// and a single card for Warmrit. All content comes from pricingData.js.

import { useRef, useState } from 'react';
import Icon from '../Icon';
import { ADDONS, SENDRIT_CARDS, SNAARPMAIL_CARDS, WARMRIT_CARD } from './pricingData';

const fmt = (n) => n.toLocaleString('en-US');
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// Evenly-spaced snap slider over an add-on's credit tiers, with a
// One Time / Monthly billing toggle. The last tier may be `contactSales`.
function CreditSlider({ tiers, defaultIndex, creditNoun }) {
  const [index, setIndex] = useState(defaultIndex);
  const [billing, setBilling] = useState('oneTime');
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef(null);

  const tier = tiers[index];
  const maxI = tiers.length - 1;

  const indexFromEvent = (e) => {
    const rect = trackRef.current.getBoundingClientRect();
    const frac = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    return Math.round(frac * maxI);
  };

  const onPointerDown = (e) => {
    e.preventDefault();
    trackRef.current.setPointerCapture(e.pointerId);
    setDragging(true);
    setIndex(indexFromEvent(e));
  };
  const onPointerMove = (e) => { if (dragging) setIndex(indexFromEvent(e)); };
  const onPointerUp = () => setDragging(false);

  const onKeyDown = (e) => {
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(index + 1, maxI);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(index - 1, 0);
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = maxI;
    if (next !== null) { e.preventDefault(); setIndex(next); }
  };

  return (
    <div className="pp-credit">
      <div className="pp-credit-top">
        <div className="pp-credit-readout">
          <span className="pp-credit-amount">{tier.label}</span>
          <span className="pp-credit-noun">{creditNoun}/month</span>
        </div>
        <div className="pp-billing pp-billing-sm" role="group" aria-label="Billing type">
          <button
            type="button"
            className={billing === 'oneTime' ? 'is-on' : ''}
            onClick={() => setBilling('oneTime')}
          >
            One Time
          </button>
          <button
            type="button"
            className={billing === 'monthly' ? 'is-on' : ''}
            onClick={() => setBilling('monthly')}
          >
            Monthly <span className="pp-save">Save 17%</span>
          </button>
        </div>
      </div>

      <div
        className="pp-credit-track"
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="pp-credit-rail">
          <div className="pp-credit-fill" style={{ width: `${(index / maxI) * 100}%` }} />
          {tiers.map((t, i) => (
            <span
              key={i}
              className={`pp-tick${i === index ? ' is-on' : ''}${i <= index ? ' is-passed' : ''}`}
              style={{ left: `${(i / maxI) * 100}%` }}
            />
          ))}
        </div>
        <div
          className={`pp-handle${dragging ? ' is-dragging' : ''}`}
          style={{ left: `${(index / maxI) * 100}%` }}
          role="slider"
          tabIndex={0}
          aria-label={`${creditNoun} per month`}
          aria-valuemin={0}
          aria-valuemax={maxI}
          aria-valuenow={index}
          aria-valuetext={
            tier.contactSales
              ? `${tier.label} ${creditNoun} — contact sales`
              : `${tier.label} ${creditNoun} — $${fmt(billing === 'oneTime' ? tier.oneTime : tier.monthly)}`
          }
          onKeyDown={onKeyDown}
        >
          <span className="pp-handle-grip" aria-hidden="true">
            <Icon name="chevrons-left-right" />
          </span>
        </div>
      </div>
      <div className="pp-credit-scale" aria-hidden="true">
        {tiers.map((t, i) => (
          <button
            type="button"
            key={i}
            tabIndex={-1}
            className={`pp-scale-label${i === index ? ' is-on' : ''}`}
            style={{ left: `${(i / maxI) * 100}%` }}
            onClick={() => setIndex(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="pp-credit-price">
        {tier.contactSales ? (
          <button type="button" className="btn-primary">Contact Sales</button>
        ) : (
          <>
            <span className="pp-credit-amount-price">
              ${fmt(billing === 'oneTime' ? tier.oneTime : tier.monthly)}
            </span>
            <span className="pp-credit-cadence">{billing === 'oneTime' ? 'one-time' : '/month'}</span>
          </>
        )}
      </div>
    </div>
  );
}

function SendritGrid() {
  return (
    <div className="pp-sendrit-grid">
      {SENDRIT_CARDS.map((c, i) => (
        <div className="pp-provider-card" key={i}>
          <div className="pp-provider-head">
            <span className="pp-provider-ic">
              <Icon name={c.provider.startsWith('Google') ? 'mail' : c.provider.startsWith('SMTP') ? 'server' : 'mails'} aria-hidden="true" />
            </span>
            <span className="pp-provider-name">{c.provider}</span>
            <span className={`pp-status ${c.status}`}>
              {c.status === 'fresh' ? 'Fresh' : 'Pre-warmed'}
            </span>
          </div>
          <div className="pp-provider-prices">
            <div className="pp-provider-price">
              <span className="pp-pp-label">Domain</span>
              <span className="pp-pp-val">{c.domain}</span>
            </div>
            <div className="pp-provider-price">
              <span className="pp-pp-label">Mailbox</span>
              <span className="pp-pp-val">{c.mailbox}</span>
            </div>
          </div>
        </div>
      ))}
      <p className="pp-addon-note">
        Fresh mailboxes require standard warmup via Warmrit before they're campaign-ready.
        Pre-warmed mailboxes carry a premium since sender reputation is already established — campaign-ready immediately.
      </p>
    </div>
  );
}

function SnaarpmailGrid() {
  return (
    <div className="pp-tier-grid">
      {SNAARPMAIL_CARDS.map((c) => (
        <div className={`pp-tier-card${c.popular ? ' is-popular' : ''}`} key={c.name}>
          {c.popular && <span className="pp-popular">Most Popular</span>}
          <span className="pp-tier-name">{c.name}</span>
          <span className="pp-tier-price"><b>${fmt(c.price)}</b><span className="pp-per">/month</span></span>
          <ul>
            {c.features.map((f) => (
              <li key={f}><span className="pp-yes"><Icon name="check" aria-hidden="true" /></span>{f}</li>
            ))}
          </ul>
          <button type="button" className={c.popular ? 'btn-primary pp-tier-cta' : 'btn-ghost pp-tier-cta'}>
            Choose {c.name}
          </button>
        </div>
      ))}
    </div>
  );
}

function WarmritCard() {
  const c = WARMRIT_CARD;
  return (
    <div className="pp-tier-grid pp-tier-grid-single">
      <div className="pp-tier-card is-popular">
        <span className="pp-popular">Most Popular</span>
        <span className="pp-tier-name">{c.name}</span>
        <span className="pp-tier-price"><b>{c.price}</b><span className="pp-per">{c.priceUnit}</span></span>
        <p className="pp-tier-blurb">{c.blurb}</p>
        <ul>
          {c.features.map((f) => (
            <li key={f}><span className="pp-yes"><Icon name="check" aria-hidden="true" /></span>{f}</li>
          ))}
        </ul>
        <button type="button" className="btn-primary pp-tier-cta">Get Warmrit</button>
      </div>
    </div>
  );
}

export default function AddOnsCarousel() {
  const [activeKey, setActiveKey] = useState(ADDONS[0].key);
  const addon = ADDONS.find((a) => a.key === activeKey);

  return (
    <section className="pp-addons" id="addons">
      <div className="container">
        <div className="pp-addons-head" data-reveal-stagger="90">
          <span className="zeus-eyebrow" data-reveal>Add-ons</span>
          <h2 data-reveal>Explore our value-added features</h2>
        </div>

        <div className="pp-tabs" role="tablist" aria-label="Add-on products" data-reveal>
          {ADDONS.map((a) => (
            <button
              key={a.key}
              type="button"
              role="tab"
              id={`pp-tab-${a.key}`}
              aria-selected={a.key === activeKey}
              aria-controls="pp-addon-panel"
              className={`pp-tab${a.key === activeKey ? ' is-on' : ''}`}
              onClick={() => setActiveKey(a.key)}
            >
              <Icon name={a.icon} aria-hidden="true" />
              {a.name}
            </button>
          ))}
        </div>

        <div
          className="pp-addon-panel"
          id="pp-addon-panel"
          role="tabpanel"
          aria-labelledby={`pp-tab-${addon.key}`}
          data-reveal
        >
          <div className="pp-addon-intro">
            <span className="pp-addon-ic"><Icon name={addon.icon} aria-hidden="true" /></span>
            <div className="pp-addon-text">
              <h3>{addon.name}</h3>
              <p>{addon.desc}</p>
            </div>
            <div className="pp-addon-ctas">
              <button type="button" className="btn-primary">Try For Free</button>
              <button type="button" className="btn-ghost">Learn More <Icon name="arrow-right" aria-hidden="true" /></button>
            </div>
          </div>

          {addon.kind === 'credit-slider' && (
            <CreditSlider
              key={addon.key}
              tiers={addon.tiers}
              defaultIndex={addon.defaultIndex}
              creditNoun={addon.creditNoun}
            />
          )}
          {addon.kind === 'sendrit-grid' && <SendritGrid />}
          {addon.kind === 'card-grid' && <SnaarpmailGrid />}
          {addon.kind === 'single-card' && <WarmritCard />}
        </div>
      </div>
    </section>
  );
}
