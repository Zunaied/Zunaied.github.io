# Rafee Zunaied Tanna — Portfolio

A rebuild of the "Prismatic Portfolio" single-page site as a self-contained
React + Vite + Tailwind app, with a small Node service for the live Medium feed,
packaged for Docker Compose.

## Stack

| Piece | What it is |
| --- | --- |
| `src/` | React 18 + Vite + Tailwind single-page site |
| `src/data/profile.js` | Identity + SEO facts, shared by the app and the build |
| `scripts/seo.js` | Builds the crawler head, robots.txt and sitemap.xml |
| `scripts/prerender.mjs` | Bakes the rendered app into `dist/index.html` |
| `server/` | Zero-dependency Node HTTP service that proxies the Medium RSS feed |
| `Dockerfile` | Multi-stage build → static site served by nginx |
| `Dockerfile.dev` | Vite dev server with hot module reload |
| `nginx.conf` | Serves the build, proxies `/api/*` to the api service |
| `docker-compose.yml` | api + web + public tunnel, plus an opt-in `dev` profile |

## Quick start (production build + public URL)

```bash
docker compose up -d --build
```

| What | Where |
| --- | --- |
| Site (local) | http://localhost:8081 |
| Site (public) | printed in the tunnel logs — see below |
| Medium feed API | http://localhost:8081/api/medium-posts |
| API health | http://localhost:8081/api/health |

Grab the public URL:

```bash
docker compose logs tunnel | grep -o 'https://.*trycloudflare.com' | head -1
```

The `tunnel` service runs a Cloudflare **quick tunnel** — no Cloudflare account,
domain, or open firewall port is required. The address is ephemeral: it changes
every time the container restarts. For a stable hostname, replace the `command`
with a named tunnel token:

```yaml
tunnel:
  image: cloudflare/cloudflared:latest
  command: tunnel --no-autoupdate run --token ${CF_TUNNEL_TOKEN}
```

## Live development (hot reload)

```bash
docker compose --profile dev up -d --build
```

Adds two services on top of the stack above:

| What | Where |
| --- | --- |
| Vite dev server | http://localhost:5173 |
| Dev server (public) | `docker compose logs tunnel-dev \| grep trycloudflare` |

`src/`, `public/`, `scripts/`, `index.html` and the config files are bind-mounted,
so edits on the host reload in the browser immediately. (`scripts/` is mounted
because `vite.config.js` imports `scripts/seo.js` — without it the dev server
cannot load its own config.) Watch it happen:

```bash
docker compose logs -f dev     # prints "[vite] hmr update /src/..." on every save
```

### Tunnelled dev

Vite's hot-reload socket defaults to port 5173, which does not exist on the
public tunnel (it is HTTPS on 443). To use hot reload *through* `tunnel-dev`:

```bash
HMR_CLIENT_PORT=443 HMR_PROTOCOL=wss docker compose --profile dev up -d
```

Leave those unset for plain `localhost:5173` use.

## Configuration

All optional — sensible defaults are baked in.

| Variable | Default | Used by |
| --- | --- | --- |
| `WEB_PORT` | `8081` | host port for the nginx site |
| `DEV_PORT` | `5173` | host port for the Vite dev server |
| `HMR_CLIENT_PORT` / `HMR_PROTOCOL` | unset / `ws` | hot reload behind a tunnel |
| `SITE_URL` | `https://zunaied.github.io` | absolute origin for canonical/OG/sitemap |
| `MEDIUM_USER` | `zunaiedrafee` | which Medium feed the api reads |
| `CACHE_TTL_MS` | `900000` (15 min) | api feed cache lifetime |

## Content

Everything the page renders lives in **`src/data/content.js`** — about copy,
experience, education, skills, certification, projects. Edit that one file and
the whole site updates; nothing else hardcodes copy.

The identity behind it — name, job title, employer, location, contact details,
social profiles — lives one level down in **`src/data/profile.js`**, which is
plain JavaScript with no Vite-only syntax so the build-time SEO code can import
it under bare Node. `content.js` layers the base-path-aware asset URLs on top.
That split is what keeps the visible page and the structured data from drifting.

Source material is kept in `assets/` (the original photo and both CV PDFs). The
photo is published as `public/profile.jpeg`, and `Rafee-Zunaied-Tanna_CV (1).pdf`
is published as `public/Rafee-Zunaied-Tanna-Resume.pdf` — linked from the Résumé
item in the contact footer. To switch back to the other CV, copy it over that file.

The "Latest stories" section is fetched at runtime from
`https://medium.com/feed/@zunaiedrafee`. That has to happen server-side —
Medium sends no CORS headers — which is what `server/index.js` is for. It caches
for 15 minutes and falls back to the last good response if Medium is unreachable.

## Tests

```bash
cd server && npm test      # 13 unit tests over the RSS parser (node:test, no deps)
```

Parsing lives in `server/feed.js`, separate from the HTTP layer, so it is tested
against fixture XML without opening a socket or calling Medium.

## Deploying free on GitHub Pages

Pages is static hosting — there is no server, so the Medium API cannot run there.
Instead the feed is **baked into the bundle at build time** by
`scripts/fetch-posts.mjs` (writes `src/data/posts.json`), and the workflow
re-runs weekly so the posts stay current. Where an API *is* reachable (the Docker
stack), the page still upgrades to live data at runtime — same code, both targets.

### One-time setup

```bash
git init && git add -A && git commit -m "Portfolio site"
git branch -M main
git remote add origin git@github.com:Zunaied/Zunaied.github.io.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Build and deployment → Source = GitHub
Actions**. That is the only click required; `.github/workflows/deploy.yml`
handles the rest on every push to `main`.

### Base path

Vite needs to know the sub-directory the site is served from. The workflow works
it out automatically:

| Repo name | Published at | `BASE_PATH` |
| --- | --- | --- |
| `rafee-portfolio` | `https://zunaied.github.io/rafee-portfolio/` | `/rafee-portfolio/` |
| `Zunaied.github.io` | `https://zunaied.github.io/` | `/` |

To reproduce a Pages build locally:

```bash
BASE_PATH=/rafee-portfolio/ npm run build
```

All asset URLs (photo, résumé, favicon) are resolved through
`import.meta.env.BASE_URL`, so they follow the base automatically. `public/.nojekyll`
stops Pages running the output through Jekyll.

### What differs between the two deployments

| | GitHub Pages | Docker stack |
| --- | --- | --- |
| Cost | Free | Your host |
| Medium posts | Baked at build, refreshed weekly | Live, cached 15 min |
| Security headers | Not settable on Pages | Full CSP set in `nginx.conf` |
| Custom domain | Settings → Pages → Custom domain | Named Cloudflare tunnel |

## SEO

The site is a client-rendered SPA, which crawlers handle badly, so the build
closes that gap in two places.

**Prerendering.** `npm run build` runs three steps: the normal client build, an
SSR build of `src/entry-server.jsx`, then `scripts/prerender.mjs`, which renders
the app to HTML and injects it into `dist/index.html`. The served page therefore
contains ~5,000 characters of real text — headline, roles, employers, skills,
projects — instead of an empty `<div id="root">`. Google would eventually render
the JavaScript anyway; Bing, DuckDuckGo, LinkedIn and Slack would not.
`src/main.jsx` calls `hydrateRoot` when it finds that markup, so React adopts it
rather than repainting.

**Head and crawler files.** The `portfolio-seo` plugin in `vite.config.js` builds
the title, description, canonical link, Open Graph and Twitter tags, and a
schema.org `@graph` (`Person` + `WebSite` + `ProfilePage`) from
`src/data/profile.js`, and emits `robots.txt` and `sitemap.xml` with absolute
URLs. Social scrapers never run JavaScript, so none of this could come from
React at runtime. It runs in dev too, so what you see locally is what ships.

Everything is derived from `src/data/profile.js` — edit the facts there and the
head, the structured data and the page copy all move together.

### Absolute URLs

Canonical, `og:image` and the sitemap need a real origin, which the bundle
cannot infer. `SITE_URL` supplies it: the Pages workflow derives
`https://<owner>.github.io` automatically (set a `SITE_URL` **repository
variable** to override it for a custom domain), and the Docker build defaults to
the same value so an ephemeral `trycloudflare.com` URL never competes with the
real site for the same content.

### Getting indexed

The technical work is done, but Google still has to be told the site exists:

1. Add the property at [Google Search Console](https://search.google.com/search-console)
   and verify it (the DNS or HTML-file method both work on Pages).
2. Submit `https://zunaied.github.io/sitemap.xml` under **Sitemaps**.
3. Use **URL Inspection → Request indexing** once for the homepage.
4. Check the structured data with the
   [Rich Results Test](https://search.google.com/test/rich-results).

Ranking for a personal name also depends on off-page signals: link the site from
the GitHub, LinkedIn and Medium profiles listed in `sameAs`, so the three
reinforce each other.

## Running without Docker

```bash
npm install
npm run dev                  # site on :5173
(cd server && npm start)     # api on :3001, proxied by the dev server
```

## Housekeeping

```bash
docker compose ps                       # status of every service
docker compose logs -f web api          # follow site + api logs
docker compose down                     # stop everything
docker compose --profile dev down       # stop everything incl. dev services
```
