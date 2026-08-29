# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal portfolio: React 18 + Vite + Tailwind in `src/`, plus a
zero-dependency Node HTTP service in `server/` that proxies a Medium RSS feed.
It ships to **two targets from one codebase** — GitHub Pages (static, no server)
and a Docker Compose stack (nginx + the API + a Cloudflare quick tunnel).

## Commands

```bash
npm install
npm run dev                     # Vite on :5173, proxies /api → localhost:3001
(cd server && npm start)        # API on :3001
npm run build                   # prebuild (fetch posts) → client build → SSR build → prerender
SITE_URL=https://zunaied.github.io npm run build   # absolute URLs as the Pages deploy builds them

cd server && npm test                       # all 13 parser tests (node:test, no deps)
cd server && node --test --test-name-pattern 'excerpt'   # a single test by name

docker compose up -d --build                # prod stack: site on :8081
docker compose --profile dev up -d --build  # adds the Vite dev server + its own tunnel
docker compose logs tunnel | grep -o 'https://.*trycloudflare.com' | head -1
```

Tests exist only for `server/feed.js`. There is no linter, formatter, or
frontend test runner configured — don't invent commands for them.

The repo publishes to `Zunaied.github.io` — a **user** Pages site served from
`/`, not the `/rafee-portfolio/` project path some older README examples imply.

## Architecture

**Dual-target Medium feed.** The "Latest stories" section has to work with and
without a backend, so the feed exists twice:

- `server/feed.js` — pure RSS→JSON parsing, no I/O. This is the only tested file.
- `server/index.js` — HTTP wrapper: 15-min in-memory cache, single-flight
  de-dup of concurrent cold-cache fetches, serves a stale cache on upstream
  failure. Endpoints: `/api/medium-posts`, `/api/health`.
- `scripts/fetch-posts.mjs` — imports the *same* `parseFeed` at build time and
  bakes results into `src/data/posts.json` (committed). It never fails the
  build; on error it keeps the existing file.
- `src/components/Writing.jsx` — renders the baked JSON immediately, then tries
  `${BASE_URL}api/medium-posts` and upgrades if it answers. On Pages that fetch
  just fails silently and the snapshot stands.

Any change to feed shape must move through all four, and `feed.js` must stay
import-safe from a plain Node script (no server side effects at module scope).

**Base path and site URL.** Two separate knobs, both build-time:

- `BASE_PATH` → Vite's `base`, the *path* the site is served from. Every runtime
  asset URL goes through `import.meta.env.BASE_URL` (`content.js`, `Writing.jsx`)
  and every `index.html` URL through `%BASE_URL%`. Never hardcode a leading `/`.
- `SITE_URL` → the absolute *origin*, which a bundle cannot infer but canonical,
  `og:image`, robots.txt and sitemap.xml all need. Defaults to the Pages origin
  in `profile.js`; the workflow derives it, and the Docker build pins it so an
  ephemeral tunnel URL never canonicalises to itself.

**SEO pipeline.** Two mechanisms, both build-time, because crawlers other than
Googlebot do not execute JavaScript:

- `scripts/seo.js` builds the head (title, description, canonical, Open Graph,
  Twitter, schema.org `Person`/`WebSite`/`ProfilePage` graph) plus robots.txt and
  sitemap.xml. The `portfolio-seo` plugin in `vite.config.js` injects the tags via
  `transformIndexHtml` and emits the two files in `generateBundle` (skipped on the
  SSR pass). `index.html` deliberately has no `<title>`/description of its own.
- `scripts/prerender.mjs` renders `src/entry-server.jsx` into
  `<div id="root">` in `dist/index.html`; `main.jsx` picks `hydrateRoot` over
  `createRoot` when it finds that markup.

**Prerendering constrains what components may do.** Anything evaluated during
render must produce the same output at build time and in the browser, or
hydration mismatches. Browser APIs stay in effects and handlers (`window.scrollY`
in `App`/`Nav` already does), and `new Date()` must not be called in render —
the footer year uses the `__BUILD_YEAR__` define instead. `useReveal` starting at
`visible: false` on both sides is what makes it hydration-safe.

**Identity is split across two data files.** `src/data/profile.js` holds plain
facts and must stay free of `import.meta.env` so `scripts/seo.js` can import it
under bare Node; `src/data/content.js` imports it and adds base-path-aware asset
URLs. Change a name, title or social link in `profile.js` and the page copy and
the structured data move together.

**Content is data.** All copy — profile, about, experience, education, skills,
certification, projects, nav links — lives in `src/data/content.js` as named
exports. Components import a constant and render it; no component hardcodes
copy. Content edits belong there, not in JSX.

**Sections.** `App.jsx` composes one component per section from
`src/components/`, each an `<section id=… aria-labelledby=…>` that the nav links
to by hash. `Nav` is driven by a `scrollDir` prop lifted into `App`, and is
`inert` while hidden.

## Conventions

- **Styling is deliberately hybrid**: Tailwind utilities for layout/spacing,
  inline `style={{…}}` for the design tokens (`#0A0A0B` ink, `#1E1E22` surface,
  `#E4E4E7` text, `#B4FBFF` accent, `clamp()` type scales, `rgba(180,251,255,…)`
  hairline borders). Match the neighbouring component rather than converting one
  approach to the other. The nginx CSP allows `style-src 'unsafe-inline'`
  specifically because of this.
- Scroll-in animation is always `useReveal()` (`src/hooks/useReveal.js`) — a
  one-shot IntersectionObserver — paired with
  `opacity-0 translate-y-16 → opacity-100 translate-y-0`, staggered via
  `transitionDelay: ${i * 100}ms` in lists.
- Accessibility is load-bearing here: skip link, `aria-labelledby` per section,
  `aria-hidden` on decorative lucide icons, `.sr-only` status text, and a
  `prefers-reduced-motion` block in `index.css`. Keep it when editing.
- The API is intentionally dependency-free (`node:http`). Don't add Express or
  an RSS library to `server/`.
- `vite.config.js` imports from `scripts/`, so the compose `dev` service must keep
  bind-mounting `./scripts` — otherwise the dev container cannot load its config.

## Deployment notes

`.github/workflows/deploy.yml` runs the feed-parser tests, resolves `BASE_PATH`
and `SITE_URL`, builds and publishes to Pages on push to `main` and weekly on
cron (the cron refreshes the baked Medium posts and the footer year). A
`SITE_URL` repository variable overrides the derived origin for a custom domain.
Security headers live in `nginx.conf` and apply to the Docker deployment only —
Pages cannot set them.

Search Console verification and sitemap submission are manual, one-time steps
the repo cannot do for itself; see the README's "Getting indexed".
