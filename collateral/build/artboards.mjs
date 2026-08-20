/* The 25 assets. Each set of five is a distinct MESSAGE ANGLE, not a
   colour variation, so the pick is editorial rather than cosmetic.

   Deliberate departure from the source flyers: those cram every fact onto
   every sheet. Here each asset carries ONE message and the detail lives on
   the flyers, where someone has actually stopped to read. */
import { C, PHOTOS } from './content.js';
import {
  crown, lockup, headline, cohortBadge, deadlineChip, cta, qr, applyLink, applyBar,
  pillars, photo, logistics, foot, partnerLine,
} from './components.mjs';
import EXTRA from './artboards-extra.mjs';

const A = [];
const add = (o) => { A.push(o); return o; };

/* ============================================================
   WHATSAPP BLAST — 1080x1080
   Square survives WhatsApp's aggressive preview cropping.
   ============================================================ */
const WA = { w: 1080, h: 1080, cat: 'whatsapp' };

add({ ...WA, id: 'whatsapp-1-extended', name: 'Extended deadline (good news)', body: `
<div class="stack pad-lg">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="slab d d-md" style="align-self:flex-start;margin-bottom:.5em">Deadline extended</div>
    <h1 class="d d-xl">You still have<br><span class="shout swash">time</span> to apply</h1>
    <p class="t-lg muted" style="margin-top:.6em;max-width:14em">
      Applications for ${C.cohort} of the ${C.programme} are still open.
    </p>
    <div class="row gap center" style="margin-top:.85em">
      <div class="d d-lg shout">${C.deadlineFull}</div>
    </div>
  </div>
  <!-- CTA and QR share a row, so the button must NOT carry the URL under it:
       that is what previously wrapped into the QR. The link lives in the bar. -->
  <div class="row between center gap" style="align-items:flex-end">
    <div>
      ${cta('Apply now', false)}
      <div style="margin-top:.55em">${applyBar('Closes')}</div>
    </div>
    ${qr('calc(var(--w) * 0.19)', '')}
  </div>
</div>` });

add({ ...WA, id: 'whatsapp-2-parents', name: 'Parents & teachers forward', body: `
<div class="stack">
  <div style="height:46%;position:relative">
    ${photo(PHOTOS.groupWork, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim"></div>
    <div class="pad" style="position:absolute;inset:auto 0 0 0;z-index:3">
      ${lockup()}
    </div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center">
    <div class="eyebrow">For parents &amp; teachers</div>
    <h1 class="d d-lg" style="margin-top:.3em">Know a student<br>who <span class="shout">leads?</span></h1>
    <p class="t muted" style="margin-top:.55em;max-width:18em">
      ${C.descriptor}. ${C.audienceShort}. ${C.sessionsLine}.
    </p>
    ${applyBar()}
  </div>
</div>` });

add({ ...WA, id: 'whatsapp-3-tag-a-leader', name: 'Peer-to-peer — tag a leader', body: `
<div class="stack pad-lg tc" style="align-items:center;justify-content:center">
  ${crown('crown')}
  <h1 class="d d-hero" style="margin-top:.25em">Tag a<br><span class="shout swash">leader</span></h1>
  <p class="t-lg" style="margin-top:.7em;max-width:15em">
    Someone in your school runs the club that actually gets things done. Send them this.
  </p>
  <div class="slab d d-sm" style="margin-top:.9em">${C.cohort} · ${C.year}</div>
  <a class="t-sm b link" style="margin-top:1em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
  <div class="t-sm muted" style="margin-top:.3em">Applications close ${C.deadline}</div>
</div>` });

add({ ...WA, id: 'whatsapp-4-deadline', name: 'Deadline countdown', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${deadlineChip('Closing')}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="eyebrow">Applications close</div>
    <div class="d" style="font-size:4.6em;line-height:.95;margin-top:.1em">${C.deadlineMonthShort}<span class="shout">&nbsp;${C.deadlineDay}</span></div>
    <div class="d d-md" style="margin-top:.35em">${C.year}</div>
    <p class="t muted" style="margin-top:.7em;max-width:16em">
      ${C.sessionsLine} · ${C.locations.join(' &amp; ')}
    </p>
  </div>
  ${cta('Apply now')}
</div>` });

add({ ...WA, id: 'whatsapp-5-proof', name: 'Proof — 100+ leaders', body: `
<div class="stack">
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center">
    ${lockup()}
    <div class="row center gap" style="margin-top:1em;align-items:flex-end">
      <div class="stat-big">${C.stat.big}</div>
      <div class="d d-md" style="padding-bottom:.12em">${C.stat.label}</div>
    </div>
    <p class="t-lg" style="margin-top:.55em;max-width:16em">
      have already come through the ${C.programme}. ${C.cohort} is open now.
    </p>
    <div class="row gap center" style="margin-top:.85em">
      ${deadlineChip('Apply by')}
    </div>
  </div>
  <div class="fixed" style="height:29%;position:relative">
    ${photo(PHOTOS.certs, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim" style="background:linear-gradient(to bottom,oklch(0.19 0.05 262/.9),transparent 45%)"></div>
    <div class="pad" style="position:absolute;inset:0;z-index:3;display:flex;align-items:flex-end">
      ${applyLink('t-sm b')}
    </div>
  </div>
</div>` });

/* ============================================================
   INSTAGRAM STORIES — 1080x1920
   .pad-story keeps all content clear of Instagram's own UI.
   ============================================================ */
const ST = { w: 1080, h: 1920, cat: 'story' };

add({ ...ST, id: 'story-1-countdown', name: 'Big-date countdown', body: `
<div class="stack pad-story">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="eyebrow">Applications close</div>
    <div class="d" style="font-size:3.9em;line-height:.95;margin-top:.15em">
      ${C.deadlineMonthShort}<br><span class="shout">${C.deadlineDay}</span>
    </div>
    <div class="d d-md" style="margin-top:.3em">${C.year}</div>
    <p class="t-lg muted" style="margin-top:.8em;max-width:13em">
      ${C.programme} · ${C.cohort}
    </p>
  </div>
  <div>
    ${cta('Apply now')}
    <div class="t-sm muted" style="margin-top:.5em">${C.sessionsLine}</div>
  </div>
</div>` });

add({ ...ST, id: 'story-2-pillars', name: 'Four pillars', body: `
<div class="stack pad-story">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <h1 class="d d-lg">What you'll<br><span class="shout swash">actually</span> learn</h1>
    <div style="margin-top:1.7em">${pillars(false, true)}</div>
  </div>
  <div>
    ${deadlineChip('Apply by')}
    <a class="t-sm b link" style="margin-top:.5em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
  </div>
</div>` });

add({ ...ST, id: 'story-3-quote', name: 'Photo + quote', body: `
<div style="position:absolute;inset:0">
  ${photo(PHOTOS.panel, '', 'position:absolute;inset:0;height:100%')}
  <div class="ph-scrim"></div>
</div>
<div class="stack pad-story" style="position:relative;z-index:4">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:flex-end">
    <div class="d shout" style="font-size:2.4em;line-height:.9">&ldquo;</div>
    <p class="t-lg" style="max-width:14em;margin-top:-.2em">${C.quote.short}</p>
    <div class="t-sm muted" style="margin-top:.7em">${C.programme}</div>
  </div>
  <div>${deadlineChip('Apply by')}</div>
</div>` });

add({ ...ST, id: 'story-4-cta', name: 'CTA-dominant (link sticker)', body: `
<div class="stack pad-story tc" style="align-items:center">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    ${crown('crown')}
    <h1 class="d d-hero" style="margin-top:.3em">${C.headline[0]}<br><span class="shout">${C.headline[1]}</span></h1>
    <div class="d d-md" style="margin-top:.2em">${C.headline[2]}</div>
    <p class="t muted" style="margin-top:.8em;max-width:14em">${C.descriptor}</p>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center">
    <div class="d d-sm shout">Tap the link below</div>
    <svg viewBox="0 0 24 40" style="width:.8em;margin-top:.35em;fill:var(--yellow)"><path d="M12 0h0v30l8-8 3 3-12 12L-1 25l3-3 8 8V0z"/></svg>
    <div class="t-sm b" style="margin-top:.4em">Closes ${C.deadlineFull}</div>
  </div>
</div>` });

add({ ...ST, id: 'story-5-engagement', name: 'Poll / question frame', body: `
<div class="stack pad-story">
  ${lockup()}
  <div style="flex:0 0 auto;margin-top:1em">
    <div class="eyebrow">Question for you</div>
    <h1 class="d d-lg" style="margin-top:.3em">Do you run a<br><span class="shout swash">club</span> at school?</h1>
  </div>
  <!-- Deliberate empty band: this is where the poll/question sticker goes. -->
  <div class="grow" style="min-height:5em"></div>
  <div>
    <p class="t muted" style="max-width:14em;margin-bottom:.6em">
      ${C.cohort} of the ${C.programme} is open. ${C.sessionsLine}.
    </p>
    ${deadlineChip('Apply by')}
  </div>
</div>` });

/* ============================================================
   INSTAGRAM POSTS — 1080x1350 (4:5 = maximum feed height)
   ============================================================ */
const PO = { w: 1080, h: 1350, cat: 'post' };

add({ ...PO, id: 'post-1-hero', name: 'Hero — be the leader', body: `
<div class="stack">
  <div style="height:52%;position:relative">
    ${photo(PHOTOS.group, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim" style="background:linear-gradient(to bottom,oklch(0.19 0.05 262/.75),transparent 38%,oklch(0.19 0.05 262/.98))"></div>
    <div class="pad-lg" style="position:absolute;inset:0;z-index:3;display:flex;justify-content:space-between;align-items:flex-start">
      ${lockup()}
      ${cohortBadge()}
    </div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:space-between;padding-top:.1em">
    <div>
      <h1 class="d" style="font-size:3.7em">
        <span class="row gap-s center" style="gap:.26em"><span>${C.headline[0]}</span>${crown()}</span>
        <span class="shout" style="display:block">${C.headline[1]}</span>
        <span style="display:block;font-size:.42em;line-height:1">${C.headline[2]}</span>
      </h1>
      <p class="t-lg muted" style="margin-top:.7em;max-width:17em">${C.descriptor} — ${C.tagline}</p>
    </div>
    <div>
      <div class="rule-h" style="margin-bottom:.85em"></div>
      ${applyBar()}
    </div>
  </div>
</div>` });

add({ ...PO, id: 'post-2-pillars', name: 'Four pillars (carousel cover)', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}<span class="eyebrow">${C.cohort} · ${C.year}</span></div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <h1 class="d d-xl">Six Saturdays.<br><span class="shout swash">Four</span> things<br>you keep for life.</h1>
    <div style="margin-top:1.1em">${pillars(false, true)}</div>
  </div>
  ${applyBar()}
</div>` });

add({ ...PO, variant: 'deep', id: 'post-3-quote', name: 'Quote card', body: `
<div class="stack pad-lg">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="d shout" style="font-size:3em;line-height:.7">&ldquo;</div>
    <p class="d d-md" style="font-family:var(--font-body);text-transform:none;line-height:1.3;font-weight:600;margin-top:.25em">
      ${C.quote.text}
    </p>
    <div class="row gap center" style="margin-top:1em">
      <span style="width:2em;height:.09em;background:var(--yellow)"></span>
      <span class="t-sm b">${C.programme}</span>
    </div>
  </div>
  <div class="row between center">
    <span class="t-sm muted">${C.handle}</span>
    ${deadlineChip('Apply by')}
  </div>
</div>` });

add({ ...PO, variant: 'paper', id: 'post-4-logistics', name: 'Logistics — dates, places, rule', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:1.1em">
    <h1 class="d d-xl">The <span class="swash">details</span></h1>
    ${logistics(false)}
    <div class="rule-h"></div>
    <div class="pillars" style="gap:.5em .9em">
      ${C.whyJoin.map(w => `<div><div class="t b">${w.title}</div><div class="t-sm muted" style="margin-top:.1em">${w.body}</div></div>`).join('')}
    </div>
    <div class="slab slab-navy" style="align-self:flex-start;font-family:var(--font-body);text-transform:none;font-size:var(--tmin);font-weight:600;line-height:1.4;padding:.5em .7em">
      ${C.attendanceRule}
    </div>
  </div>
  ${applyBar()}
</div>` });

add({ ...PO, id: 'post-5-lastcall', name: 'Last call', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}<span class="eyebrow">${C.cohort} · ${C.year}</span></div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="slab d d-md" style="align-self:flex-start">Last call</div>
    <h1 class="d d-hero" style="margin-top:.45em">Applications<br>close<br><span class="shout swash">${C.deadlineMonthShort} ${C.deadlineDay}</span></h1>
    <p class="t-lg muted" style="margin-top:.75em;max-width:15em">
      ${C.sessionsLine} · ${C.locations.join(' &amp; ')} · ${C.time}
    </p>
  </div>
  <div class="row between center gap" style="align-items:flex-end">
    <div>
      ${cta('Apply now', false)}
      <div style="margin-top:.55em">${applyBar('Closes')}</div>
    </div>
    ${qr('calc(var(--w) * 0.19)','')}
  </div>
</div>` });

/* ============================================================
   ONLINE FLYERS — 1240x1754 at 2x (A4 ratio -> 2480x3508 print)
   These are where the detail belongs.
   ============================================================ */
const FL = { w: 1240, h: 1754, scale: 2, fsDiv: 34, tminDiv: 40, cat: 'flyer' };

/* Sections use .fixed (flex:0 0 auto) so that if content ever outgrows the
   sheet it PUSHES PAST the edge and the overflow probe catches it, rather
   than flex silently compressing a band and clipping the text inside it —
   which is exactly how this flyer first shipped a hidden 231px overflow. */
add({ ...FL, fsDiv: 38, id: 'flyer-1-master', name: 'Full-detail master', body: `
<div class="stack">
  <div class="fixed" style="height:27%;position:relative">
    ${photo(PHOTOS.group, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim" style="background:linear-gradient(to bottom,oklch(0.19 0.05 262/.82),oklch(0.19 0.05 262/.55) 45%,oklch(0.19 0.05 262/.97))"></div>
    <div class="pad-lg" style="position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:space-between">
      <div class="row between center">${lockup()}${cohortBadge()}</div>
      ${headline('d-xl')}
    </div>
  </div>
  <div class="fixed pad-lg" style="padding-top:.9em;padding-bottom:.75em">
    <div class="d d-md">${C.programme}</div>
    <div class="t-sm shout b" style="margin-top:.15em">${C.descriptor} · ${C.tagline}</div>
  </div>
  <div class="band fixed pad-lg" style="padding-top:.85em;padding-bottom:.9em">
    <div class="eyebrow">What you'll learn</div>
    <div style="margin-top:.6em">${pillars(true, true)}</div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
    ${logistics(false)}
    <div class="rule-h"></div>
    <div class="t-sm">${C.attendanceRule} ${C.audience}</div>
  </div>
  <div class="band-yellow fixed pad-lg" style="padding-top:1em;padding-bottom:1em">
    <div class="row between center gap">
      <div>
        <div class="d d-lg">Apply now</div>
        <a class="t-sm b link" style="margin-top:.15em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
        <div class="t-sm" style="margin-top:.4em">Closes ${C.deadlineFull} · ${C.openTo}</div>
      </div>
      ${qr('calc(var(--w) * 0.19)', '')}
    </div>
    <!-- Site URL deliberately omitted here: HTTPS is not provisioned on the
         custom domain, so print points at the email + handle instead. -->
    <div class="row between t-sm" style="margin-top:.7em;font-weight:700">
      <span>${C.email}</span><span>${C.handle}</span>
    </div>
  </div>
</div>` });

add({ ...FL, id: 'flyer-2-simple', name: 'One-glance simplified', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    ${crown('crown')}
    ${headline('d-hero', false)}
    <p class="t-lg" style="margin-top:.9em;max-width:17em">${C.descriptor}</p>
    <div class="t-lg shout b" style="margin-top:.3em">${C.tagline}</div>
    <div style="margin-top:1.6em">${pillars(false, false)}</div>
  </div>
  <div>
    <div class="rule-h" style="margin-bottom:1em"></div>
    <div class="row between center gap">
      <div>
        <div class="d d-md">${C.days}</div>
        <div class="t-sm muted">${C.time} · ${C.locations.join(' &amp; ')}</div>
        <div class="t-sm shout b" style="margin-top:.5em">Applications close ${C.deadlineFull}</div>
      </div>
      ${qr('calc(var(--w) * 0.185)', 'Scan to apply')}
    </div>
  </div>
</div>` });

add({ ...FL, id: 'flyer-3-photo', name: 'Photo-led', body: `
<div class="stack">
  <div style="height:52%;position:relative">
    ${photo(PHOTOS.crisis, '', 'position:absolute;inset:0')}
    <div class="ph-scrim" style="background:linear-gradient(to bottom,oklch(0.19 0.05 262/.7),transparent 35%,oklch(0.19 0.05 262/.98))"></div>
    <div class="pad-lg" style="position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:space-between">
      <div class="row between center">${lockup()}${cohortBadge()}</div>
      <div>
        <div class="eyebrow">${C.cohort} is open</div>
        ${headline('d-xl')}
      </div>
    </div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center;gap:.85em">
    <p class="t-lg" style="max-width:19em">
      ${C.programme} — ${C.descriptor.toLowerCase()}.
    </p>
    <div>${pillars(true, false)}</div>
    <div class="rule-h"></div>
    ${logistics(true)}
  </div>
  <div class="band-yellow pad-lg" style="padding-top:.95em;padding-bottom:.95em">
    <div class="row between center gap">
      <div>
        <div class="d d-lg">Apply by ${C.deadline}</div>
        <a class="t-sm b link" style="margin-top:.15em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
      </div>
      ${qr('calc(var(--w) * 0.175)','')}
    </div>
  </div>
</div>` });

add({ ...FL, fsDiv: 39, variant: 'paper', id: 'flyer-4-schools', name: 'For school administration', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div style="margin-top:1.4em">
    <div class="eyebrow">Invitation to secondary schools</div>
    <h1 class="d d-xl" style="margin-top:.35em">${C.programme}</h1>
    <div class="t-lg b" style="margin-top:.25em">${C.cohort} · ${C.year} · ${C.descriptor}</div>
  </div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:.72em">
    <p class="t-lg" style="max-width:22em">
      A structured leadership programme for the students who run your school's
      clubs, organisations and programmes. ${C.stat.big} ${C.stat.label} have
      completed it to date.
    </p>
    <div>
      <div class="eyebrow">Programme content</div>
      <div style="margin-top:.6em">${pillars(false, true)}</div>
    </div>
    <div class="rule-h"></div>
    ${logistics(false)}
    <div class="t-sm b">${C.attendanceRule}</div>
  </div>
  <div>
    <div class="row between center gap">
      <div>
        <div class="d d-md">Applications close ${C.deadlineFull}</div>
        <a class="t-sm b link" style="margin-top:.2em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
        <div class="t-sm muted" style="margin-top:.4em">${C.email}</div>
      </div>
      ${qr('calc(var(--w) * 0.175)','')}
    </div>
    <div style="margin-top:.9em">${partnerLine()}</div>
  </div>
</div>` });

add({ ...FL, fsDiv: 44, id: 'flyer-5-parents', name: 'Parent-facing', body: `
<div class="stack">
  <div class="fixed" style="height:29%;position:relative">
    ${photo(PHOTOS.certs2, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim" style="background:linear-gradient(to bottom,oklch(0.19 0.05 262/.8),transparent 45%,oklch(0.19 0.05 262/.96))"></div>
    <div class="pad-lg" style="position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:space-between">
      ${lockup()}
      <div>
        <div class="eyebrow">For parents &amp; guardians</div>
        <h1 class="d d-xl" style="margin-top:.3em">Six Saturdays<br>that <span class="shout swash">change</span> things</h1>
      </div>
    </div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center;gap:1em">
    <p class="t-lg" style="max-width:20em">
      ${C.descriptor} — real training in leadership, communication,
      budgeting and running a team, for the students already doing it at school.
    </p>
    <div>
      <div class="eyebrow">What they come away with</div>
      <div class="pillars" style="margin-top:.55em;gap:.5em .9em">
        ${C.whyJoin.map(w => `<div><div class="t b shout">${w.title}</div><div class="t-sm muted" style="margin-top:.15em">${w.body}</div></div>`).join('')}
      </div>
    </div>
    <div class="rule-h"></div>
    ${logistics(true)}
    <div class="t-sm">${C.attendanceRule} ${C.openTo}.</div>
  </div>
  <div class="band-yellow pad-lg" style="padding-top:.95em;padding-bottom:.95em">
    <div class="row between center gap">
      <div>
        <div class="d d-lg">Apply by ${C.deadline}</div>
        <a class="t-sm b link" style="margin-top:.15em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
        <div class="t-sm" style="margin-top:.35em">${C.email}</div>
      </div>
      ${qr('calc(var(--w) * 0.175)','')}
    </div>
  </div>
</div>` });

/* ============================================================
   GENERAL MEDIA — remaining platform sizes
   ============================================================ */

add({ w: 1200, h: 630, scale: 2, fsDiv: 33, tminDiv: 47, cat: 'media',
  id: 'media-1-link-card', name: 'Facebook / LinkedIn link card', body: `
<div class="stack" style="flex-direction:row">
  <div class="pad grow" style="display:flex;flex-direction:column;justify-content:space-between">
    ${lockup()}
    <div>
      <div class="eyebrow">${C.cohort} · ${C.year}</div>
      <h1 class="d d-xl" style="margin-top:.25em">${C.headline[0]} <span class="shout">${C.headline[1]}</span><br>${C.headline[2]}</h1>
      <p class="t-sm muted" style="margin-top:.4em;max-width:20em">${C.descriptor} · ${C.sessionsLine}</p>
    </div>
    ${deadlineChip('Apply by')}
  </div>
  <div style="width:29%;position:relative">
    ${photo(PHOTOS.panel2, 'soft', 'position:absolute;inset:0')}
  </div>
</div>` });

add({ w: 1080, h: 1920, cat: 'media',
  id: 'media-2-status', name: 'WhatsApp Status', body: `
<div class="stack pad-story tc" style="align-items:center">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    <div class="slab d d-sm">${C.cohort} · ${C.year}</div>
    <h1 class="d d-hero" style="margin-top:.6em">${C.headline[0]}<br><span class="shout swash">${C.headline[1]}</span></h1>
    <div class="d d-md" style="margin-top:.25em">${C.headline[2]}</div>
    <p class="t-lg muted" style="margin-top:.9em;max-width:20em">${C.sessionsLine}<br>${C.locations.join(" &amp; ")}</p>
    <div style="margin-top:1.2em">${qr('calc(var(--w) * 0.20)','')}</div>
    <a class="t-sm b link" style="margin-top:.7em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
  </div>
  <div>${deadlineChip('Closes')}</div>
</div>` });

add({ w: 1200, h: 400, scale: 2, fsDiv: 36, tminDiv: 46, cat: 'media',
  id: 'media-3-email-banner', name: 'Email banner', body: `
<div class="row between center pad-lg" style="height:100%">
  <div>
    ${lockup()}
    <h1 class="d d-lg" style="margin-top:.5em">${C.headline[0]} <span class="shout">${C.headline[1]}</span> ${C.headline[2]}</h1>
    <div class="t-sm muted" style="margin-top:.35em">${C.cohort} · ${C.year} · ${C.descriptor}</div>
  </div>
  <div style="text-align:right">
    ${deadlineChip('Apply by')}
    <a class="t-sm b link" style="margin-top:.5em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
  </div>
</div>` });

add({ w: 1600, h: 900, scale: 1, fsDiv: 44, tminDiv: 44, cat: 'media',
  id: 'media-4-x-card', name: 'X / Twitter card', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow row between center gap" style="align-items:center">
    <div>
      ${headline('d-xl')}
      <p class="t muted" style="margin-top:.6em;max-width:18em">${C.descriptor} — ${C.tagline}</p>
      <div style="margin-top:.9em">${deadlineChip('Apply by')}</div>
    </div>
    <div style="width:32%;aspect-ratio:1/1;position:relative;flex:0 0 auto">
      ${photo(PHOTOS.ice, 'soft', 'position:absolute;inset:0')}
    </div>
  </div>
  ${foot()}
</div>` });

add({ w: 874, h: 1240, scale: 2, cat: 'media',
  id: 'media-5-handbill', name: 'A5 noticeboard handbill', body: `
<div class="stack pad-lg tc" style="align-items:center">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    ${crown('crown')}
    <h1 class="d d-hero" style="margin-top:.35em">${C.headline[0]}<br><span class="shout swash">${C.headline[1]}</span></h1>
    <div class="d d-md" style="margin-top:.25em">${C.headline[2]}</div>
    <p class="t" style="margin-top:.8em;max-width:15em">${C.descriptor}</p>
    <div style="margin-top:1.3em;width:100%">${pillars(false, false)}</div>
    <div class="t-sm muted" style="margin-top:1.2em">${C.days} · ${C.time}<br>${C.locations.join(' &amp; ')}</div>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;width:100%">
    ${qr('calc(var(--w) * 0.26)', '')}
    <div class="d d-sm shout" style="margin-top:.6em">Scan to apply</div>
    <a class="t-sm b link" style="margin-top:.25em;display:block" href="${C.applyUrl}">${C.displayUrl}</a>
    <div class="t-sm muted" style="margin-top:.45em">Closes ${C.deadlineFull}</div>
  </div>
</div>` });

A.push(...EXTRA);

export default A;
