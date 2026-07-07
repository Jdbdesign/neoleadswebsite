'use client';

// Section 5 — Filterable integration grid. Category tabs filter the card grid
// client-side with a smooth fade transition. Native integrations get a violet
// badge accent. No page reload on filter change.

import { useState } from 'react';
import Icon from '../Icon';
import { CATEGORIES, INTEGRATIONS } from './integrationsData';

function IntegrationCard({ integration }) {
  const { name, icon, description, native } = integration;
  return (
    <article className={`ig-card${native ? ' ig-card--native' : ''}`}>
      <div className="ig-card-icon" aria-hidden="true">
        <Icon name={icon} />
      </div>
      <div className="ig-card-body">
        <h3 className="ig-card-name">
          {name}
          {native && <span className="ig-native-badge">Native</span>}
        </h3>
        <p className="ig-card-desc">{description}</p>
      </div>
    </article>
  );
}

export default function IntegrationsGrid() {
  const [active, setActive] = useState('all');

  const filtered =
    active === 'all'
      ? INTEGRATIONS
      : INTEGRATIONS.filter((i) => i.category === active);

  return (
    <section className="ig-section" id="integrations">
      <div className="container">
        <div className="ig-tabs" role="tablist" aria-label="Filter integrations by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={active === cat.key}
              className={`ig-tab${active === cat.key ? ' ig-tab--active' : ''}`}
              onClick={() => setActive(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="ig-grid" aria-live="polite">
          {filtered.map((integration) => (
            <IntegrationCard key={integration.name} integration={integration} />
          ))}
        </div>
      </div>
    </section>
  );
}
