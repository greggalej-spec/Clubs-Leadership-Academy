/* Options 6–10 in each category. Same rule as the first five: each one is a
   different thing to SAY, so choosing between them is an editorial decision
   rather than picking a favourite colourway. */
import { C, PHOTOS } from './content.js';
import {
  crown, lockup, headline, cohortBadge, deadlineChip, cta, qr, applyLink, applyBar, QR_SVG,
  pillars, photo, logistics, foot, partnerLine, scanOrTap, arrowCurve,
} from './components.mjs';

const E = [];
const add = (o) => { E.push(o); return o; };

const WA = { w: 1080, h: 1080, cat: 'whatsapp' };
const ST = { w: 1080, h: 1920, cat: 'story' };
const PO = { w: 1080, h: 1350, cat: 'post' };
const FL = { w: 1240, h: 1754, scale: 2, fsDiv: 34, tminDiv: 40, cat: 'flyer' };

/* ---------------- WHATSAPP 6–10 ---------------- */

add({ ...WA, id: 'whatsapp-6-learn', name: 'What you\'ll learn', body: `
<div class="stack pad-lg">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:1.15em">
    <h1 class="d d-lg">What you'll<br><span class="shout swash">actually</span> learn</h1>
    ${pillars(false, true)}
  </div>
  ${applyBar()}
</div>` });

add({ ...WA, id: 'whatsapp-7-logistics', name: 'Logistics at a glance', body: `
<div class="stack pad-lg">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:.85em">
    <h1 class="d d-lg">Six Saturdays.<br><span class="shout">That's it.</span></h1>
    ${logistics(true)}
    <div class="rule-h"></div>
    <div class="t-sm">${C.attendanceRule}</div>
  </div>
  ${applyBar()}
</div>` });

add({ ...WA, id: 'whatsapp-8-certificate', name: 'Certificate & recognition', body: `
<div class="stack">
  <div style="height:44%;position:relative">
    ${photo(PHOTOS.certs2, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim"></div>
    <div class="pad" style="position:absolute;inset:auto 0 0 0;z-index:3">${lockup()}</div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center">
    <div class="eyebrow">Finish all six</div>
    <h1 class="d d-lg" style="margin-top:.3em">Leave with a<br><span class="shout">certificate</span></h1>
    <p class="t-sm muted" style="margin-top:.5em;max-width:20em">${C.attendanceRule}</p>
    ${applyBar()}
  </div>
</div>` });

add({ ...WA, id: 'whatsapp-9-quote', name: 'Quote card', body: `
<div class="stack pad-lg">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="d shout" style="font-size:2.6em;line-height:.6">&ldquo;</div>
    <p style="font-weight:700;font-size:calc(var(--tmin)*1.62);line-height:1.28;margin-top:.35em;max-width:15em">${C.quote.short}</p>
    <div class="row gap center" style="margin-top:.9em">
      <span style="width:2em;height:var(--hair);background:var(--yellow)"></span>
      <span class="t-sm b">${C.programme}</span>
    </div>
  </div>
  ${applyBar()}
</div>` });

add({ ...WA, id: 'whatsapp-10-scan', name: 'Scan or tap CTA', body: `
<div class="stack pad-lg tc" style="align-items:center">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    <h1 class="d d-xl">Apply in<br><span class="shout swash">two minutes</span></h1>
    <div style="margin-top:1.1em">${scanOrTap('calc(var(--w) * 0.26)')}</div>
  </div>
  <div class="t-sm muted">${C.cohort} · ${C.year} · closes ${C.deadlineFull}</div>
</div>` });

/* ---------------- STORIES 6–10 ---------------- */

add({ ...ST, id: 'story-6-stat', name: '100+ leaders stat', body: `
<div class="stack pad-story">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="stat-big" style="font-size:3.4em">${C.stat.big}</div>
    <div class="d d-lg" style="margin-top:.15em">${C.stat.label}</div>
    <p class="t-lg muted" style="margin-top:.7em;max-width:13em">
      have already come through the ${C.programme}.
    </p>
    <div class="slab d d-sm" style="align-self:flex-start;margin-top:1em">${C.cohort} is open</div>
  </div>
  <div>${applyBar()}</div>
</div>` });

add({ ...ST, id: 'story-7-logistics', name: 'Logistics story', body: `
<div class="stack pad-story">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:1em">
    <h1 class="d d-lg">The <span class="shout swash">details</span></h1>
    ${logistics(true)}
    <div class="rule-h"></div>
    <div class="t-sm">${C.attendanceRule}</div>
  </div>
  <div>${deadlineChip('Apply by')}</div>
</div>` });

add({ ...ST, id: 'story-8-why-join', name: 'Why join', body: `
<div class="stack pad-story">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <h1 class="d d-lg">Why <span class="shout swash">join?</span></h1>
    <div style="margin-top:1em;display:flex;flex-direction:column;gap:.8em">
      ${C.whyJoin.map(w => `<div>
        <div class="d d-sm shout">${w.title}</div>
        <div class="t-sm muted" style="margin-top:.15em">${w.body}</div>
      </div>`).join('')}
    </div>
  </div>
  <div>${applyBar()}</div>
</div>` });

add({ ...ST, id: 'story-9-photo-proof', name: 'Photo proof', body: `
<div style="position:absolute;inset:0">
  ${photo(PHOTOS.crisis2, 'soft', 'position:absolute;inset:0;height:100%')}
  <div class="ph-scrim"></div>
</div>
<div class="stack pad-story" style="position:relative;z-index:4">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:flex-end">
    <div class="eyebrow">Real sessions. Real work.</div>
    <h1 class="d d-lg" style="margin-top:.3em">This is what<br>it <span class="shout swash">looks like</span></h1>
    <p class="t-sm muted" style="margin-top:.6em;max-width:16em">${C.sessionsLine} · ${C.locations.join(' & ')}</p>
  </div>
  <div>${deadlineChip('Apply by')}</div>
</div>` });

add({ ...ST, id: 'story-10-scan', name: 'Scan or tap story', body: `
<div class="stack pad-story tc" style="align-items:center">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    <h1 class="d d-xl">Apply in<br><span class="shout swash">two minutes</span></h1>
    <div style="margin-top:1.3em">${qr('calc(var(--w) * 0.36)', '')}</div>
    <div class="row gap center" style="margin-top:.9em">
      ${arrowCurve(true)}<span class="d d-sm shout">Scan this</span>
    </div>
    ${applyLink('t-sm b')}
  </div>
  <div class="t-sm muted">Closes ${C.deadlineFull}</div>
</div>` });

/* ---------------- POSTS 6–10 ---------------- */

add({ ...PO, id: 'post-6-stat', name: '100+ leaders stat', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="stat-big" style="font-size:3.2em">${C.stat.big}</div>
    <div class="d d-lg" style="margin-top:.1em">${C.stat.label}</div>
    <p class="t-lg muted" style="margin-top:.7em;max-width:16em">
      have already come through the ${C.programme}. ${C.cohort} is open now.
    </p>
  </div>
  ${applyBar()}
</div>` });

add({ ...PO, variant: 'paper', id: 'post-7-why-join', name: 'Why join', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <h1 class="d d-xl">Why <span class="swash">join?</span></h1>
    <div style="margin-top:1.1em;display:flex;flex-direction:column;gap:.75em">
      ${C.whyJoin.map(w => `<div>
        <div class="d d-sm">${w.title}</div>
        <div class="t-sm muted" style="margin-top:.12em">${w.body}</div>
      </div>`).join('')}
    </div>
  </div>
  ${applyBar()}
</div>` });

add({ ...PO, id: 'post-8-photo', name: 'Behind the scenes', body: `
<div class="stack">
  <div style="height:56%;position:relative">
    ${photo(PHOTOS.groupWork2, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim" style="background:linear-gradient(to bottom,oklch(0.19 0.05 262/.7),transparent 40%,oklch(0.19 0.05 262/.97))"></div>
    <div class="pad-lg" style="position:absolute;inset:0;z-index:3">${lockup()}</div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:space-between;padding-top:.1em">
    <div>
      <div class="eyebrow">Inside a session</div>
      <h1 class="d d-xl" style="margin-top:.3em">Not a lecture.<br><span class="shout swash">A workshop.</span></h1>
      <p class="t-sm muted" style="margin-top:.6em;max-width:20em">${C.sessionsLine} · ${C.locations.join(' & ')} · ${C.time}</p>
    </div>
    ${applyBar()}
  </div>
</div>` });

add({ ...PO, id: 'post-9-extended', name: 'Deadline extended', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="slab d d-md" style="align-self:flex-start">Extended</div>
    <h1 class="d d-hero" style="margin-top:.45em">More time<br>to <span class="shout swash">apply</span></h1>
    <p class="t-lg muted" style="margin-top:.7em;max-width:16em">
      Applications for ${C.cohort} now close ${C.deadlineFull}.
    </p>
  </div>
  <div class="row between center">${cta('Apply now', false)}${applyLink('t-sm b')}</div>
</div>` });

add({ ...PO, variant: 'deep', id: 'post-10-partners', name: 'Partners & credibility', body: `
<div class="stack pad-lg">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="eyebrow">Delivered by</div>
    <h1 class="d d-lg" style="margin-top:.4em">${C.partners[0]}<br><span class="shout">&amp; ${C.partners[1]}</span></h1>
    <p class="t-lg muted" style="margin-top:.8em;max-width:17em">
      ${C.programme} — ${C.descriptor.toLowerCase()}, now in its fourth cohort.
    </p>
    <div class="row gap center" style="margin-top:1em">
      <div class="stat-big" style="font-size:1.5em">${C.stat.big}</div>
      <div class="t-sm b">${C.stat.label}<br>to date</div>
    </div>
  </div>
  ${applyBar()}
</div>` });

/* ---------------- FLYERS 6–10 ---------------- */

add({ ...FL, id: 'flyer-6-typographic', name: 'Typographic, no photo', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    ${crown('crown')}
    <h1 class="d" style="font-size:4.4em;margin-top:.2em">
      ${C.headline[0]}<br><span class="shout swash">${C.headline[1]}</span>
      <span style="display:block;font-size:.4em;line-height:1.05;margin-top:.12em">${C.headline[2]}</span>
    </h1>
    <div class="t-lg b shout" style="margin-top:1em">${C.descriptor}</div>
    <div class="t-lg" style="margin-top:.2em">${C.tagline}</div>
    <div class="rule-h" style="margin:1.2em 0"></div>
    ${logistics(true)}
  </div>
  <div class="fixed">${scanOrTap('calc(var(--w) * 0.2)')}</div>
</div>` });

add({ ...FL, variant: 'paper', id: 'flyer-7-programme', name: 'Programme outline', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="fixed" style="margin-top:1.1em">
    <div class="eyebrow">Programme outline</div>
    <h1 class="d d-xl" style="margin-top:.3em">${C.programme}</h1>
    <div class="t-lg b" style="margin-top:.2em">${C.descriptor}</div>
  </div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:.9em">
    <div>
      <div class="eyebrow">What you'll learn</div>
      <div style="margin-top:.5em">${pillars(false, true)}</div>
    </div>
    <div class="rule-h"></div>
    ${logistics(false)}
    <div class="t-sm b">${C.attendanceRule}</div>
  </div>
  <div class="fixed">${scanOrTap('calc(var(--w) * 0.18)')}</div>
</div>` });

add({ ...FL, id: 'flyer-8-noticeboard', name: 'Noticeboard — giant QR', body: `
<div class="stack pad-lg tc" style="align-items:center">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    <h1 class="d" style="font-size:3.4em">${C.headline[0]}<br><span class="shout swash">${C.headline[1]}</span></h1>
    <div class="d d-md" style="margin-top:.25em">${C.headline[2]}</div>
    <div style="margin-top:1.1em">${qr('calc(var(--w) * 0.42)', '')}</div>
    <div class="row gap center" style="margin-top:.8em">
      ${arrowCurve(true)}<span class="d d-md shout">Scan to apply</span>
    </div>
    ${applyLink('t-sm b')}
  </div>
  <div class="fixed">
    <div class="t-sm">${C.days} · ${C.time} · ${C.locations.join(' & ')}</div>
    <div class="t-sm b shout" style="margin-top:.3em">Closes ${C.deadlineFull}</div>
  </div>
</div>` });

add({ ...FL, id: 'flyer-9-student', name: 'Student-facing', body: `
<div class="stack">
  <div class="fixed" style="height:36%;position:relative">
    ${photo(PHOTOS.ice2, 'soft', 'position:absolute;inset:0')}
    <div class="ph-scrim" style="background:linear-gradient(to bottom,oklch(0.19 0.05 262/.7),transparent 40%,oklch(0.19 0.05 262/.97))"></div>
    <div class="pad-lg" style="position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:space-between">
      <div class="row between center">${lockup()}${cohortBadge()}</div>
      <h1 class="d d-xl">You already<br><span class="shout swash">run things.</span></h1>
    </div>
  </div>
  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center;gap:.9em">
    <p class="t-lg">
      If you lead a club, a team or a programme at school, this is the training
      nobody gives you. ${C.sessionCount} Saturdays, ${C.locations.join(' and ')}.
    </p>
    <div>${pillars(false, false)}</div>
    <div class="rule-h"></div>
    ${logistics(true)}
  </div>
  <div class="band-yellow fixed pad-lg" style="padding-top:.95em;padding-bottom:.95em">
    ${scanOrTap('calc(var(--w) * 0.18)')}
  </div>
</div>` });

add({ ...FL, variant: 'paper', id: 'flyer-10-invitation', name: 'Formal invitation letter style', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="fixed" style="margin-top:1.3em">
    <div class="eyebrow">Invitation · ${C.cohort} · ${C.year}</div>
    <h1 class="d d-xl" style="margin-top:.35em">${C.programme}</h1>
    <div class="t-lg" style="margin-top:.25em">${C.descriptor}</div>
  </div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:.9em">
    <p class="t-lg" style="max-width:24em">
      Schools are invited to nominate student leaders for ${C.cohort} of the
      ${C.programme}, delivered by ${C.partners.join(' and ')}.
    </p>
    <p class="t" style="max-width:24em">
      ${C.audience}. The programme runs over ${C.sessionCount} sessions,
      ${C.days}, ${C.time}, in ${C.locations.join(" and ")}.
      ${C.attendanceRule}
    </p>
    <div class="rule-h"></div>
    <div>
      <div class="eyebrow">Programme content</div>
      <div style="margin-top:.5em">${pillars(true, false)}</div>
    </div>
  </div>
  <div class="fixed">
    <div class="rule-h" style="margin-bottom:.9em"></div>
    <div class="row between center gap">
      <div>
        <div class="d d-md">Applications close ${C.deadlineFull}</div>
        ${applyLink('t-sm b')}
        <div class="t-sm muted" style="margin-top:.35em">${C.email} · ${C.handle}</div>
      </div>
      ${qr('calc(var(--w) * 0.16)', '')}
    </div>
  </div>
</div>` });

/* Large-font master. A different structure from flyer-1, not a resize:
   flyer-1 is a dense information sheet read at arm's length, this is a
   banded poster read across a corridor. Big type forces hard editing —
   only the spine survives (what it is, what you learn, when, how to apply). */
add({ ...FL, fsDiv: 30, tminDiv: 31, id: 'flyer-11-master-large',
  name: 'Master — large font, banded poster', body: `
<div class="stack">
  <div class="fixed pad-lg" style="padding-bottom:.7em">
    <div class="row between center">${lockup()}${cohortBadge()}</div>
  </div>

  <div class="fixed pad-lg" style="padding-top:0;padding-bottom:.85em">
    <h1 class="d" style="font-size:3.15em">
      <span class="row gap-s center" style="gap:.24em"><span>${C.headline[0]}</span>${crown()}</span>
      <span class="shout" style="display:block">${C.headline[1]}</span>
      <span style="display:block;font-size:.4em;line-height:1.02">${C.headline[2]}</span>
    </h1>
  </div>

  <div class="band-yellow fixed pad-lg" style="padding-top:.7em;padding-bottom:.75em">
    <div class="d d-md">${C.descriptor}</div>
    <div class="t-sm b" style="margin-top:.12em">${C.programme}</div>
    <div class="t-sm" style="margin-top:.02em">${C.tagline}</div>
  </div>

  <div class="grow pad-lg" style="display:flex;flex-direction:column;justify-content:center;gap:.55em">
    ${C.pillars.map((p, i) => `
    <div class="row gap center tone-${p.tone}" style="border-left:calc(var(--hair)*3) solid var(--tone);padding-left:.55em">
      <span class="d" style="font-size:1em;color:var(--tone);min-width:1.6em">0${i + 1}</span>
      <span class="d" style="font-size:1em">${p.title}</span>
    </div>`).join('')}
  </div>

  <div class="fixed pad-lg" style="padding-top:0;padding-bottom:.85em">
    <div class="rule-h" style="margin-bottom:.7em"></div>
    <div class="row between center gap">
      <div>
        <div class="eyebrow">When</div>
        <div class="d d-md" style="margin-top:.1em">${C.days}</div>
        <div class="t-sm">${C.time}</div>
      </div>
      <div style="text-align:right">
        <div class="eyebrow">Where</div>
        <div class="d d-md" style="margin-top:.1em;line-height:1.06">${C.locations[0]}<br>${C.locations[1]}</div>
      </div>
    </div>
  </div>

  <div class="band-yellow fixed pad-lg" style="padding-top:.8em;padding-bottom:.85em">
    <div class="scan-tap">
      <a class="qr" style="width:calc(var(--w) * 0.2);height:calc(var(--w) * 0.2)" href="${C.applyUrl}">${QR_SVG}</a>
      <div class="scan-tap-copy">
        <div class="d d-md">Scan or tap to apply</div>
        ${applyLink('t-sm b')}
        <div class="t-sm b" style="margin-top:.2em">Closes ${C.deadlineFull}</div>
      </div>
    </div>
  </div>
</div>` });

/* ---------------- GENERAL MEDIA 6–10 ---------------- */

add({ w: 1200, h: 1200, scale: 1, cat: 'media',
  id: 'media-6-linkedin-square', name: 'LinkedIn / square announcement', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center">
    <div class="eyebrow">Applications open</div>
    <h1 class="d d-xl" style="margin-top:.3em">${C.programme}</h1>
    <div class="t-lg b shout" style="margin-top:.25em">${C.descriptor}</div>
    <p class="t muted" style="margin-top:.7em;max-width:20em">
      ${C.cohort} · ${C.sessionsLine} · ${C.locations.join(' & ')}
    </p>
  </div>
  ${applyBar()}
</div>` });

add({ w: 1640, h: 664, scale: 1, fsDiv: 34, tminDiv: 52, cat: 'media',
  id: 'media-7-fb-cover', name: 'Facebook cover', body: `
<div class="stack pad-lg" style="justify-content:center">
  <div class="row between center gap">
    <div>
      ${lockup()}
      <h1 class="d d-lg" style="margin-top:.55em">${C.headline[0]} <span class="shout">${C.headline[1]}</span> ${C.headline[2]}</h1>
      <div class="t-sm muted" style="margin-top:.35em">${C.programme} · ${C.cohort} · ${C.year}</div>
    </div>
    <div style="text-align:right">
      ${cohortBadge()}
      <div style="margin-top:.7em">${deadlineChip('Apply by')}</div>
    </div>
  </div>
</div>` });

add({ w: 1920, h: 1080, scale: 1, fsDiv: 53, tminDiv: 53, cat: 'media',
  id: 'media-8-slide', name: 'Presentation slide (school visits)', body: `
<div class="stack pad-lg">
  <div class="row between center">${lockup()}${cohortBadge()}</div>
  <div class="grow row between center gap" style="align-items:center">
    <div style="max-width:52%">
      ${headline('d-xl')}
      <div class="t b shout" style="margin-top:.7em">${C.descriptor}</div>
      <p class="t-sm muted" style="margin-top:.35em;max-width:24em">${C.audience}</p>
      <div style="margin-top:1.1em">${scanOrTap('calc(var(--w) * 0.12)')}</div>
    </div>
    <div style="width:32%;aspect-ratio:1/1;position:relative;flex:0 0 auto">
      ${photo(PHOTOS.panel2, 'soft', 'position:absolute;inset:0')}
    </div>
  </div>
  <div class="row between center">${deadlineChip('Apply by')}${foot()}</div>
</div>` });

add({ w: 1080, h: 1920, cat: 'media',
  id: 'media-9-highlight-cover', name: 'Story highlight cover', body: `
<div class="stack pad-story tc" style="align-items:center;justify-content:center">
  <div style="display:flex;flex-direction:column;align-items:center">
    ${crown('crown')}
    <div class="d d-hero" style="margin-top:.4em">${C.cohort}</div>
    <div class="d shout" style="font-size:2.2em;line-height:.9">${C.year}</div>
    <div class="t-sm b" style="margin-top:1em;letter-spacing:.16em;text-transform:uppercase">${C.programme}</div>
  </div>
</div>` });

add({ w: 1240, h: 1754, scale: 2, fsDiv: 30, cat: 'media',
  id: 'media-10-a3-poster', name: 'A3 noticeboard poster', body: `
<div class="stack pad-lg tc" style="align-items:center">
  ${lockup()}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;align-items:center">
    ${crown('crown')}
    <h1 class="d" style="font-size:3.6em;margin-top:.3em">
      ${C.headline[0]}<br><span class="shout swash">${C.headline[1]}</span>
    </h1>
    <div class="d d-md" style="margin-top:.3em">${C.headline[2]}</div>
    <div class="t-lg b shout" style="margin-top:.9em">${C.descriptor}</div>
    <div style="margin-top:1.4em;width:100%">${pillars(false, false)}</div>
    <div class="t" style="margin-top:1.4em">${C.days} · ${C.time}<br>${C.locations.join(' &amp; ')}</div>
  </div>
  <div class="fixed" style="display:flex;flex-direction:column;align-items:center">
    ${qr('calc(var(--w) * 0.28)', '')}
    <div class="row gap center" style="margin-top:.7em">
      ${arrowCurve(true)}<span class="d d-md shout">Scan to apply</span>
    </div>
    ${applyLink('t-sm b')}
    <div class="t-sm muted" style="margin-top:.35em">Closes ${C.deadlineFull}</div>
  </div>
</div>` });

export default E;
