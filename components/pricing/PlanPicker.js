'use client';

// Section 3 + 4 — the plan slider and the comparison table it drives.
// One continuous track, four unequal zones (Base | Pro | Smart | Prime).
// While dragging, the handle tracks the pointer freely and the live stat
// row updates against the nearest stopper in real time; on release the
// handle snaps to that stopper and the matching plan card highlights.

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '../Icon';
import { PLANS, FEATURE_ROWS, YEARLY_DISCOUNT } from './pricingData';

const fmt = (n) => n.toLocaleString('en-US');
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// Flatten every plan's stoppers onto the track. Each stop gets a fixed
// position inside its plan's zone; zone widths come from plan.trackShare.
function buildStops() {
  const stops = [];
  const zones = [];
  let zoneStart = 0;
  PLANS.forEach((plan, planIdx) => {
    zones.push({ key: plan.key, name: plan.name, start: zoneStart, share: plan.trackShare });
    plan.stoppers.forEach((s, i) => {
      stops.push({
        ...s,
        planKey: plan.key,
        planIdx,
        pos: zoneStart + ((i + 0.5) / plan.stoppers.length) * plan.trackShare,
      });
    });
    zoneStart += plan.trackShare;
  });
  return { stops, zones };
}

function nearestStopIndex(stops, pos) {
  let best = 0;
  let bestDist = Infinity;
  stops.forEach((s, i) => {
    const d = Math.abs(s.pos - pos);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  return best;
}

export default function PlanPicker() {
  const { stops, zones } = useMemo(buildStops, []);
  const defaultIndex = stops.findIndex((s) => s.planKey === 'smart'); // Smart stopper 1
  const [committed, setCommitted] = useState(defaultIndex);
  const [dragPos, setDragPos] = useState(null); // 0..1 while dragging, else null
  const [billing, setBilling] = useState('monthly');
  const trackRef = useRef(null);
  // Synchronous mirrors of the drag/selection state. React 18 batches the
  // continuous pointermove events and doesn't flush them before a follow-up
  // click, so reading `committed`/`liveIndex` off the render closure inside a
  // CTA handler can see a stale (default) value when the user flicks the handle
  // and clicks quickly. These refs update imperatively in the same tick, so the
  // commit on release and the CTA always act on the true current selection.
  const dragPosRef = useRef(null);
  const liveIndexRef = useRef(defaultIndex);
  const router = useRouter();

  const setDrag = (v) => {
    dragPosRef.current = v;
    setDragPos(v);
  };
  // Commit a stopper index and keep the synchronous mirror in lockstep.
  const commitIndex = (idx) => {
    liveIndexRef.current = idx;
    setCommitted(idx);
  };

  // Section 1 entry point. Capture the selection (plan tier, stopper, billing)
  // and hand off into the checkout flow via query params. The active plan's CTA
  // uses the live stopper the user landed on; other plans start at their first
  // stopper. An existing session skips auth and goes straight to checkout.
  // Reads liveIndexRef (not the render closure) so a click right after a drag
  // never loses the selection to render-timing batching.
  const choosePlan = (plan, planIdx) => {
    const liveIdx = liveIndexRef.current;
    const activeIdx = stops[liveIdx].planIdx;
    const firstStopIdx = stops.findIndex((s) => s.planKey === plan.key);
    const stopper = planIdx === activeIdx ? liveIdx - firstStopIdx + 1 : 1;
    const params = new URLSearchParams({ plan: plan.key, stopper: String(stopper), billing });
    const hasSession = typeof document !== 'undefined' && document.cookie.includes('neo_session=');
    router.push(`${hasSession ? '/checkout' : '/signup'}?${params.toString()}`);
  };

  const handlePos = dragPos ?? stops[committed].pos;
  const liveIndex = dragPos === null ? committed : nearestStopIndex(stops, dragPos);
  const live = stops[liveIndex];
  const activePlanIdx = live.planIdx;

  const displayPrice = (price) =>
    billing === 'yearly' ? Math.round(price * (1 - YEARLY_DISCOUNT)) : price;

  const posFromEvent = (e) => {
    const rect = trackRef.current.getBoundingClientRect();
    return clamp((e.clientX - rect.left) / rect.width, 0, 1);
  };

  const onPointerDown = (e) => {
    e.preventDefault();
    trackRef.current.setPointerCapture(e.pointerId);
    const p = posFromEvent(e);
    liveIndexRef.current = nearestStopIndex(stops, p);
    setDrag(p);
  };
  const onPointerMove = (e) => {
    if (dragPosRef.current === null) return;
    const p = posFromEvent(e);
    liveIndexRef.current = nearestStopIndex(stops, p);
    setDrag(p);
  };
  const onPointerUp = (e) => {
    if (dragPosRef.current === null) return;
    // Release capture immediately so a follow-up click on a plan CTA isn't
    // swallowed by the still-captured track.
    if (e && e.pointerId != null && trackRef.current?.hasPointerCapture?.(e.pointerId)) {
      trackRef.current.releasePointerCapture(e.pointerId);
    }
    commitIndex(nearestStopIndex(stops, dragPosRef.current));
    setDrag(null);
  };

  const onKeyDown = (e) => {
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(committed + 1, stops.length - 1);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(committed - 1, 0);
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = stops.length - 1;
    if (next !== null) { e.preventDefault(); commitIndex(next); }
  };

  // Card price line: fixed for Base/Pro; Smart/Prime show the live stopper
  // price while their zone is active, otherwise their first stopper's price.
  const cardPrice = (plan, planIdx) => {
    if (planIdx === activePlanIdx) return displayPrice(live.price);
    return displayPrice(plan.stoppers[0].price);
  };

  const volumeCell = (plan, planIdx, field) => {
    if (plan.stoppers.length === 1) return fmt(plan.stoppers[0][field]);
    if (planIdx === activePlanIdx) return fmt(live[field]);
    return `${fmt(plan.stoppers[0][field])} – ${fmt(plan.stoppers[plan.stoppers.length - 1][field])}`;
  };

  return (
    <section className="pp-picker" id="plans">
      <div className="container">
        <div className="pp-picker-head" data-reveal-stagger="90">
          <h2 data-reveal>Choose your growth plan</h2>
          <div className="pp-billing" data-reveal role="group" aria-label="Billing period">
            <button
              type="button"
              className={billing === 'monthly' ? 'is-on' : ''}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={billing === 'yearly' ? 'is-on' : ''}
              onClick={() => setBilling('yearly')}
            >
              Yearly <span className="pp-save">Save 17%</span>
            </button>
          </div>
        </div>

        {/* ============ Slider ============ */}
        <div className="pp-slider" data-reveal>
          <div
            className="pp-track"
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div className="pp-track-rail">
              <div className="pp-track-fill" style={{ width: `${handlePos * 100}%` }} />
              {zones.slice(1).map((z) => (
                <span key={z.key} className="pp-zone-divider" style={{ left: `${z.start * 100}%` }} />
              ))}
              {stops.map((s, i) => (
                <span
                  key={i}
                  className={`pp-tick${i === liveIndex ? ' is-on' : ''}${s.pos <= handlePos ? ' is-passed' : ''}`}
                  style={{ left: `${s.pos * 100}%` }}
                />
              ))}
            </div>
            <div
              className={`pp-handle${dragPos !== null ? ' is-dragging' : ''}`}
              style={{ left: `${handlePos * 100}%` }}
              role="slider"
              tabIndex={0}
              aria-label="Plan and sending volume"
              aria-valuemin={0}
              aria-valuemax={stops.length - 1}
              aria-valuenow={committed}
              aria-valuetext={`${PLANS[live.planIdx].name} — ${fmt(live.sends)} sends per month, $${displayPrice(live.price)} per month`}
              onKeyDown={onKeyDown}
            >
              <span className="pp-handle-grip" aria-hidden="true">
                <Icon name="chevrons-left-right" />
              </span>
            </div>
          </div>
          <div className="pp-zone-labels" aria-hidden="true">
            {zones.map((z, i) => (
              <button
                type="button"
                key={z.key}
                tabIndex={-1}
                className={`pp-zone-label${i === activePlanIdx ? ' is-on' : ''}`}
                style={{ width: `${z.share * 100}%` }}
                onClick={() => commitIndex(stops.findIndex((s) => s.planKey === z.key))}
              >
                {z.name}
              </button>
            ))}
          </div>
        </div>

        {/* ============ Live stat rows ============ */}
        <div className="pp-stats" data-reveal>
          <div className="pp-stat">
            <span className="pp-stat-ic"><Icon name="mail" aria-hidden="true" /></span>
            <span className="pp-stat-label">Send per month</span>
            <span className="pp-stat-value">{fmt(live.sends)}</span>
          </div>
          <div className="pp-stat">
            <span className="pp-stat-ic"><Icon name="user-check" aria-hidden="true" /></span>
            <span className="pp-stat-label">Verified Prospect Emails per month</span>
            <span className="pp-stat-value">{fmt(live.verified)}</span>
          </div>
        </div>

        {/* ============ Comparison table ============ */}
        <div className="pp-table-scroll" data-reveal>
          <div className="pp-table" role="table" aria-label="Plan comparison">
            {/* Plan header cards */}
            <div className="pp-row pp-row-head" role="row">
              <div className="pp-cell pp-cell-label" role="columnheader" aria-label="Feature" />
              {PLANS.map((plan, i) => {
                const price = cardPrice(plan, i);
                const active = i === activePlanIdx;
                return (
                  <div
                    key={plan.key}
                    className={`pp-cell pp-plan-card${active ? ' is-active' : ''}`}
                    role="columnheader"
                  >
                    {plan.popular && <span className="pp-popular">Most Popular</span>}
                    <span className="pp-plan-name">{plan.name}</span>
                    <span className="pp-plan-price">
                      <b>${fmt(price)}</b>
                      <span className="pp-per">/month</span>
                    </span>
                    {billing === 'yearly' && <span className="pp-billed-note">billed yearly</span>}
                    <button
                      type="button"
                      className={active ? 'btn-primary pp-plan-cta' : 'btn-ghost pp-plan-cta'}
                      onClick={() => choosePlan(plan, i)}
                    >
                      Choose {plan.name}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Volume rows driven by the slider */}
            <div className="pp-row" role="row">
              <div className="pp-cell pp-cell-label" role="rowheader">Emails Sent per Month</div>
              {PLANS.map((plan, i) => (
                <div key={plan.key} className={`pp-cell${i === activePlanIdx ? ' is-active' : ''}`} role="cell">
                  {volumeCell(plan, i, 'sends')}
                </div>
              ))}
            </div>
            <div className="pp-row" role="row">
              <div className="pp-cell pp-cell-label" role="rowheader">Verified Prospect Emails</div>
              {PLANS.map((plan, i) => (
                <div key={plan.key} className={`pp-cell${i === activePlanIdx ? ' is-active' : ''}`} role="cell">
                  {volumeCell(plan, i, 'verified')}
                  {plan.verifiedNote !== 'FREE' && (
                    <span className="pp-cell-note">{plan.verifiedNote}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Static feature rows */}
            {FEATURE_ROWS.map((row) => (
              <div className="pp-row" role="row" key={row.label}>
                <div className="pp-cell pp-cell-label" role="rowheader">{row.label}</div>
                {row.values.map((val, i) => (
                  <div key={i} className={`pp-cell${i === activePlanIdx ? ' is-active' : ''}`} role="cell">
                    {val === true && <span className="pp-yes"><Icon name="check" aria-label="Included" /></span>}
                    {val === false && <span className="pp-no"><Icon name="x" aria-label="Not included" /></span>}
                    {typeof val === 'string' && val}
                    {typeof val === 'object' && val !== null && (
                      <>
                        {val.text}
                        <span className="pp-cell-note">{val.note}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
