/**
 * Bakes the Medium feed into the bundle at build time.
 *
 * GitHub Pages is static hosting — there is no server to proxy the RSS feed and
 * Medium sends no CORS headers, so the browser cannot fetch it directly. Doing
 * it here means Pages ships real posts; the scheduled workflow keeps them fresh.
 * The Docker deployment still upgrades to the live API at runtime.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFeed } from '../server/feed.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(root, '..', 'src', 'data', 'posts.json');
const USER = process.env.MEDIUM_USER || 'zunaiedrafee';
const MAX = Number(process.env.MAX_POSTS || 6);

async function main() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`https://medium.com/feed/@${USER}`, {
      signal: controller.signal,
      headers: { 'User-Agent': 'rafee-portfolio/1.0 (+https://github.com/Zunaied)' },
    });
    if (!res.ok) throw new Error(`Medium responded ${res.status}`);
    const posts = parseFeed(await res.text(), MAX);
    if (!posts.length) throw new Error('feed parsed to zero posts');
    await fs.writeFile(OUT, JSON.stringify(posts, null, 2) + '\n');
    console.log(`[posts] baked ${posts.length} post(s) into src/data/posts.json`);
  } finally {
    clearTimeout(timer);
  }
}

main().catch(async (err) => {
  // Never fail the build: keep whatever was baked last time, or start empty.
  console.warn(`[posts] could not refresh (${err.message}) — keeping existing file`);
  try {
    await fs.access(OUT);
  } catch {
    await fs.writeFile(OUT, '[]\n');
    console.warn('[posts] no previous file, wrote an empty list');
  }
});
