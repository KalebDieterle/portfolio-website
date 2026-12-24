# Portfolio website

The source for Kaleb Dieterle's personal site. Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output |

## Change the content

All facts about jobs, projects, education and contact live in [`app/data/content.ts`](app/data/content.ts): profile, jobs, education, projects and contact links. Pages read from it, so adding a project there adds its page, its social preview image and its sitemap entry.

Screenshots go in `public/images/<project>/` and are listed in the project's `screenshots`. A project without one shows a marked empty frame, using its `missingScreenshot` text.

This repo is public. Keep client names, internal details and anything from private repos out of it.

## Layout

```
app/
  data/content.ts      everything the site says
  page.tsx             home page
  projects/[slug]/     one page per project
  design/              homepage drafts, removed once one is chosen
  og/card.tsx          social preview image template
  site.ts              the site's address
```
