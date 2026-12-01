# Rohid Aji Sunan · Data Portfolio

A personal portfolio website that explains my data projects in plain English, so recruiters and non-technical readers can understand each project without opening GitHub.

**Live site:** https://portfolio-website-nu-eight-10.vercel.app

![Home page of the portfolio: profile photo, short introduction, and featured project cards](docs/images/home.png)

## What it does

- **Case studies written for people, not just engineers.** Every project follows the same format: one-sentence summary, the problem, what I did, results with numbers, tech stack, and links.
- **Live GitHub data.** Main languages, last code update, and stars are fetched from the GitHub REST API at build time and cached for an hour, so the site stays fast and never shows stale data for long.
- **Ready to share.** Each page has its own title, description, canonical URL, and preview image, so links look right on LinkedIn, WhatsApp, and Google.
- **Accessible and tested.** Keyboard navigation, dark mode, reduced-motion support, and automated accessibility checks on every push.
- **Privacy-friendly analytics.** Vercel Web Analytics counts page views without cookies, only on the production site.

## Results

Measured on the live site with Chrome Lighthouse (mobile, Incognito, median of 3 runs), unless noted.

| Metric | Before | After |
| --- | --- | --- |
| Time for a non-technical reader to understand one project | __ s (GitHub README) | __ s (case study page) |
| Correct answers to "problem / solution / result" | __ of 3 | __ of 3 |
| Projects with a complete case study | 0 | 6 (5 with live GitHub data) |
| Lighthouse Home (Performance / Accessibility / Best Practices / SEO) | 98 / 100 / 100 / 100 (empty placeholder page) | 99 / 100 / 100 / 100 |
| WCAG 2.1 A/AA violations (axe, 4 pages, light and dark) | not measured | 0 |
| Automated tests run on every push | 0 | 18 unit + 38 end-to-end |
| Pages with a canonical URL and full Open Graph tags | 0 of 8 | 8 of 8 |
| LinkedIn link preview | text taken from the page heading, no image | image, title, and description |
| GitHub data freshness | updated by hand | refreshed hourly, page still works if GitHub is down |

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Data | GitHub REST API with a read-only fine-grained token |
| Testing | Vitest (unit), Playwright + axe-core (end-to-end and accessibility) |
| CI/CD | GitHub Actions (typecheck, lint, content check, tests, build), Vercel auto-deploy |
| Hosting and analytics | Vercel Hobby, Vercel Web Analytics |

## How it works

```text
src/content/*.ts  ──┐
(profile, skills,   │      ┌──────────────┐      ┌──────────────┐
 projects)          ├────▶ │  Next.js app │ ───▶ │    Vercel    │ ───▶ visitors
GitHub REST API  ───┘      │ (build time) │      │ (auto-deploy │
(cached for 1 hour)        └──────────────┘      │  on git push)│
                                                 └──────────────┘
```

All written content lives in TypeScript files in `src/content/`, with no CMS and no database. Pages are prerendered at build time; GitHub data is cached and revalidated hourly.

## Getting started

Requirements: Node.js 26 and Git.

```bash
git clone https://github.com/rohid001/portfolio-website.git
cd portfolio-website
npm ci
cp .env.example .env.local   # optional: add a GitHub token for a higher API limit
npm run dev
```

Open http://localhost:3000. Without a token the site still works, using GitHub's limit of 60 requests per hour.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` / `npm run start` | Build and serve the production version |
| `npm run typecheck` | Check TypeScript types |
| `npm run lint` | Run ESLint |
| `npm run check:content` | Check content length, links, images, and SEO settings |
| `npm run check:github` | Test the GitHub token and show the remaining API quota |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run end-to-end and accessibility tests (Playwright, needs `npm run build` first) |

## Project structure

```text
src/
├─ app/          # pages, metadata, sitemap, robots, Open Graph images
├─ components/   # layout, Home sections, project cards and filters
├─ content/      # profile.ts, skills.ts, projects.ts, site.ts (all text lives here)
├─ lib/          # GitHub API client, caching, SEO and project helpers
└─ types/        # shared TypeScript types
public/          # CV, profile photo, project screenshots
scripts/         # content and GitHub checks
tests/           # unit/ (Vitest) and e2e/ (Playwright)
docs/            # site plan and metrics log
```

## Adding a new project

1. Add an entry to `src/content/projects.ts`. Keep `summary` under 25 words and `problem` under 40, and give 2–3 results with numbers. Set `featured: true` only for the 4 projects on the Home page.
2. If the repository is public, set `githubRepo` to its name; otherwise use `null`.
3. Add a screenshot to `public/images/projects/<slug>.png` (compress it first) and fill in `image` with an alt text of at least 5 words.
4. Run `npm run check:content` and fix any errors.
5. Run `npm run dev` and check the project card, the filter on `/projects`, and the case study page in light and dark mode.
6. Run `npm test`, `npm run build`, and `npm run test:e2e`. The tests read the project list, so they adapt to the new entry.
7. Commit, push, and wait for the GitHub Actions check and the Vercel deploy.
8. Paste the new case study URL into LinkedIn Post Inspector to refresh its preview, and request indexing in Google Search Console.

## Limitations

- Case studies are written by hand; only the GitHub data updates automatically.
- GitHub data can be up to 1 hour old, and is hidden (not broken) if the API is unavailable.
- Vercel Web Analytics on the free plan keeps 1 month of data and does not track custom events such as CV downloads.
- The site is in English only.