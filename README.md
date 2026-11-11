# Portfolio

Personal developer portfolio of Sahib Rzazade: a single-page site styled like a terminal, with projects, experience, skills and contact details.

All content lives in typed files under `src/content/`, so updating the site means editing data, not components. The site is a fully static export (no server).

## Features

- Terminal-inspired design with dark (default) and light themes
- Hero typewriter, scroll reveals and a project card stagger (GSAP)
- "Reduce motion" toggle that follows the OS setting and remembers the visitor's choice
- Theme and motion preferences applied before first paint, so there is no flash
- Accessible: skip link, visible focus rings, axe-checked in both themes
- Responsive from 320px to 1920px

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, `output: 'export'`) with React 19 and TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [GSAP](https://gsap.com) with `@gsap/react` (ScrollTrigger, TextPlugin)
- [Simple Icons](https://simpleicons.org) for tech logos
- Vitest (unit), Playwright and axe-core (end-to-end), Lighthouse (performance)

## Getting started

Requires Node.js 24.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command              | What it does                                                       |
| -------------------- | ------------------------------------------------------------------ |
| `npm run dev`        | Start the dev server                                               |
| `npm run build`      | Build the static site into `out/`                                  |
| `npm start`          | Serve `out/` locally                                               |
| `npm run check`      | Lint, format check, typecheck, unit tests and build                |
| `npm test`           | Unit tests (Vitest)                                                |
| `npm run test:e2e`   | Build, then run the Playwright tests (desktop and mobile Chromium) |
| `npm run lighthouse` | Build, then run a Lighthouse mobile audit into `lighthouse/`       |
| `npm run format`     | Format all files with Prettier                                     |

Install the Playwright browser once before the first e2e run: `npx playwright install chromium`.

## Project structure

```
src/
  app/          layout (fonts, metadata, pre-paint script), page, global CSS
  components/   header, footer, page sections and UI pieces
  content/      all site content (see below)
  lib/          GSAP setup, motion tokens, preferences script, helpers
e2e/            Playwright specs
tests/unit/     Vitest specs
scripts/        Lighthouse audit
```

## Editing content

Everything shown on the page comes from `src/content/`. TypeScript checks the shape of each entry, and `tests/unit/content.test.ts` validates the data (for example, that every project has at least one link).

| File            | Contents                                                                              |
| --------------- | ------------------------------------------------------------------------------------- |
| `profile.ts`    | Name, title, tagline, bio, email, location, GitHub/LinkedIn links, CV path            |
| `projects.ts`   | Project cards: title, description, tech stack, demo/repo links, optional screenshot   |
| `experience.ts` | Work history, newest first. Dates are `YYYY-MM`; omit `end` for the current role      |
| `skills.ts`     | Skill groups, each a list of tech ids                                                 |
| `tech.ts`       | Tech registry shared by projects and skills: label plus an optional Simple Icons logo |
| `site.ts`       | Site URL and metadata, section titles and terminal commands, nav, and UI labels       |

Common tasks:

- **Add a technology:** add an entry to `tech` in `tech.ts`. Import its logo from `simple-icons` if one exists; without `icon` it renders as a text chip. Then reference its id from `projects.ts` or `skills.ts`.
- **Add a project screenshot:** put a 16:10 WebP (e.g. 1280×800) in `public/images/projects/<slug>.webp` and set `image: '/images/projects/<slug>.webp'` on the project. Without an image the card shows a terminal placeholder.
- **Add a CV:** put the PDF at `public/cv/cv.pdf` and set `cvPath: '/cv/cv.pdf'` in `profile.ts`. While it is `null`, the "Download CV" button is hidden.

## Pre-launch checklist

Placeholder content is marked with `PLACEHOLDER` comments. List what is left with:

```bash
grep -rn "PLACEHOLDER" src
```

Replace each one, then delete its comment:

- [ ] `profile.ts`: title, tagline, bio, email, location, LinkedIn URL, CV
- [ ] `projects.ts`: final description for every project
- [ ] `experience.ts`: real work history
- [ ] `skills.ts`: review groups and items
- [ ] `site.ts`: page title, description, contact call to action
- [ ] `site.ts`: `url`, set to the final `*.vercel.app` URL after the first deploy (used for Open Graph URLs)

When `grep` prints nothing, the content is ready.

## Testing

- `npm test`: unit tests for content, date formatting, theme tokens and colour contrast, GSAP setup, motion tokens and the preferences script
- `npm run test:e2e`: navigation and anchors, sections, theme and motion toggles, animation behaviour (including reduced motion and no-JS), axe accessibility in both themes, focus rings, and no horizontal scroll at 320 to 1920px

## Performance

`npm run lighthouse` audits the built site with mobile emulation and fails if any category scores below 95. The report is written to `lighthouse/report.html` (git-ignored).

Local Performance scores depend on the machine, because Lighthouse simulates a slow phone by scaling this machine's CPU time; repeated runs can differ by 10 points. Treat [PageSpeed Insights](https://pagespeed.web.dev/) on the deployed URL as the reference.

## Deployment (Vercel)

The site is a static export, so Vercel needs no extra configuration.

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The Next.js preset is detected automatically; keep the default build settings.
3. Deploy. Vercel uses Node.js 24 from `engines` in `package.json`.
4. Copy the production URL (`https://<project>.vercel.app`), set it as `url` in `src/content/site.ts`, and push. Every push to `main` redeploys.
5. Run PageSpeed Insights on the live URL.

Any other static host works too: run `npm run build` and upload `out/`.
