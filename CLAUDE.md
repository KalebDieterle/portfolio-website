# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Development server at http://localhost:3000
npm run build      # Production build
npm run start      # Production server
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

There are no tests in this project.

## This repo is public

Never commit client names, internal employer details, screenshots or code from private repos, or planning notes. Do not invent facts, numbers or quotes.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. Fonts load through `next/font/google`.

## Architecture

- All facts and project copy live in [app/data/content.ts](app/data/content.ts), typed and free of styling. To change what the site says, edit only this file. Unknown facts are left out as missing optional fields, never guessed.
- [app/projects/[slug]/page.tsx](app/projects/[slug]/page.tsx) renders one static page per project, with its own metadata and social preview image.
- [app/page.tsx](app/page.tsx) is the home page: a launcher panel modelled on Glance ([app/components/Launcher.tsx](app/components/Launcher.tsx)), then a timeline of jobs and degrees and a project-by-tool grid. The chart geometry is derived from content.ts in [app/components/chart-data.ts](app/components/chart-data.ts). A date without a month is drawn hatched, with a legend entry.
- Data flow drawings come from each project's `flow` in content.ts and are drawn by [app/components/FlowDiagram.tsx](app/components/FlowDiagram.tsx). They must match how the project really works; private projects use general names only. A flow's `example` is one item with invented values, labelled as sample data; it plays once when scrolled into view and never loops.
- The open launcher item and the chosen tool live in the URL hash ([app/components/useHash.ts](app/components/useHash.ts)), so Back and direct links work.

## Styling

- Tailwind utility classes. No CSS modules; shared tokens and keyframes go in [app/globals.css](app/globals.css).
- Motion is quick (about 240 ms) and is turned off for `prefers-reduced-motion`.
- No gradient text, glows, typewriter effects, logo marquees or stat tiles with padded numbers. Copy is short, plain and specific.
- Copy: plain labels as headings, no lines that explain the interface, no first-person or summing-up lines Kaleb has not said.
