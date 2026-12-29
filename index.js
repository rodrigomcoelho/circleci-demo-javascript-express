/**
 * Entry Script
 */
import { createServer } from 'node:http';
import express from 'express';

const app = express();
const server = createServer(app);

if (process.env.NODE_ENV === 'production') {
  // In production, serve the built server file.
  const { start } = await import('./dist/server/server.js');
  start({ app, server });
} else {
  // Vite compiles JSX and CSS modules on the fly and handles hot reloading
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: { server } },
    appType: 'custom',
  });
  const { start } = await vite.ssrLoadModule('/server/server.jsx');
  start({ app, server, vite });
}
