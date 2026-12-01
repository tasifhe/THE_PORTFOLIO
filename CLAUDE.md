# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this is

Tasif Hossain Emon's portfolio site ("THE Portfolio" — Lead Game Designer, Level Designer & Co-founder of GRANDFLEET), built on **Next.js App Router** (`src/`) with TypeScript and a single consolidated minimal stylesheet.

## Commands

```bash
npm run dev      # next dev — local dev server
npm run build    # next build
npm run start    # next start — serve a production build
npm run lint     # eslint (flat config: eslint.config.mjs)
```

There is no test suite / test runner configured in this repo. Always run `npm run lint`, `npx tsc --noEmit`, and `npm run build` after changes.

## Architecture

### App Router structure (`src/app`)

- `layout.tsx` — root layout. Sets metadata, viewport (`#0E0E0D`), Person JSON-LD, loads `Geist` via `next/font/google`, imports `../styles/portfolio.css`, and wraps children with `Nav` and `Footer`.
- `page.tsx` — homepage; composes section components in order: `Hero` → `About` → `FeaturedTitles` → `DesignCraft` → `WorkGrid` → `Experience` → `Contact`.
- `work/[slug]/page.tsx` — per-project detail page. Uses `dynamicParams = false`, `generateStaticParams`, `generateMetadata`, awaits `params: Promise<{ slug: string }>` (Next.js 16 convention), and renders `ProjectDetail`.
- `api/contact/route.ts` — `POST /api/contact` endpoint with honeypot validation and email delivery via the Resend API (`RESEND_API_KEY` env var).
- `opengraph-image.tsx`, `robots.ts`, `sitemap.ts` — Next.js metadata routes.

### Components (`src/components`)

- Section components: `Nav`, `Hero`, `About`, `FeaturedTitles`, `DesignCraft`, `WorkGrid`, `Experience`, `Contact`, `Footer`.
- Shared/interactive helpers:
  - `GenerativeBackground` — DPR-aware interactive hero canvas (`"use client"`), paused off-screen or when tab is hidden, static for `prefers-reduced-motion`.
  - `ScrollReveal` — lightweight `IntersectionObserver` reveal wrapper (`"use client"`).
  - `ProjectMedia` — `<Image>` + hover/focus-triggered `preload="none"` MP4 demo video playback (`"use client"`).
  - `ProceduralCover` — deterministic SVG grid cover for projects without screenshots.
  - `LightboxGallery` — native `<dialog>` screenshot zoom viewer (`"use client"`).
  - `ProjectDetail` — case-study view with YouTube embeds, MP4 demos, `LightboxGallery`, `ProceduralCover` fallback, and prev/next navigation synced with `orderedProjects`.
  - `Icons` — inline SVGs (no Bootstrap or Bootstrap Icons dependency).

Imports are relative (`../components/...`, `../data/...`); match existing style unless asked to change it.

### Data (`src/data`)

- `site.ts` — canonical URL (`SITE_URL`), site metadata strings, centralized `CONTACT_EMAIL`, `PHONE_DISPLAY`, `PHONE_HREF`, `LOCATION`, `SOCIALS`, and `yearsOfExperience()`.
- `projects.ts` — `Project` type, `projects` array, and `orderedProjects` (canonical display order shared by `WorkGrid` and `ProjectDetail`).
- `craft.ts` — `CraftPillar` definitions and `toolbox` list backing `DesignCraft`.
- `experience.ts` — `Experience` type and `experienceList` backing `Experience`.

### Styling & Assets

- `src/styles/portfolio.css` — single consolidated minimal dark editorial stylesheet (`#0E0E0D` background, `#ECEAE4` text, `#D6B25E` accent gold).
- `public/assets/` — contains only active project images/MP4 demos (`img/`) and downloadable resume (`CV/CV.pdf`).
