import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolveSite, seoTags, sitemapXml, robotsTxt } from './scripts/seo.js';

// When the dev server is reached through a public tunnel the HMR socket has to
// dial the tunnel's port (443/wss) instead of 5173 — see README "Tunnelled dev".
const hmrClientPort = process.env.HMR_CLIENT_PORT ? Number(process.env.HMR_CLIENT_PORT) : undefined;

// '/' for Docker and for a <user>.github.io site; '/<repo>/' for a project page.
const base = process.env.BASE_PATH || '/';

/**
 * Injects the crawler-facing head — canonical, Open Graph, Twitter card and the
 * schema.org graph — and emits robots.txt + sitemap.xml with absolute URLs.
 * Social scrapers do not run JavaScript, so none of this can be done from React.
 */
function seo() {
  const site = resolveSite({ siteUrl: process.env.SITE_URL, base });
  let isSsrBuild = false;

  return {
    name: 'portfolio-seo',
    configResolved(config) {
      isSsrBuild = Boolean(config.build?.ssr);
    },
    transformIndexHtml: {
      order: 'pre',
      handler: () => ({ tags: seoTags(site) }),
    },
    generateBundle() {
      // The SSR pass shares this config but writes to dist-ssr/, which is not served.
      if (isSsrBuild) return;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml(site) });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(site) });
    },
  };
}

export default defineConfig({
  base,
  // Rendering `new Date()` in a component would make the prerendered HTML and
  // the client disagree across a year boundary, which is a hydration mismatch.
  // The weekly Pages rebuild keeps this current.
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  plugins: [react(), seo()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    // Bind mounts from the host do not emit inotify events reliably in Docker.
    watch: { usePolling: true, interval: 300 },
    hmr: hmrClientPort
      ? { clientPort: hmrClientPort, protocol: process.env.HMR_PROTOCOL || 'wss' }
      : true,
    proxy: {
      '/api': {
        target: process.env.API_URL || 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
});
