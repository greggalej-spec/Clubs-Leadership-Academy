/* Shared HTML partials for the artboards. Every string of copy comes from
   content.js — nothing is written inline here. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { C, LOGOS } from './content.js';

const here = dirname(fileURLToPath(import.meta.url));
const IMG = '../../assets/img';

/* Inlined so the artboard renders with zero extra fetches. */
export const QR_SVG = readFileSync(join(here, '..', 'qr-apply.svg'), 'utf8')
  .replace(/<\?xml[^>]*\?>/, '')
  .replace('<svg', '<svg preserveAspectRatio="xMidYMid meet"');

export const crown = (cls = 'crown') => `
<svg class="${cls}" viewBox="0 0 100 64" aria-hidden="true">
  <path d="M6 60 L0 10 L26 30 L50 0 L74 30 L100 10 L94 60 Z"/>
</svg>`;

export const lockup = (opts = {}) => {
  const { costaatt = true, h } = opts;
  const style = h ? ` style="--lh:${h}"` : '';
  return `<div class="lockup"${style}>
  <img src="${IMG}/${LOGOS.main}" alt="Clubs Leadership Academy">
  ${costaatt ? `<span class="rule"></span><img src="${IMG}/${LOGOS.costaatt}" alt="COSTAATT">` : ''}
</div>`;
};

/* The headline is three lines: two quiet, one shouted. */
export const headline = (size = 'd-hero', withCrown = true) => `
<h1 class="d ${size}">
  <span class="row gap-s center" style="gap:.28em">
    <span>${C.headline[0]}</span>${withCrown ? crown() : ''}
  </span>
  <span class="shout" style="display:block">${C.headline[1]}</span>
  <span style="display:block;font-size:.44em;line-height:1">${C.headline[2]}</span>
</h1>`;

export const cohortBadge = () => `
<div class="slab d d-md" style="text-align:center;line-height:.95">
  ${C.cohort}<br><span style="font-size:1.5em">${C.year}</span>
</div>`;

export const deadlineChip = (label = 'Apply by') => `
<span class="chip">${label} ${C.deadline}</span>`;

/* Real anchors, not styled divs: Chrome's --print-to-pdf carries <a href>
   through as a clickable link annotation, so the same markup yields a
   tappable PDF and an ordinary PNG. */
export const cta = (text = 'Apply now', showUrl = true) => `
<a class="cta" href="${C.applyUrl}">${text}${arrowInline()}</a>
${showUrl ? `<a class="t-sm b link" style="display:block;margin-top:.42em" href="${C.applyUrl}">${C.displayUrl}</a>` : ''}`;

export const applyLink = (cls = 't-sm b') =>
  `<a class="${cls} link" href="${C.applyUrl}">${C.displayUrl}</a>`;

/* The single apply block used across every asset.

   Earlier this was a `row between` of a deadline chip and the URL. At the new
   larger type the 38-character URL either collided with the QR or wrapped
   mid-word. Stacking the two lines behind one accent rule removes the failure
   mode entirely and reads as a deliberate device rather than a patch. */
export const applyBar = (label = 'Apply by') => `
<a class="apply-bar" href="${C.applyUrl}">
  <span class="apply-bar-when">${label} ${C.deadline}</span>
  <span class="apply-bar-url">${C.displayUrl}</span>
</a>`;

/* Small chevron that sits inside the CTA button. */
export const arrowInline = () => `
<svg class="arrow-in" viewBox="0 0 32 24" aria-hidden="true">
  <path d="M0 9h20V0l12 12-12 12v-9H0z"/>
</svg>`;

/* Hand-drawn curved arrow pointing at the QR / link. `flip` mirrors it. */
export const arrowCurve = (flip = false) => `
<svg class="arrow-curve${flip ? ' flip' : ''}" viewBox="0 0 120 90" aria-hidden="true">
  <path d="M4 8C46 2 96 16 108 56" fill="none" stroke-linecap="round"/>
  <path d="M112 74 L96 46 L118 50 Z"/>
</svg>`;

export const qr = (size = '3.1em', caption = 'Scan to apply') => `
<div class="row gap center">
  <a class="qr" style="width:${size};height:${size}" href="${C.applyUrl}">${QR_SVG}</a>
  ${caption ? `<div class="t-sm b" style="max-width:5em">${caption}</div>` : ''}
</div>`;

/* The explicit two-route call to action Gregg asked for: scan it on paper,
   tap it on a screen. Same artwork serves the PNG and the PDF. */
export const scanOrTap = (size = 'calc(var(--w) * 0.2)') => `
<div class="scan-tap">
  <a class="qr" style="width:${size};height:${size}" href="${C.applyUrl}">${QR_SVG}</a>
  <div class="scan-tap-copy">
    <div class="row gap-s center">${arrowCurve(true)}<span class="d d-sm shout">Scan the code</span></div>
    <div class="t-sm b" style="margin:.35em 0 .3em">or tap the link below</div>
    ${applyLink('t-sm b')}
    <div class="t-sm b" style="margin-top:.25em">Closes ${C.deadlineFull}</div>
  </div>
</div>`;

export const pillars = (four = false, showBody = true) => `
<div class="pillars ${four ? 'pillars-4' : ''}">
  ${C.pillars.map(p => `<div class="pillar tone-${p.tone}">
    <h3>${p.title}</h3>${showBody ? `<p>${p.body}</p>` : ''}
  </div>`).join('')}
</div>`;

export const photo = (file, cls = '', style = '') =>
  `<div class="ph-wrap ${cls}" style="${style}"><img src="${IMG}/${file}" alt=""></div>`;

export const logistics = (compact = false) => `
<div class="row between gap" style="align-items:flex-start">
  <div>
    <div class="eyebrow">When</div>
    <div class="d d-sm" style="margin-top:.2em">${C.days}</div>
    <div class="t-sm muted">${C.time}</div>
  </div>
  <div>
    <div class="eyebrow">Where</div>
    <div class="d d-sm" style="margin-top:.2em;line-height:1.08">${C.locations[0]}<br>${C.locations[1]}</div>
  </div>
  ${compact ? '' : `<div>
    <div class="eyebrow">Sessions</div>
    <div class="d d-sm" style="margin-top:.2em">${C.sessionCount} in total</div>
    <div class="t-sm muted">Attend all ${C.sessionCount}</div>
  </div>`}
</div>`;

export const foot = (light = false) => `
<div class="row between foot ${light ? '' : 'muted'}">
  <span>${C.handle}</span>
  <span>${C.siteUrl}</span>
</div>`;

export const partnerLine = () =>
  `<div class="t-sm muted">${C.partners.join(' · ')}</div>`;
