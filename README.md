# Portfolio

Personal developer portfolio of Sahib Rzazade: a single-page site styled like a terminal, with projects, experience, skills and contact details.

## Features

- Terminal-inspired design with dark (default) and light themes
- Hero typewriter, scroll reveals and a project card stagger (GSAP)
- "Reduce motion" toggle that follows the OS setting and remembers the visitor's choice
- Accessible: skip link, visible focus rings, keyboard-friendly navigation
- Responsive from 320px to 1920px

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static export) with React 19 and TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [GSAP](https://gsap.com) with `@gsap/react` (ScrollTrigger, TextPlugin)
- [Simple Icons](https://simpleicons.org) for tech logos
- Vitest, Playwright, axe-core and Lighthouse for testing

## How it's built

- **Content as typed data.** Everything on the page comes from typed files in `src/content/` (profile, projects, experience, skills, and a shared tech registry). Unit tests validate the data: unique slugs, valid URLs and dates, and only known tech ids.
- **No theme flash.** The site is fully static, so a tiny inline script in `<head>` applies the stored theme and motion preference before first paint.
- **Motion with a fallback.** Animations are built with `useGSAP` and rebuild when the motion mode changes. Reduced mode uses short opacity fades only, with no movement. Without JavaScript, all content stays visible.
- **Accessibility tested.** axe-core scans the page in both themes. Other tests check that every tab stop has a visible focus ring and that no layout scrolls horizontally from 320 to 1920px.
- **End-to-end tested.** Playwright runs on desktop and mobile Chromium. It covers navigation and anchors, the theme and motion toggles, animation behaviour (including reduced motion and no-JS), and the skip link.

## Project structure

```
src/
  app/          layout (fonts, metadata, pre-paint script), page, global CSS
  components/   header, footer, page sections and UI pieces
  content/      all site content
  lib/          GSAP setup, motion tokens, preferences script, helpers
e2e/            Playwright specs
tests/unit/     Vitest specs
scripts/        Lighthouse audit
```
