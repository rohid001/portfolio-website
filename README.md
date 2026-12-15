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
- **Content dashboard.** Projects, About me, experience, skills, and the profile photo are edited in a Keystatic dashboard at `/keystatic`. Saving creates a commit, and the site redeploys on its own.

## Results

Measured on the live site with Chrome Lighthouse (mobile, Incognito, median of 3 runs), unless noted.

| Metric | Before | After |
| --- | --- | --- |
| Time for a non-technical reader to understand one project | Pending s (GitHub README) | Pending s (case study page) |
| Correct answers to "problem / solution / result" | Pending of 3 | Pending of 3 |
| Projects with a complete case study | 0 | 6 (5 with live GitHub data) |
| Lighthouse Home (Performance / Accessibility / Best Practices / SEO) | 98 / 100 / 100 / 100 (empty placeholder page) | 99 / 100 / 100 / 100 |
| WCAG 2.1 A/AA violations (axe, 4 pages, light and dark) | not measured | 0 |
| Automated tests run on every push | 0 | 18 unit + 38 end-to-end |
| Pages with a canonical URL and full Open Graph tags | 0 of 8 | 8 of 8 |
| LinkedIn link preview | text taken from the page heading, no image | image, title, and description |
| GitHub data freshness | updated by hand | refreshed hourly, page still works if GitHub is down |
| Steps to add or edit a project | edit TypeScript, test, build, push (8 steps) | fill in a form in the dashboard and save |
| Code files touched to update content | at least 1 | 0 |

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Content | JSON files in `content/`, edited with Keystatic (Git-based CMS, GitHub mode on the live site) |
| Data | GitHub REST API with a read-only fine-grained token |
| Testing | Vitest (unit), Playwright + axe-core (end-to-end and accessibility) |
| CI/CD | GitHub Actions (typecheck, lint, content check, tests, build), Vercel auto-deploy |
| Hosting and analytics | Vercel Hobby, Vercel Web Analytics |

## How it works

```text
/keystatic dashboard ──(commit)──▶ GitHub repo
                                   content/*.json ──┐
                                                    │     ┌──────────────┐     ┌──────────────┐
                                                    ├───▶ │  Next.js app │ ──▶ │    Vercel    │ ──▶ visitors
GitHub REST API ────────────────────────────────────┘     │ (build time) │     │ (auto-deploy │
(cached for 1 hour)                                       └──────────────┘     │  on git push)│
                                                                               └──────────────┘
```

All written content lives in JSON files in `content/` (one file per project in `content/projects/`), with no database. The Keystatic dashboard edits those files and commits them to GitHub. Every build first runs the content check, so invalid content never goes live. Pages are prerendered at build time; GitHub data is cached and revalidated hourly.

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

The content dashboard runs at http://localhost:3000/keystatic. Locally it saves straight to the files in `content/`, so review the changes and commit them yourself. On the live site it signs in with GitHub and commits for you (see `.env.example` for the variables).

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
content/         # profile.json, skills.json, projects/<slug>.json (edited in the dashboard)
src/
├─ app/          # pages, Keystatic dashboard and API, metadata, sitemap, robots, Open Graph images
├─ components/   # layout, Home sections, project cards and filters
├─ content/      # loaders that read content/*.json, plus site.ts (SEO settings)
├─ lib/          # GitHub API client, caching, SEO and project helpers
└─ types/        # shared TypeScript types
public/          # CV, profile photo, project screenshots
scripts/         # content and GitHub checks
tests/           # unit/ (Vitest) and e2e/ (Playwright)
docs/            # site plan and metrics log
```

## Adding a new project

1. Open `/keystatic` on the live site and sign in with GitHub (or run `npm run dev` and open http://localhost:3000/keystatic).
2. Go to **Projects → Create**. Fill in the title (the slug is generated from it), an order number, the category, and the case study fields. Keep the summary under 25 words and the problem under 40, and give 2–3 results with numbers. Tick **Show on the Home page** only for the 4 featured projects.
3. Type the repository name in **GitHub repository name**, or leave it empty for a private project.
4. Upload a screenshot (compress it first) and write an alt text of at least 5 words.
5. Click **Save**. On the live site this commits to `main`; wait for the GitHub Actions check and the Vercel deploy. If the content check finds a problem, the build stops and the previous version stays online: fix the field in the dashboard and save again.
6. Locally, check the page with `npm run dev`, then commit `content/` and `public/images/` yourself. Run `git pull` first if you also edited on the live site.
7. Paste the new case study URL into LinkedIn Post Inspector to refresh its preview, and request indexing in Google Search Console.

## Limitations

- Case studies are still written by hand (now in the dashboard); only the GitHub data updates automatically.
- The dashboard commits straight to `main`. The content check stops invalid content, but a valid typo still goes live until it is fixed.
- The CV is replaced through Git, not the dashboard, so its download link never changes.
- GitHub data can be up to 1 hour old, and is hidden (not broken) if the API is unavailable.
- Vercel Web Analytics on the free plan keeps 1 month of data and does not track custom events such as CV downloads.
- The site is in English only.