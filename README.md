# School Clubs Leadership Academy — website

One-page static site for the Schools Clubs Leadership Academy (St. Mary's College
Past Students' Union + COSTAATT, Trinidad & Tobago). No build step — plain
HTML/CSS/JS, hosted on GitHub Pages.

## Routine updates — edit ONE file

Everything that changes between cohorts lives in **`data/site-data.js`**:

| What | How |
|---|---|
| Application form goes live | Set `applicationUrl: "https://..."` — every Apply button switches from "opening soon" to the live form automatically |
| Dates confirmed | Set `dates: "December 2026 – January 2027"` (or session-level detail) |
| New cohort number | Bump `cohort` and `cohortYears` |
| New photos | 1) Put a web-sized copy (≤1600px, ≤300KB) in `assets/img/`, a small copy (~520px) in `assets/img/thumbs/` (same filename). 2) Append an entry to the `gallery` array with `src`, `alt`, `label`, `cohort`. |

Image resizing (ffmpeg, run from repo root):

```sh
ffmpeg -i original.jpg -vf "scale='min(1600,iw)':-2" -q:v 4 assets/img/cohortN-name.jpg
ffmpeg -i original.jpg -vf "scale='min(520,iw)':-2" -q:v 5 assets/img/thumbs/cohortN-name.jpg
```

## Content sources

All program claims trace to the official 2025/26 materials supplied by the
organisers: *Secondary Clubs Leadership Academy Brochure 2025.10.20.pdf* and
*Invitation to 3rd Annual Schools Clubs Leadership Academy.pdf*. CGCL sponsor
credit comes from the Academy's own cohort t-shirt/promo material. Do not add
stats, testimonials, dates, or sponsors that are not in source material.

## Deploy

Pushed to GitHub, served by GitHub Pages (main branch, root). A push to `main`
redeploys automatically; verify on the live URL after pushing.
