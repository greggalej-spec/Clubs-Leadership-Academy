/* ============================================================
   Clubs Leadership Academy — site data
   THIS IS THE ONLY FILE YOU EDIT for routine updates:
   apply links, dates, cohort photos, syllabus key points.
   ============================================================ */
window.SITE_DATA = {
  currentCohort: 4,
  currentCohortYears: "2026/27",

  // When exact dates are confirmed, set e.g. "December 2026 – January 2027".
  // Leave null to show the TBA label.
  dates: null,
  datesTbaLabel: "Dates for Cohort 4 will be announced soon",

  /* ---- APPLY ----
     Each role gets a link when its form/process exists. While url is null,
     the site shows "opening soon" + an email fallback with a role-specific
     subject line. */
  apply: {
    student: {
      title: "Student Leader",
      url: null,
      blurb: "For students who hold leadership roles in clubs at their secondary school. Schools may nominate up to five students, and every student — nominated or not — completes the application form."
    },
    facilitator: {
      title: "Facilitator",
      url: null,
      blurb: "Lead workshop sessions and guide group activities. Facilitators are experienced professionals from regional and international organisations and COSTAATT."
    },
    coordinator: {
      title: "Coordinator",
      url: null,
      blurb: "Help organise and run the programme — logistics, communications, and support across the Port of Spain and San Fernando sessions."
    },
    speaker: {
      title: "Speaker",
      url: null,
      blurb: "Share your leadership journey with the cohort. Past trainers include respected coaches, captains of industry, academia and our heroes."
    }
  },

  contacts: {
    james: { name: "James Walker", email: "president@cicpsu.org", phone: "868-774-7624" },
    eric: { name: "Eric Hopkins II", email: "ericson07@gmail.com", phone: "868-345-1112" }
  },

  instagram: "leadership.academy.tt",
  promoVideoUrl: "https://tinyurl.com/ClubsLeadershipAcademyVideo",

  /* ---- MODULES / CONTENT ----
     "points" powers the Content page. Append key points, session notes and
     takeaways as each module runs — an empty array shows a "posted as the
     cohort runs" note. */
  modules: [
    {
      name: "Leading Self",
      tagline: "Self-awareness, confidence, strengths",
      points: []
    },
    {
      name: "Leading Others",
      tagline: "Planning, time management, running meetings",
      points: []
    },
    {
      name: "Communication",
      tagline: "Motivating volunteers, pitching ideas",
      points: []
    },
    {
      name: "Fundraising",
      tagline: "Financial sustainability, controls",
      points: []
    },
    {
      name: "Leading Change",
      tagline: "Managing change and crises",
      points: []
    }
  ],

  /* ---- COHORTS ----
     One entry per cohort. Add photos by dropping files in assets/img/
     (+ same filename in assets/img/thumbs/) and appending to "photos".
     A cohort with no photos shows a "media coming soon" state.
     Optional per-cohort "video": { src, poster, caption }. */
  cohorts: [
    {
      num: 1,
      years: "2023/24",
      summary: "The first cohort — icebreakers, group work, the crisis simulation game, podcast panels and certificate day.",
      video: {
        src: "assets/video/highlight.mp4",
        poster: "assets/img/video-poster.jpg",
        caption: "Certificate day celebrations"
      },
      photos: [
        { src: "cohort1-group-shot.jpg",           alt: "Cohort 1 participants and facilitators gathered for a group photo", label: "The full cohort" },
        { src: "cohort1-icebreaker-1.jpg",         alt: "Students laughing during an icebreaker activity", label: "Icebreakers" },
        { src: "cohort1-group-work-1.jpg",         alt: "Students collaborating in a group work session", label: "Group work" },
        { src: "cohort1-crisis-game-1.jpg",        alt: "Teams competing in the crisis simulation game", label: "Crisis game" },
        { src: "cohort1-podcast-panel-1.jpg",      alt: "Students speaking on the podcast panel", label: "Podcast panel" },
        { src: "cohort1-sponsor-presentation.jpg", alt: "Sponsor presentation to the cohort", label: "Sponsor session" },
        { src: "cohort1-certificates-1.jpg",       alt: "A participant receiving their certificate", label: "Certificates" },
        { src: "cohort1-crisis-game-2.jpg",        alt: "Students strategising during the crisis game", label: "Crisis game" },
        { src: "cohort1-group-work-2.jpg",         alt: "A team working through a planning exercise", label: "Group work" },
        { src: "cohort1-icebreaker-2.jpg",         alt: "An energetic icebreaker round", label: "Icebreakers" },
        { src: "cohort1-podcast-panel-2.jpg",      alt: "Panel discussion in front of the cohort", label: "Podcast panel" },
        { src: "cohort1-crisis-game-3.jpg",        alt: "A team mid-challenge in the crisis game", label: "Crisis game" },
        { src: "cohort1-certificates-2.jpg",       alt: "Certificate handout at the closing session", label: "Certificates" }
      ]
    },
    { num: 2, years: "2024/25", summary: "", photos: [] },
    { num: 3, years: "2025/26", summary: "The programme extended South — a new San Fernando programme ran concurrently with Port of Spain for the first time.", photos: [] },
    { num: 4, years: "2026/27", summary: "", photos: [] }
  ],

  /* ---- SPONSORS ----
     Confirmed sponsors only. Add { name, note, logo? (path in assets/img/) } */
  sponsors: [
    { name: "Caribbean Gas Chemical Limited (CGCL)", note: "Cohort sponsor" }
  ]
};
