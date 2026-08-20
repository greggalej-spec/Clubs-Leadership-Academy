/* ============================================================
   Cohort 4 campaign collateral — THE ONLY FILE YOU EDIT.

   Change a value here, run `node collateral/build/all.mjs`,
   and all 25 assets regenerate. The deadline in particular is
   deliberately a single value: it was moved once already
   (Aug 22 -> Sep 1) and may move again.

   PROVENANCE: every string below traces to either the six
   supplied Cohort 4 flyer images or the site's own
   data/site-data.js + README. Nothing here is invented.
   The site README is explicit: do not add stats,
   testimonials, dates or sponsors beyond source material.
   ============================================================ */

export const C = {
  // --- the movable pieces -----------------------------------
  deadline:      'September 1',
  deadlineFull:  'September 1, 2026',
  // Aug 22 was circulated publicly as a nudge, not a hard close.
  // `extended: true` unlocks the "good news / extended" framing.
  extended:      true,
  previousDeadline: 'August 22',

  // Big-type variants of the same date, for the three artboards that set the
  // month and day at display size. These exist so nothing hardcodes "Sept":
  // a hardcoded month survives a date change silently, which is exactly the
  // drift this file is meant to prevent. Keep them in step with `deadline`.
  deadlineMonthShort: 'Sept',
  deadlineDay:        '1',

  applyUrl:      'https://tinyurl.com/ApplicationCohort4',
  // Shown as text. The protocol is dropped: it reads as noise, and those 8
  // characters were long enough to collide with QR codes and deadline chips.
  displayUrl:    'tinyurl.com/ApplicationCohort4',
  // Shown as text on assets. Kept protocol-less because HTTPS on the
  // custom domain is currently broken (GitHub Pages cert not provisioned)
  // — the tinyurl above is the safe primary CTA until that is fixed.
  siteUrl:       'weareleaders.academy',

  // --- identity ---------------------------------------------
  cohort:        'Cohort 4',
  year:          '2026',
  programme:     'School Clubs Leadership Academy',
  descriptor:    'A Mini-MBA for Student Leaders',
  headline:      ['Be the', 'Leader', 'your school needs'],
  tagline:       'Real skills. Real impact. Real you.',
  signoff:       ['Lead today.', 'Change tomorrow.', 'Leave a legacy.'],
  audience:      'For student leaders & aspiring leaders of secondary school clubs across Trinidad & Tobago',
  audienceShort: 'Secondary school club leaders across T&T',

  // --- logistics --------------------------------------------
  sessionCount:  '6',
  sessionsLine:  '6 sessions · Saturdays in October',
  days:          'Saturdays in October',
  time:          '9:00am – 12:00pm',
  locations:     ['Port of Spain', 'San Fernando'],
  attendanceRule:'All 6 sessions must be attended to receive completion recognition.',
  openTo:        'Open to all students',

  // --- the numbers (from the flyer's own stat block) --------
  stat:          { big: '100+', label: 'student leaders' },
  statLine:      ['100+ student leaders.', '6 powerful sessions.', '1 you.'],

  // --- four pillars (colour = the logo's puzzle primaries) --
  pillars: [
    { title: 'Grow Your Mind',    body: 'Leadership, strategy & smart goals',                    tone: 'red'    },
    { title: 'Level Up Your Skills', body: 'Communication, problem solving, meetings & tech tools', tone: 'yellow' },
    { title: 'Manage Like a Boss',body: 'Budgets, fundraising & crisis management',               tone: 'green'  },
    { title: 'Build Your Impact', body: 'Stronger clubs. Stronger schools. Stronger you.',        tone: 'blue'   },
  ],

  gains: [
    'Practical leadership skills',
    'Tools to make a real difference',
    'A network of like-minded leaders',
    'A stronger future for your school & community',
  ],

  // From the "Applications Now Open" source flyer
  whyJoin: [
    { title: 'Leadership Training', body: 'Develop the skills to lead with confidence.' },
    { title: 'Team Building',       body: 'Collaborate, connect, and create strong relationships.' },
    { title: 'Public Speaking',     body: 'Build your voice and communicate with impact.' },
    { title: 'Certificate',         body: 'Earn a certificate of participation upon completion.' },
  ],

  quote: {
    text: 'Great leaders don’t create followers; they create leaders. As such, they lead with purpose, serve with integrity, and inspire action.',
    short: 'Great leaders don’t create followers; they create leaders.',
  },

  // --- contact ----------------------------------------------
  email:     'leadershipacademytt@gmail.com',
  handle:    '@leadership.academy.tt',
  socials:   ['Instagram', 'TikTok', 'Facebook'],
  partners:  ['St. Mary’s College Past Students’ Union', 'COSTAATT'],
};

// Photography available on disk (assets/img/). Real cohort 1 participants —
// chosen over stock because the site README requires sourced material.
export const PHOTOS = {
  group:      'cohort1-group-shot.jpg',
  crisis:     'cohort1-crisis-game-1.jpg',
  crisis2:    'cohort1-crisis-game-2.jpg',
  certs:      'cohort1-certificates-1.jpg',
  certs2:     'cohort1-certificates-2.jpg',
  panel:      'cohort1-podcast-panel-1.jpg',
  panel2:     'cohort1-podcast-panel-2.jpg',
  groupWork:  'cohort1-group-work-1.jpg',
  groupWork2: 'cohort1-group-work-2.jpg',
  ice:        'cohort1-icebreaker-1.jpg',
  ice2:       'cohort1-icebreaker-2.jpg',
  sponsor:    'cohort1-sponsor-presentation.jpg',
};

export const LOGOS = {
  main:     'logo-main.jpg',
  hands:    'logo-hands.jpg',
  costaatt: 'logo-costaatt.jpg',
};
