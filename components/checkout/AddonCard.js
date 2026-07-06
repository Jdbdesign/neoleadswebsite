'use client';

// One toggleable add-on card for the checkout page (Section 4). Unchecked by
// default; when toggled on, its own config expands (mirroring the pricing
// page's add-on tabs) and its price flows into the running total live. Every
// control calls onChange, which write-throughs to the cart and re-renders the
// Order Summary total instantly.

import Icon from '../Icon';
import {
  ZEUS_TIERS,
  VERIFYRIT_TIERS,
  SENDRIT_CARDS,
  SNAARPMAIL_CARDS,
} from '@/components/pricing/pricingData';
import { fmtMoney } from '@/lib/checkout/pricing';

const TIERS = { zeus: ZEUS_TIERS, verifyrit: VERIFYRIT_TIERS };

export default function AddonCard({ addon, config, amount, onToggle, onChange }) {
  const on = !!config.enabled;

  return (
    <div className={`co-addon${on ? ' is-on' : ''}`}>
      <div className="co-addon-head" onClick={() => onToggle(!on)} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(!on); } }}
      >
        <span className="co-addon-ic"><Icon name={addon.icon} aria-hidden="true" /></span>
        <div className="co-addon-text">
          <div className="co-addon-title">{addon.name}</div>
          <div className="co-addon-desc">{addon.desc}</div>
        </div>
        {on && amount > 0 && <span className="co-addon-amt">+${fmtMoney(amount)}</span>}
        <button
          type="button"
          className={`co-switch${on ? ' is-on' : ''}`}
          role="switch"
          aria-checked={on}
          aria-label={`${on ? 'Remove' : 'Add'} ${addon.name}`}
          onClick={(e) => { e.stopPropagation(); onToggle(!on); }}
        />
      </div>

      {on && (
        <div className="co-addon-body">
          {addon.key === 'zeus' && <CreditConfig tiers={TIERS.zeus} config={config} onChange={onChange} noun="leads" />}
          {addon.key === 'verifyrit' && <CreditConfig tiers={TIERS.verifyrit} config={config} onChange={onChange} noun="credits" />}
          {addon.key === 'sendrit' && <SendritConfig config={config} onChange={onChange} />}
          {addon.key === 'snaarpmail' && <SnaarpmailConfig config={config} onChange={onChange} />}
          {addon.key === 'warmrit' && <WarmritConfig config={config} onChange={onChange} />}
        </div>
      )}
    </div>
  );
}

// Zeus / Verifyrit — credit slider + One Time / Monthly toggle.
function CreditConfig({ tiers, config, onChange, noun }) {
  const idx = Math.min(config.tierIndex ?? 1, tiers.length - 1);
  const tier = tiers[idx];
  const monthly = config.billing === 'monthly';

  return (
    <>
      <div className="co-control-row">
        <div className="co-readout">
          {tier.label} <small>{noun}{monthly ? '/mo' : ''}</small>
        </div>
        <div className="co-seg" role="group" aria-label="Billing type">
          <button type="button" className={!monthly ? 'is-on' : ''} onClick={() => onChange({ billing: 'oneTime' })}>
            One Time
          </button>
          <button type="button" className={monthly ? 'is-on' : ''} onClick={() => onChange({ billing: 'monthly' })}>
            Monthly <span className="co-save">-17%</span>
          </button>
        </div>
      </div>
      <div>
        <input
          type="range"
          className="co-slider"
          min={0}
          max={tiers.length - 1}
          value={idx}
          onChange={(e) => onChange({ tierIndex: Number(e.target.value) })}
          aria-label={`${noun} amount`}
        />
        <div className="co-scale">
          <span>{tiers[0].label}</span>
          <span>{tiers[tiers.length - 1].label}</span>
        </div>
      </div>
      <div className="co-control-row">
        {tier.contactSales ? (
          <span className="co-addon-desc">Volume pricing — our team will reach out to finalize this tier.</span>
        ) : (
          <span className="co-readout">
            ${fmtMoney(monthly ? tier.monthly : tier.oneTime)}
            <small>{monthly ? '/month' : 'one-time'}</small>
          </span>
        )}
      </div>
    </>
  );
}

// Sendrit — provider select + mailbox quantity.
function SendritConfig({ config, onChange }) {
  const providerIndex = config.providerIndex ?? 0;
  const qty = Math.max(1, config.quantity ?? 1);
  const c = SENDRIT_CARDS[providerIndex];
  return (
    <>
      <div className="co-control-row">
        <label className="co-control-label" htmlFor="sendrit-provider">Provider</label>
        <select
          id="sendrit-provider"
          className="co-select"
          style={{ maxWidth: 260 }}
          value={providerIndex}
          onChange={(e) => onChange({ providerIndex: Number(e.target.value) })}
        >
          {SENDRIT_CARDS.map((card, i) => (
            <option key={i} value={i}>
              {card.provider} — {card.status === 'fresh' ? 'Fresh' : 'Pre-warmed'} ({card.mailbox})
            </option>
          ))}
        </select>
      </div>
      <div className="co-control-row">
        <span className="co-control-label">Mailboxes</span>
        <QtyStepper value={qty} onChange={(q) => onChange({ quantity: q })} />
      </div>
      <span className="co-addon-desc">
        {c.mailbox} · {c.domain} (billed annually)
      </span>
    </>
  );
}

// Snaarpmail — one-tier radio select.
function SnaarpmailConfig({ config, onChange }) {
  const selected = config.tier || 'Pro';
  return (
    <div className="co-radio-grid">
      {SNAARPMAIL_CARDS.map((c) => (
        <label key={c.name} className={`co-radio${selected === c.name ? ' is-on' : ''}`}>
          <input
            type="radio"
            name="snaarpmail-tier"
            checked={selected === c.name}
            onChange={() => onChange({ tier: c.name })}
          />
          <span className="co-radio-main">
            <span className="co-radio-name">{c.name}{c.popular ? ' · Most Popular' : ''}</span>
            <span className="co-radio-sub">{c.features[0]}</span>
          </span>
          <span className="co-radio-price">${c.price}/mo</span>
        </label>
      ))}
    </div>
  );
}

// Warmrit — dedicated-server quantity.
function WarmritConfig({ config, onChange }) {
  const qty = Math.max(1, config.quantity ?? 1);
  return (
    <div className="co-control-row">
      <span className="co-control-label">Dedicated servers · $39/server/month</span>
      <QtyStepper value={qty} onChange={(q) => onChange({ quantity: q })} />
    </div>
  );
}

function QtyStepper({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="co-qty">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Decrease">–</button>
      <span>{value}</span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Increase">+</button>
    </div>
  );
}
