// @ts-check
import { defineConfig } from 'astro/config';

import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  // Hosted on xCloud as a Node.js site (SSR Node process): the pages are prerendered,
  // only the form endpoint (src/pages/api/forms/) runs on the server.
  // 'standalone' builds dist/server/entry.mjs, a server that also serves the static files from dist/client.
  adapter: node({ mode: 'standalone' })
});
