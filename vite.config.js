import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// When the dev server is reached through a public tunnel the HMR socket has to
// dial the tunnel's port (443/wss) instead of 5173 — see README "Tunnelled dev".
const hmrClientPort = process.env.HMR_CLIENT_PORT ? Number(process.env.HMR_CLIENT_PORT) : undefined;

export default defineConfig({
  // '/' for Docker and for a <user>.github.io site; '/<repo>/' for a project page.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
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
