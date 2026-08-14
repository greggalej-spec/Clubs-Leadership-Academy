# School Clubs Leadership Academy — website

Multi-page static site for the Schools Clubs Leadership Academy (St. Mary's College
Past Students' Union + COSTAATT, Trinidad & Tobago). No build step — plain
HTML/CSS/JS, hosted on GitHub Pages.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Home — hero, programme overview, modules, highlights, people |
| `content.html` | Syllabus breakdown; key points per module to supplement sessions |
| `cohorts.html` | Index of all cohorts |
| `cohort.html?c=N` | One page per cohort — photos (direct download for personal use) + video |
| `apply.html` | Apply as student leader, facilitator, coordinator, or speaker |
| `sponsors.html` | Sponsor credits + become-a-sponsor pitch |

## Routine updates — edit ONE file

Everything that changes between cohorts lives in **`data/site-data.js`**:

| What | How |
|---|---|
| An application form goes live | Set `apply.<role>.url` (student / facilitator / coordinator / speaker). Each role flips from "opening soon" to a live link independently |
| Dates confirmed | Set `dates: "December 2026 – January 2027"` |
| New cohort photos | 1) Web-sized copy (≤1600px, ≤300KB) in `assets/img/`, small copy (~520px) in `assets/img/thumbs/` (same filename). 2) Append to that cohort's `photos` array. New cohort = new entry in `cohorts` — no new HTML page needed (`cohort.html?c=N` renders it) |
| Syllabus key points | Append strings to the module's `points` array — they render on the Content page |
| New sponsor | Append `{ name, note, logo? }` to `sponsors` (confirmed sponsors only) |
| New cohort number | Bump `currentCohort` and `currentCohortYears` |

Image resizing (ffmpeg, run from repo root):

```sh
ffmpeg -i original.jpg -vf "scale='min(1600,iw)':-2" -q:v 4 assets/img/cohortN-name.jpg
ffmpeg -i original.jpg -vf "scale='min(520,iw)':-2" -q:v 5 assets/img/thumbs/cohortN-name.jpg
```

## Content rules

- All program claims trace to the official materials supplied by the organisers
  (2025/26 brochure + invitation letter). CGCL sponsor credit comes from the
  Academy's own cohort t-shirt/promo material.
- **No cost claims.** The site deliberately avoids "free" language — participation
  arrangements are described as "shared during the application process". Keep it
  that way unless the organisers confirm wording.
- Cohort photos are labeled with their cohort; downloads are offered for personal
  use by participants.
- No invented stats, testimonials, dates, or sponsors.

## Deploy

GitHub Pages serves `main` (root). A push to `main` redeploys automatically;
verify on the live URL after pushing.
