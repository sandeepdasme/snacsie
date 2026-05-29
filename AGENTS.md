# AGENTS.md

This document provides an overview of the project architecture for developers and AI agents working on this codebase.

## Project overview

SaaS marketing landing page for **Versa** — a fictional deployment platform. Built with TanStack Start (SSR React) and Tailwind CSS v4, deployed on Netlify.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Fonts | Syne + DM Sans (Google Fonts, loaded via `head()` links in `__root.tsx`) |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory structure

```
src/
  routes/
    __root.tsx       # Root layout: HTML shell, <head> meta + font links, styles import
    index.tsx        # Main landing page — all sections in one file
    faq.tsx          # FAQ accordion page
  styles.css         # Tailwind v4 import + custom keyframes + utility classes
  router.tsx         # TanStack Router setup
public/
  favicon.ico
netlify.toml         # Netlify build and dev config
vite.config.ts       # Vite + TanStack Start + Tailwind + Netlify plugin setup
```

## Routing

TanStack Router file-based routing. Every file under `src/routes/` becomes a route. `__root.tsx` wraps all routes with the HTML document shell.

## Styling conventions

- **Tailwind v4 utilities** for layout (`flex`, `grid`), spacing, responsive breakpoints, and the `hidden md:flex` pattern
- **Inline `style` props** for design-token colors, gradients, `clip-path`, `backdrop-filter`, and `fontFamily` — used wherever Tailwind arbitrary values would be unwieldy
- **Design tokens** are JS constants at the top of `index.tsx`: `BG`, `BG_CARD`, `GRAD`, `MUTED`, `BORDER`, etc.
- **`SYNE` / `DMANS`** are `React.CSSProperties` objects spread into inline styles to set `fontFamily`
- **Custom animations** (`.animate-float`, `.animate-pulse-slow`) are defined as `@keyframes` + classes in `styles.css`

## Component structure (`index.tsx`)

All landing page sections live in a single file as local function components. Shared presentational primitives are defined at the bottom:

| Component | Purpose |
|-----------|---------|
| `Navbar` | Sticky glassmorphism nav with mobile drawer |
| `Hero` | Full-viewport hero with dot-grid bg and floating dashboard |
| `MockDashboard` | Pure CSS/div analytics mockup with float animation |
| `Features` | 6-card feature grid with hover lift effect |
| `Testimonials` | 3 testimonial cards with gradient-border technique |
| `CTA` | Diagonal clip-path gradient banner |
| `Footer` | 4-column footer with newsletter signup form |
| `GradButton`, `GhostButton`, `WhiteButton`, `OutlineWhiteButton` | Reusable CTA buttons |
| `SectionLabel`, `SectionHeading`, `SectionSub` | Section typography helpers |
| `FooterCol`, `SocialIcon`, `NavLink` | Footer/nav primitives |

## Non-obvious decisions

- **Gradient border on testimonial cards**: outer div with `background: linear-gradient(...)` + 1px `padding` + inner div with card background color. Cleanest CSS-only gradient border technique.
- **CTA diagonal cut**: `clip-path: polygon(0 7%, 100% 0%, 100% 93%, 0% 100%)` as inline style — Tailwind v4 has no built-in `clip-path` utility.
- **Hero dot grid**: `backgroundImage: radial-gradient(circle, ...)` + `backgroundSize: 30px 30px` on the section element.
- **Float animation**: CSS keyframes in `styles.css`, applied via `className="animate-float"` on the dashboard card — avoids JS-driven layout shifts.
- **Hover interactions**: `useState(hov)` + inline style transitions on feature cards; `onMouseEnter`/`onMouseLeave` style mutations on links and buttons.
- **Font loading**: Google Fonts added via `links: [...]` array in the `head()` function of `__root.tsx`, rendered by TanStack Router's `<HeadContent />` component.

## Development commands

```bash
npm run dev      # Dev server at http://localhost:3000
npm run build    # Production build
netlify dev      # Netlify-emulated dev at http://localhost:8888
```
