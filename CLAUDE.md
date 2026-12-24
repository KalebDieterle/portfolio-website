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
- [app/design/](app/design/) holds homepage drafts. Each draft is self-contained in its folder. Once one is chosen it moves to `app/page.tsx` and this folder is deleted.

## Styling

- Tailwind utility classes. No CSS modules; shared tokens and keyframes go in [app/globals.css](app/globals.css).
- Motion is quick (about 240 ms) and is turned off for `prefers-reduced-motion`.
- No gradient text, glows, typewriter effects, logo marquees or stat tiles with padded numbers. Copy is short, plain and specific.
- Projects without a screenshot show a clearly marked empty frame.
