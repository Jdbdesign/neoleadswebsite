'use client';

// Dependency-free PDF invoice generator (Section 9). Builds a minimal but valid
// single-page PDF entirely in the browser and triggers a download, so "Download
// Invoice" works without navigating away and without any PDF library. Contents
// mirror the Review screen exactly plus standard invoice compliance fields.
//
// All text is kept ASCII so string length equals byte length, which keeps the
// xref byte offsets accurate.

import { computeCart, fmtMoney, fmtDate, nextBillingDate } from './pricing';

const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
const money = (n) => `$${fmtMoney(n)}`;
const ascii = (s) => String(s).replace(/[^\x20-\x7E]/g, '-');

// Assemble a PDF from text lines + filled rectangles (for rules).
function buildPdf({ texts, rects = [] }) {
  const parts = [];
  for (const r of rects) {
    const [rr, gg, bb] = r.color || [0.85, 0.87, 0.92];
    parts.push(`${rr} ${gg} ${bb} rg\n${r.x} ${r.y} ${r.w} ${r.h} re f`);
  }
  for (const t of texts) {
    const [rr, gg, bb] = t.color || [0.06, 0.09, 0.16];
    const font = t.bold ? 'F2' : 'F1';
    parts.push(`${rr} ${gg} ${bb} rg\nBT /${font} ${t.size || 10} Tf 1 0 0 1 ${t.x} ${t.y} Tm (${esc(ascii(t.text))}) Tj ET`);
  }
  const stream = parts.join('\n');

  const objects = [
    '<</Type /Catalog /Pages 2 0 R>>',
    '<</Type /Pages /Kids [3 0 R] /Count 1>>',
    '<</Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources <</Font <</F1 4 0 R /F2 5 0 R>>>> /Contents 6 0 R>>',
    '<</Type /Font /Subtype /Type1 /BaseFont /Helvetica>>',
    '<</Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold>>',
    `<</Length ${stream.length}>>\nstream\n${stream}\nendstream`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((o, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((off) => {
    pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
  });
  pdf += `trailer\n<</Size ${objects.length + 1} /Root 1 0 R>>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf;
}

export function downloadInvoice(cart, order) {
  const c = computeCart(cart, { withTax: true });
  const number = order?.number || 'NL-PREVIEW';
  const date = order?.chargedAt ? new Date(order.chargedAt) : new Date();
  const pay = order?.payment || cart.payment || { brand: 'Visa', last4: '4242', method: 'card' };
  const nextBill = order?.nextBillingDate ? new Date(order.nextBillingDate) : nextBillingDate(cart.billing);
  const email = cart.userEmail || 'customer@example.com';

  const L = 56; // left margin
  const R = 539; // right edge for right-aligned amounts
  const texts = [];
  const rects = [];
  let y = 792;

  const push = (text, opts = {}) => texts.push({ text, x: opts.x ?? L, y: opts.y ?? y, size: opts.size, bold: opts.bold, color: opts.color });
  // Right-aligned amount (Helvetica avg width ~0.5em).
  const pushRight = (text, size = 10, bold = false) => {
    const w = String(ascii(text)).length * size * 0.5;
    push(text, { x: R - w, size, bold });
  };
  const rule = (yy) => rects.push({ x: L, y: yy, w: R - L, h: 0.8 });
  const muted = [0.42, 0.46, 0.55];
  const brand = [0.42, 0.17, 0.87];

  push('NeoLeads', { size: 22, bold: true, color: brand });
  y -= 16; push('NeoLeads Inc. - Lagos, Nigeria - billing@neoleads.com', { size: 9, color: muted });
  y = 792; push('INVOICE', { x: R - 60, size: 16, bold: true });
  y -= 16; push(`Invoice ${number}`, { x: R - 130, size: 9, color: muted });
  y -= 12; push(`Date ${fmtDate(date)}`, { x: R - 130, size: 9, color: muted });

  y = 728; push('BILLED TO', { size: 9, bold: true, color: muted });
  y -= 15; push(email, { size: 11 });

  y = 688; rule(y);
  y -= 22; push('DESCRIPTION', { size: 9, bold: true, color: muted }); push('AMOUNT', { x: R - 54, size: 9, bold: true, color: muted });
  y -= 6; rule(y);

  y -= 22;
  c.lines.forEach((l) => {
    push(l.label, { size: 11, bold: true });
    if (l.sublabel) push(l.sublabel, { x: L + 220, size: 9, color: muted, y: y + 1 });
    pushRight(`${money(l.amountToday)} ${l.cadenceLabel}`, 10);
    y -= 22;
  });

  y -= 4; rule(y);
  y -= 22; push('Subtotal', { size: 10, color: muted }); pushRight(money(c.subtotal), 10);
  y -= 18; push('Estimated tax', { size: 10, color: muted }); pushRight(money(c.tax), 10);
  y -= 8; rule(y);
  y -= 24; push('Total charged today', { size: 13, bold: true }); pushRight(money(c.total), 13, true);

  y -= 40; push('PAYMENT', { size: 9, bold: true, color: muted });
  y -= 15;
  const payLine = pay.method === 'card'
    ? `${pay.brand} ending in ${pay.last4}`
    : `${pay.brand}`;
  push(payLine, { size: 11 });
  y -= 15; push(`Transaction ID: ${number}`, { size: 9, color: muted });
  y -= 14; push(`Billing cycle: ${c.cycleLabel}. Next billing date: ${fmtDate(nextBill)}.`, { size: 9, color: muted });

  y = 70; rule(y);
  y -= 16; push('This is a recurring subscription and can be cancelled anytime from your dashboard.', { size: 8.5, color: muted });
  y -= 12; push('Thank you for choosing NeoLeads.', { size: 8.5, color: muted });

  const pdf = buildPdf({ texts, rects });
  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `NeoLeads-Invoice-${number}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
