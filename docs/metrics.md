# Metrics log

## Fase 0 baseline (placeholder page)

- Date: 2026-11-18
- URL: https://portfolio-website-nu-eight-10.vercel.app
- Tool: Chrome DevTools Lighthouse, mobile

| Category       | Score |
| -------------- | ----- |
| Performance    | 98    |
| Accessibility  | 100   |
| Best Practices | 100   |
| SEO            | 100   |

## Fase 5 GitHub integration

- Date: 2026-11-21
- Page: /projects/olist-data-pipeline (live site)
- Tool: Chrome DevTools Lighthouse, mobile, Incognito, median of 3 runs

| Metric                              | Before (Fase 4) | After (Fase 5)           |
| ----------------------------------- | --------------- | ------------------------ |
| Public repos with live GitHub data  | 0 of 5          | 5 of 5                   |
| GitHub API quota (requests/hour)    | 60              | 5,000                    |
| GitHub requests per build           | 0               | 10                       |
| Data freshness                      | manual          | revalidate 1h, expire 1d |
| Page still works with a bad token   | n/a             | yes                      |
| Token found in .next or Git         | n/a             | 0                        |
| Lighthouse (P / A / BP / SEO)       | n/a             | 100 / 100 / 100 / 100    |

Home page (same day, same method): 99 / 100 / 100 / 100.

## Fase 6 Contact, CV & SEO

- Date: 2026-11-23
- Site: https://portfolio-website-nu-eight-10.vercel.app

| Metric                                    | Before (Fase 5)                                        | After (Fase 6)                                   |
| ----------------------------------------- | ------------------------------------------------------ | ------------------------------------------------ |
| Pages with a canonical URL                | 0 of 8                                                 | 8 of 8                                           |
| Pages with og:title/description/url/image | 0 of 8                                                 | 8 of 8                                           |
| Open Graph preview images                 | 0                                                      | 7                                                |
| sitemap.xml / robots.txt                  | 404 / 404                                              | 200 (8 URLs) / 200                               |
| Structured data (schema.org)              | none                                                   | Person, 0 errors, 0 warnings                     |
| Clicks from Home to CV                    | no CV                                                  | 1                                                |
| LinkedIn preview (Post Inspector)         | title "Hi, I'm Rohid." from the H1, no image, 3 warnings | image + title + description, canonical detected, 0 warnings |
| Lighthouse SEO (mobile, median of 3)      | 100                                                    | 100                                              |
| Pages indexed by Google                   | pending                                                | 3 of 4 known (sitemap: 8), 1 crawled but not indexed (as of 2026-11-23)         |

## Fase 7 Quality & testing

- Date: 2026-11-28
- CI: GitHub Actions, workflow "CI" on every push to main

| Metric                                   | Before (Fase 6)  | After (Fase 7)                              |
| ---------------------------------------- | ---------------- | ------------------------------------------- |
| Unit tests (Vitest)                      | 0                | 18 in 4 files, all passing                  |
| End-to-end tests (Playwright)            | 0                | 32 (16 x desktop + mobile), 31 pass, 1 skip |
| WCAG 2.1 A/AA violations (axe)           | not measured     | 0 (4 pages x light/dark x 2 viewports)      |
| Automated checks per push                | Vercel build only | 7 steps in CI                              |
| CI run duration                          | n/a              | 1 min 20s                                   |
| Manual accessibility checks              | not done         | 5 of 5 passed                               |
| Lighthouse /projects (P / A / BP / SEO)  | not measured     | 99 / 100 / 100 / 100                        |

## Fase 7b Profile photo & card animation

- Date: 2026-11-29

| Metric                                  | Before (Fase 7)            | After (Fase 7b)                                  |
| --------------------------------------- | -------------------------- | ------------------------------------------------ |
| Profile photo                           | none                       | Hero + link preview image                        |
| Card animation                          | border color on hover only | fade-up on scroll, lift on hover, fade on filter |
| Animation libraries (JS)                | none                       | none (CSS only)                                  |
| End-to-end tests (Playwright)           | 32, 31 pass, 1 skip        | 38, 37 pass, 1 skip                              |
| WCAG 2.1 A/AA violations (axe)          | 0                          | 0                                                |
| Lighthouse Home, mobile (P / LCP)       | 99 / not measured          | 99 / 2.0 s                                       |
| Lighthouse /projects, mobile (P / LCP)  | 99 / not measured          | 99 / 2.0 s                                       |
| Hero background                         | none                       | soft CSS gradient (0 KB), min. contrast 5.25:1   |

## Fase 8 Final results

- Date: 2026-12-13
- Site: https://portfolio-website-nu-eight-10.vercel.app
- Reading test: __ non-technical readers, same device, stopwatch, stop at "done" or 120 s.
  Each reader read one project on GitHub and the other project on the website (order swapped between readers),
  then answered 3 questions: problem / what Rohid did / result.

| Reader               | GitHub README (seconds / correct) | Website case study (seconds / correct) |
| -------------------- | --------------------------------- | -------------------------------------- |
| Reader 1             | __ s / __ of 3                    | __ s / __ of 3                         |
| Reader 2             | __ s / __ of 3                    | __ s / __ of 3                         |
| Reader 3             | __ s / __ of 3                    | __ s / __ of 3                         |
| **Median**           | **__ s / __ of 3**                | **__ s / __ of 3**                     |

| Metric                                         | Before (Fase 0)                   | After (Fase 8)                     |
| ---------------------------------------------- | --------------------------------- | ---------------------------------- |
| Lighthouse Home, mobile (P / A / BP / SEO)     | 98 / 100 / 100 / 100 (placeholder) | 99 / 100 / 100 / 100              |
| Lighthouse /projects, mobile (P / A / BP / SEO) | page did not exist               | 100 / 100 / 100 / 100              |
| Lighthouse case study, mobile (P / A / BP / SEO) | page did not exist              | 100 / 100 / 100 / 100              |
| Pages indexed by Google                        | 0                                 | 5 of 8 (as of 2026-12-13)         |
| Web analytics                                  | none                              | Vercel Web Analytics, production only, no cookies |
| README                                         | create-next-app default           | portfolio README with results table |
| Unused starter files in public/                | 5 SVG                             | 0                                  |

## Fase 9 Content dashboard

- Date: 2026-12-15
- Dashboard: Keystatic at /keystatic (local mode on the laptop, GitHub mode on the live site)

| Metric                                      | Before (Fase 8)                        | After (Fase 9)                          |
| ------------------------------------------- | -------------------------------------- | --------------------------------------- |
| Steps to add or edit a project              | 8 (edit .ts, check, test, build, push) | fill in a form and save                 |
| Code files touched to update content        | at least 1                             | 0                                       |
| Content that can be edited in the dashboard | none                                   | profile, about, experience, skills, projects, photo |
| Invalid content reaching the live site      | possible if CI was ignored             | blocked: content check runs before every build |
| Unit tests (Vitest)                         | 18                                     | 24                                      |
| End-to-end tests (Playwright)               | 38, 37 pass, 1 skip                    | 42, 41 pass, 1 skip                     |
| Lighthouse Home, mobile (P / A / BP / SEO)  | 99 / 100 / 100 / 100                   | 100 / 100 / 100 / 100                       |
| Cost                                        | Rp 0                                   | Rp 0                                    |

## Fase 9b New address

- Date: 2026-12-16
- New URL: https://rohidajisunan.vercel.app (old URL redirects with 308)
- Address length: 48 characters before, 32 after (with https://)