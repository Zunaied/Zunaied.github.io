/**
 * SSR entry used only at build time by scripts/prerender.mjs.
 * The site stays a static SPA — this just bakes the first paint into index.html
 * so crawlers (and users on a slow connection) get real text, not an empty div.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
