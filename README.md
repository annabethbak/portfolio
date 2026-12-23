# Sueyong Park — Portfolio

**Live:** https://annabethbak.github.io/portfolio/
**Source:** this repository (`main` branch, GitHub Pages)
**Owner:** Sueyong Park (박수용)

A small bilingual portfolio for Tech PM applications: English by default, Korean with one click.
Plain static HTML, CSS and JS. No framework, no webfont request, no analytics script.

---

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page. Every translatable sentence exists as an EN/KO pair. |
| `styles.css` | Editorial layout: off-white paper, charcoal ink, sage `#5b7065` accent. |
| `app.js` | Language toggle only (plus `<title>` / meta description swap). |
| `favicon.svg` | Sage circle with a serif "S". |
| `og.png` | 1200×630 Open Graph card. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are (no Jekyll build). |
| `README.md` | This file. |

## How the EN / KO toggle works

- `<html lang="en" data-lang="en">` is the default. JS is not needed to read English.
- Every translatable piece is a pair of elements with the classes `t-en` and `t-ko`:

  ```html
  <span class="t-en">Selected work</span><span class="t-ko">주요 작업</span>
  ```

  Block elements (`p`, `li`, `a`, `h3`) use the same two classes.
- `styles.css` hides the other language:

  ```css
  html[data-lang="en"] .t-ko,
  html[data-lang="ko"] .t-en { display: none !important; }
  ```

- `app.js` picks the starting language in this order: `?lang=ko` in the URL → `localStorage.sp_lang` → English.
  Clicking `EN` / `KO` updates `data-lang`, `<html lang>`, `<title>`, the meta description,
  `aria-pressed`, and the URL (`?lang=ko`, removed for English).
- Internal links to `ssuu life.` posts carry `?lang=en` or `?lang=ko` so the destination opens in the same language.

## Public sources used

Everything on the page comes from posts that are already public and sites that are live.
All URLs were checked with `curl` on 2026-12-23 (see the verification note below for LinkedIn).

### Case studies

| # | Case study | Source |
| --- | --- | --- |
| 01 | Administrative workflow portal — expense proof generator | https://ssuulife.vercel.app/posts/2026-12-18-work-portal-compiler.html?lang=en |
| 02 | Initial work support portal build log | https://ssuulife.vercel.app/posts/2026-12-15-work-portal-made-with-ai.html?lang=en |
| 03 | Google Project Management study notes — Course 1 (Modules 1–3) | https://ssuulife.vercel.app/posts/2026-12-16-google-pm-foundations-m1-3.html?lang=en |
| 03 | Google Project Management study notes — Courses 4–7 | https://ssuulife.vercel.app/posts/2026-12-21-google-pm-courses-4-7.html?lang=en |
| 04 | AI agent workflow experiment — Pickle AI note | https://ssuulife.vercel.app/posts/2026-12-16-pickle-ai-agent.html?lang=en |
| 04 | AI agent workflow experiment — Discord / OpenClaw build failure log (Tistory, Korean) | https://etoileforet.tistory.com/289 |

### Live projects & products

| Project | URL | Facts taken from |
| --- | --- | --- |
| HOUSE 404 · Korean Club | https://house404-korean-club.vercel.app/en | live site + 2026-12-23 Google Search Console check (sitemap 162 pages, 144 indexed) |
| english800.kr | https://english800.kr/ | live site meta (LC 375 / RC 500 questions, 456 words, 25-day curriculum, 17 guides) |
| Daily English Conversation (매일 영어 회화) | https://autoblog-senior-english.vercel.app/ | live site + project README (30 situations × 3 levels, 5 words a day, 3-day course) |
| ssuu life. | https://ssuulife.vercel.app/?lang=en | live site |
| Small Days in Korea (Amazon KDP) | https://www.amazon.com/dp/B0HWC97QB3 | KDP records, $9.99 |
| Cozy K-Cafe & Bakery (Amazon KDP) | https://www.amazon.com/dp/B0HWKLFKRH | KDP records, $9.99 |
| Little Brave Hearts (Amazon KDP) | https://www.amazon.com/dp/B0HWZ6ZZX6 | KDP records, $9.99 |

### Contact

- Email: etoileforet@gmail.com
- LinkedIn: https://www.linkedin.com/in/etoileforet/
- GitHub: https://github.com/annabethbak
- Blog: https://ssuulife.vercel.app/?lang=en

## What is deliberately left out

This is a public repository, so the page and this file were checked against this list:

- [x] No employer or host organisation name, logo, or abbreviation (the page says only "our office" / "공공기관 행정").
- [x] No content from the unpublished drafts (portal posts 2 and 3).
- [x] No paid e-book material, implementation rules, or design spec.
- [x] No personal fiction title, no application targets, no application documents.
- [x] No internal figures (budget execution rates, budget amounts, beneficiary counts, etc.).
- [x] No performance numbers that were never measured. "Under a minute" appears only as what teammates said, with a line saying no before-and-after time study was run.
- [x] No phone number, birth date, home address, or workplace address. Location is only "remote, or based in Korea".
- [x] No tokens, logins, account IDs, or private repository names.

## Verified / not verified (2026-12-23)

- Every external link returned HTTP 200 except LinkedIn, which answers `999` to automated requests (bot block). It opens normally in a browser but could not be checked with `curl`.
- Amazon links (3 ASINs) returned HTTP 200. Price `$9.99` and "live" status come from KDP records; stock text was not read from the Amazon page.
- Rendering checked in headless Chromium (Playwright) at 1440px and 390px in both EN and KO: no console errors, no horizontal overflow, toggle and reload persistence work.
- The Korean copy is a translation written alongside the English. A native read-through by the owner is still worth doing before sending it to recruiters.

## Rebuilding

Nothing to build. Edit `index.html` / `styles.css`, commit, push to `main`; GitHub Pages publishes the new version in about a minute.
