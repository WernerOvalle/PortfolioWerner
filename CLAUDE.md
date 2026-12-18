# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All development runs inside Docker — do not run pnpm directly on the host.

```bash
docker compose up                                              # Start dev server (http://localhost:3000)
docker compose down                                           # Stop dev server
docker compose build                                          # Rebuild image (after adding packages)
docker compose run --rm portfolio pnpm build                  # Static export to /out directory
docker compose run --rm portfolio pnpm lint                   # ESLint check
docker compose run --rm portfolio pnpm add <pkg>              # Add a package
docker compose run --rm portfolio pnpm audit --audit-level=high  # Security audit
```

No test suite is configured. There is no `npm test` command.

### Supply Chain Protection

`.npmrc` enforces: `ignore-scripts=true`, `save-exact=true`, `minimum-release-age=10080` (7 days), `block-exotic-subdeps=true`, `trust-policy=no-downgrade`.

`package.json` has `pnpm.onlyBuiltDependencies: ["esbuild"]` — esbuild is the only package allowed to run its postinstall script (needed by Next.js for its native binary).

## Architecture

This is a **Next.js static portfolio site** (`output: 'export'`) — a single page (`src/pages/index.js`) that assembles all sections. It uses **styled-components** for all styling (no Tailwind, no CSS modules).

### Theme System (Dark/Light Mode)

The app has a dual-theme system:

- `src/contexts/ThemeContext.js` — React context providing `isDark` (default `true`) and `toggleTheme`. Persists to `localStorage` under key `portfolioTheme`.
- `src/themes/default.js` — dark theme object
- `src/themes/light.js` — light theme object
- `src/styles/theme.js` — wraps children in styled-components `ThemeProvider` using the active theme from context
- `src/pages/_app.js` — `ThemeContextProvider` wraps `Theme` which wraps the app

**Theme color tokens** (both themes must have all of these):
- `primary1` — main text color
- `background1` / `background2` — page bg / secondary bg (cards, highlights)
- `accent1` — orange accent
- `button` — blue button color
- `cardBg` — card backgrounds (white in light, same as bg1 in dark)
- `cardTitle` — card header color (`#9cc9e3` dark / `#1a6a99` light)
- `titleGradient` — CSS gradient for `SectionTitle` and `CarouselItemTitle` (white gradient dark / dark gradient light)
- `textMuted` / `textSubtle` / `textFaint` — rgba opacity variants of primary1
- `borderSubtle` / `borderMuted` — rgba opacity variants for borders
- `cardSurface` — card background gradient (glassy dark gradient / near-white in light)
- `cardShadow` / `cardShadowHover` — resting and hover elevation for cards
- `cardSheen` — gradient used for the hairline border that lights up on card hover
- `cardFade` — overlay that fades a card image into the card surface
- `chipBg` / `chipBorder` — stack/tag pill background and border
- `accent` / `accentStrong` — the single brand accent (sky blue); use it for highlights, active states and hover borders instead of `accent1`
- `accentGradient` / `accentGradientHover` — buttons and section dividers
- `accentTextGradient` — gradient text (the hero's typed role)
- `accentSoft` / `accentGlow` — tinted backgrounds and glow shadows
- `secondary` — gold, used sparingly (hero orbit decoration)
- `success` — the "Open to remote work" status dot
- `pageGlow` / `gridDot` — the fixed page backdrop drawn in `globals.js` (`body::before`)
- `scrim` — the dimmed overlay behind the open mobile menu

When adding new styled-components that need theme-awareness, always use `${props => props.theme.colors.TOKEN}` — never hardcode colors like `white`, `#fff`, or `rgba(255,255,255,...)`.

### Data / Content

All portfolio content lives in `src/constants/constants.js`: projects, certificates and timeline entries. To add/edit portfolio entries, edit only this file. The technology cards are the `stack` array in `src/components/Technologies/Technologies.js`.

`CAREER_START` / `yearsOfExperience()` (also in `constants.js`) drive every "N+ years": `index.js` computes it in `getStaticProps` (build time) for the meta description and passes it to `Timeline`, which refreshes it on the client.

Two grouped arrays drive the page:

- `projectCategories` — two groups: `Client Work` (keeps the `badge` field, `Work` vs `Freelance`) and `Side Projects` (no badge, except `Prototype` for demos built as proposals).
- `certificateCategories` — four groups: `Education & Research` (degrees + theses), `AI & Automation`, `Cloud & DevOps`, `Web & Architecture`. Filter chips use the shorter `filterLabel` (`Education`, `AI`, `Cloud`, `Web`). The `Certificates` component flattens these into a single filterable grid, so the category name and `color` become the tag shown on each card.

The certificates grid shows `PREVIEW_COUNT` (6) cards and a `Show all (N)` toggle. In the unfiltered `All` view, items marked `featured: true` are sorted first — that flag controls which six a recruiter sees before expanding.

There is no separate Research/Theses section: the two theses are entries inside `Education & Research`.

### Global Styles

- `src/styles/globals.js` — `createGlobalStyle` with normalize + body/html base styles. Font size base is `62.5%` (so `1rem = 10px`, `2rem = 20px`).
- `src/styles/GlobalComponents/index.js` — shared layout primitives: `Section`, `SectionTitle`, `SectionEyebrow`, `SectionText`, `SectionDivider`, `ButtonBack`, `ButtonFront`.
- `src/styles/GlobalComponents/Button.js` — pill call-to-action rendered as a link (`<Button href=...>`), used for "View Resume".
- Boolean styling props on styled-components are transient (`$grid`, `$nopadding`, `$main`, `$divider`, `$title`, `$type`…) so they never reach the DOM.

### Component Pattern

Each component lives in `src/components/ComponentName/` with:
- `ComponentName.js` — React component
- `ComponentNameStyles.js` — styled-components for that component

The `ThemeToggle` component (`src/components/ThemeToggle/ThemeToggle.js`) is the exception — it uses `useThemeContext` directly and renders a pill-shaped animated toggle with framer-motion.

### Static Export Notes

- `next.config.js` sets `output: 'export'` — no SSR, no API routes
- Images must be in `/public/images/` and referenced as `/images/filename.webp`
- Image optimization is disabled (`unoptimized: true`), so images are served as-is: add them as WebP, resized to about twice their displayed size (cards ~960px wide, hero photo 840px). `profile.jpg` is kept only for `og:image`/`twitter:image`
- Build output goes to `/out/`

### Docker / Local Dev

- `Dockerfile` — Node 22 Alpine, pnpm via corepack, dev-only (not used by Netlify)
- `docker-compose.yml` — mounts source as live volume, anonymous volume for `node_modules`, named volume `pnpm-store` for pnpm store persistence across `docker compose run` calls
- `WATCHPACK_POLLING=true` is set in the container for hot reload on Windows
- Netlify reads `netlify.toml` directly and runs `pnpm run build` in its own environment — Docker has no effect on deployment
