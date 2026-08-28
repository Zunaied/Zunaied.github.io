/**
 * Tiny zero-dependency API that backs the "Latest stories" section.
 * Fetches the Medium RSS feed server-side (the browser cannot, because Medium
 * sends no CORS headers) and hands back normalised JSON, cached in memory.
 */
import http from 'node:http';
import { parseFeed } from './feed.js';

const PORT = Number(process.env.PORT || 3001);
const MEDIUM_USER = process.env.MEDIUM_USER || 'zunaiedrafee';
const FEED_URL = `https://medium.com/feed/@${MEDIUM_USER}`;
const CACHE_TTL_MS = Number(process.env.CACHE_TTL_MS || 15 * 60 * 1000);
const MAX_POSTS = Number(process.env.MAX_POSTS || 6);

let cache = { at: 0, posts: null };
let inFlight = null;

async function fetchPosts() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(FEED_URL, {
      signal: controller.signal,
      headers: { 'User-Agent': 'rafee-portfolio/1.0 (+https://github.com/Zunaied)' },
    });
    if (!res.ok) throw new Error(`Medium responded ${res.status}`);
    const posts = parseFeed(await res.text(), MAX_POSTS);
    cache = { at: Date.now(), posts };
    return posts;
  } finally {
    clearTimeout(timer);
  }
}

/** Concurrent requests on a cold cache share one upstream fetch. */
function getPosts() {
  if (cache.posts && Date.now() - cache.at < CACHE_TTL_MS) return Promise.resolve(cache.posts);
  if (!inFlight) {
    inFlight = fetchPosts().finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}

function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(payload);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  if (url.pathname === '/api/health' || url.pathname === '/health') {
    return json(res, 200, {
      status: 'ok',
      uptime: process.uptime(),
      cached: Boolean(cache.posts),
      cacheAge: cache.posts ? Date.now() - cache.at : null,
    });
  }

  if (url.pathname === '/api/medium-posts') {
    try {
      return json(res, 200, { posts: await getPosts() });
    } catch (err) {
      console.error('[medium] fetch failed:', err.message);
      // Serve a stale cache rather than an empty section when Medium is flaky.
      if (cache.posts) return json(res, 200, { posts: cache.posts, stale: true });
      return json(res, 502, { posts: [], error: 'Unable to load recent posts right now.' });
    }
  }

  return json(res, 404, { error: 'Not found' });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[api] listening on :${PORT} — feed ${FEED_URL}`);
});

// Let `docker compose down` stop the container promptly instead of waiting for SIGKILL.
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
