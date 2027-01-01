# markomarinovic.com

Personal site built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Deployed on Vercel. Package manager is Bun.

## Commands

- `bun install` - install dependencies
- `bun dev` - local server on http://localhost:3000
- `bun run lint` - Oxlint (`.oxlintrc.json`)
- `bunx tsc --noEmit` - type check
- `bun run build` - production build; every page is prerendered

## Layout

- `app/` - routes only: `page.tsx`, `layout.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`, `about/`, `api/strava/`, `texts/`, `work/`
- `components/layout/` - sticky header, footer, keyboard shortcuts
- `components/texts/` - text list row, filterable index, sticky TOC, code block with copy, markdown renderer and interactive widgets
- `components/about/` - animated git commit timeline and interactive Strava training log
- `components/work/` - project rows with optional code-to-output specs
- `lib/site.ts` - site URL, nav links, projects, socials, timeline
- `lib/strava.ts` - Strava OAuth refresh, yearly all-sport activity aggregation and SVG polyline decoder
- `lib/texts.ts` - text types, sorting, date formatting, heading extraction and `getText`
- `texts/index.ts` - the list of texts (data only); `texts/<slug>.md` - one markdown file per entry; a fenced ```handwritten block shows its plain text in a handwriting font
- `public/` - portrait and OG image

## Conventions

- Server Components by default. Add `'use client'` only for state, effects or browser APIs.
- Data lives in `lib/`, rendering lives in `components/` and `app/`. `lib/` never imports from `components/`.
- Group new components by feature folder, not by type. One component per concern.
- Dark-only engineering blueprint theme (`#000000` background, `#121212` margin/hero grid, `#0B0B0C` surfaces, `#2B2B2B` borders, `#FF3B14` accent, square corners). Tokens live in `app/globals.css`.
- New routes are static: export `metadata` or `generateMetadata`, and `generateStaticParams` with `dynamicParams = false` for dynamic segments.
- Internal links use `next/link`, external links are `<a target="_blank" rel="noopener noreferrer">`.
- No code comments and no dead code. Delete what's unused.
- TypeScript only and `strict`. No `any` and no `@ts-` overrides.
- Add a dependency only when the platform or an existing one can't do the job.

## Before a pull request

Run `bun run lint`, `bunx tsc --noEmit` and `bun run build`. For a change you can see, run the built site with `bun run start` and check desktop and mobile views.

## Shipping

Branch off `main` and open a pull request. Vercel builds a preview for each pull request.
