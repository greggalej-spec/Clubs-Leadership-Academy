/* Send-ready message copy, generated from the same content.js as the images
   so the deadline can never drift between the picture and the words. */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { C } from './content.js';

const here = dirname(fileURLToPath(import.meta.url));

const blocks = [
  ['whatsapp-1-extended', 'Extended deadline — broadcast list / school groups', `Good news 👑

Applications for *${C.cohort}* of the *${C.programme}* are still open — you have until *${C.deadlineFull}*.

It's a mini-MBA for student leaders: ${C.sessionCount} Saturdays in October, ${C.time}, in ${C.locations.join(' and ')}.

Apply here 👉 ${C.applyUrl}`],

  ['whatsapp-2-parents', 'Parents & teachers — forwardable', `Know a student who leads?

The *${C.programme}* (${C.cohort}) is open for applications. It's practical leadership training — communication, budgeting, running a team — for the students already running clubs at school.

📅 ${C.days}, ${C.time}
📍 ${C.locations.join(' & ')}
🗓 Applications close ${C.deadlineFull}

${C.applyUrl}`],

  ['whatsapp-3-tag-a-leader', 'Student peer-to-peer', `Tag a leader 👑

You know exactly who runs the club that actually gets things done. Send them this.

*${C.programme} · ${C.cohort}*
${C.sessionCount} Saturdays in October · ${C.locations.join(' & ')}
Closes ${C.deadlineFull}

${C.applyUrl}`],

  ['whatsapp-4-deadline', 'Deadline countdown', `⏳ Applications close *${C.deadlineFull}*

*${C.programme}* — ${C.cohort}
${C.sessionsLine} · ${C.locations.join(' & ')} · ${C.time}

Take two minutes and apply: ${C.applyUrl}`],

  ['whatsapp-5-proof', 'Proof / credibility', `*${C.stat.big} ${C.stat.label}* have already come through the ${C.programme}.

${C.cohort} is open now. ${C.sessionCount} Saturdays in October, ${C.locations.join(' and ')}. ${C.attendanceRule}

Apply by ${C.deadlineFull} 👉 ${C.applyUrl}`],

  ['whatsapp-6-learn', 'What you\'ll learn', `What you'll actually learn at the *${C.programme}*:

${C.pillars.map(p => `• *${p.title}* — ${p.body}`).join('\n')}

${C.cohort} · ${C.sessionsLine}
Closes ${C.deadlineFull} · ${C.applyUrl}`],

  ['whatsapp-7-logistics', 'Logistics at a glance', `*${C.programme} — ${C.cohort}*

📅 ${C.days}
🕘 ${C.time}
📍 ${C.locations.join(' & ')}
✅ ${C.attendanceRule}

Apply by ${C.deadlineFull}: ${C.applyUrl}`],

  ['whatsapp-8-certificate', 'Certificate angle', `Finish all ${C.sessionCount} sessions, leave with a certificate.

The *${C.programme}* (${C.cohort}) runs ${C.days.toLowerCase()}, ${C.time}, in ${C.locations.join(' and ')}. ${C.attendanceRule}

Applications close ${C.deadlineFull} 👉 ${C.applyUrl}`],

  ['whatsapp-9-quote', 'Quote / inspiration', `"${C.quote.short}"

That's the whole idea behind the *${C.programme}*. ${C.cohort} is open.

Closes ${C.deadlineFull} · ${C.applyUrl}`],

  ['whatsapp-10-scan', 'Short CTA — pin this one', `Apply in two minutes 👇

*${C.programme} · ${C.cohort}*
Closes ${C.deadlineFull}

${C.applyUrl}`],
];

const md = `# WhatsApp blast — send-ready copy

Pair each block with the matching image in \`export/\` (same file name).
WhatsApp formatting: \`*bold*\`, \`_italic_\`. Generated from
\`build/content.js\` — if the deadline moves, re-run the build and this file
updates with the images, so the words and the picture can never disagree.

**Before sending:** paste the link into a chat and tap it once. If the apply
form has been closed or the short link retargeted, every asset is wrong at the
same time.

---

${blocks.map(([id, label, text]) => `## ${label}
\`${id}.png\`

\`\`\`
${text}
\`\`\`
`).join('\n---\n\n')}
---

## Posting order that usually works

1. **Announce** — extended deadline (1) to broadcast lists and school groups.
2. **Explain** — what you'll learn (6) or logistics (7) two days later.
3. **Prove** — 100+ leaders (5) or the certificate angle (8).
4. **Close** — countdown (4), then the short CTA (10) on the final day.

Stories carry no printed link by design: use Instagram's link sticker so the
tap target is native. The URL is printed on the feed posts and flyers instead.
`;

await writeFile(join(here, '..', 'whatsapp-copy.md'), md);
console.log(`whatsapp-copy.md written (${blocks.length} message blocks).`);
