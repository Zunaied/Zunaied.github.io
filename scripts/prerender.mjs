/**
 * Bakes the rendered app into dist/index.html.
 *
 * GitHub Pages serves static files, so without this the crawler's first sight of
 * the page is `<div id="root"></div>`. Google would eventually render the JS and
 * index it anyway, but every other crawler — Bing, DuckDuckGo, LinkedIn, Slack —
 * reads the HTML as served. Prerendering puts the real content in front of all
 * of them, and `main.jsx` hydrates that markup rather than repainting it.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML = path.join(root, 'dist', 'index.html');
const MARKER = '<div id="root"></div>';

const { render } = await import(path.join(root, 'dist-ssr', 'entry-server.js'));
const html = await fs.readFile(HTML, 'utf8');

if (!html.includes(MARKER)) {
  throw new Error(`prerender: could not find ${MARKER} in dist/index.html`);
}

const app = render();
// Function form: the rendered markup may contain "$&" and friends, which the
// string form of replace() would treat as substitution patterns.
await fs.writeFile(HTML, html.replace(MARKER, () => `<div id="root">${app}</div>`));

console.log(`[prerender] baked ${app.length.toLocaleString()} chars into dist/index.html`);
