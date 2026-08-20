/* ============================================================
   Clubs Leadership Academy — site data
   THIS IS THE ONLY FILE YOU EDIT for routine updates.
   ============================================================ */
window.SITE_DATA = {
  cohort: 4,
  cohortYears: "2026/27",

  // When the cohort 4 application form link exists, paste it here
  // (e.g. "https://tinyurl.com/LeadershipApplication27") and the
  // Apply buttons go live automatically. Leave null for the
  // "applications opening soon" state.
  applicationUrl: "https://tinyurl.com/ApplicationCohort4",

  // When exact dates are confirmed, set e.g. "December 2026 – January 2027"
  // (or full session dates). Leave null to show the TBA label.
  dates: "Saturdays in October 2026, 9:00am – 12:00pm",
  datesTbaLabel: "Dates for Cohort 4 will be announced soon",

  // Application deadline. Extended from the August 22 date that was printed
  // on the first run of flyers — that was a nudge to encourage submissions,
  // not a hard close. Keep this in step with collateral/build/content.js.
  deadline: "September 1, 2026",

  // Session venues (from the Cohort 4 flyer).
  locations: ["Port of Spain", "San Fernando"],

  // Contacts (from the 2025/26 brochure + invitation letter)
  contacts: {
    james: { name: "James Walker", email: "president@cicpsu.org", phone: "868-774-7624" },
    eric: { name: "Eric Hopkins II", email: "ericson07@gmail.com", phone: "868-345-1112" }
  },

  instagram: "leadership.academy.tt",

  // Promo video (past participants & organisers in their own words)
  promoVideoUrl: "https://tinyurl.com/ClubsLeadershipAcademyVideo",

  // Gallery — add new cohort media by dropping files in assets/img/
  // (+ a matching small copy in assets/img/thumbs/) and appending here.
  gallery: [
    { src: "cohort1-group-shot.jpg",            alt: "Cohort 1 participants and facilitators gathered for a group photo", label: "The full cohort", cohort: 1 },
    { src: "cohort1-icebreaker-1.jpg",          alt: "Students laughing during an icebreaker activity", label: "Icebreakers", cohort: 1 },
    { src: "cohort1-group-work-1.jpg",          alt: "Students collaborating in a group work session", label: "Group work", cohort: 1 },
    { src: "cohort1-crisis-game-1.jpg",         alt: "Teams competing in the crisis simulation game", label: "Crisis game", cohort: 1 },
    { src: "cohort1-podcast-panel-1.jpg",       alt: "Students speaking on the podcast panel", label: "Podcast panel", cohort: 1 },
    { src: "cohort1-sponsor-presentation.jpg",  alt: "Sponsor presentation to the cohort", label: "Sponsor session", cohort: 1 },
    { src: "cohort1-certificates-1.jpg",        alt: "A participant receiving their certificate", label: "Certificates", cohort: 1 },
    { src: "cohort1-crisis-game-2.jpg",         alt: "Students strategising during the crisis game", label: "Crisis game", cohort: 1 },
    { src: "cohort1-group-work-2.jpg",          alt: "A team working through a planning exercise", label: "Group work", cohort: 1 },
    { src: "cohort1-icebreaker-2.jpg",          alt: "An energetic icebreaker round", label: "Icebreakers", cohort: 1 },
    { src: "cohort1-podcast-panel-2.jpg",       alt: "Panel discussion in front of the cohort", label: "Podcast panel", cohort: 1 },
    { src: "cohort1-certificates-2.jpg",        alt: "Certificate handout at the closing session", label: "Certificates", cohort: 1 }
  ]
};
