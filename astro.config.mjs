// @ts-check
import { defineConfig } from 'astro/config';

import node from '@astrojs/node';

import { OUDE_ADRESSEN } from './redirects.mjs';

// https://astro.build/config
export default defineConfig({
  // Hosted on xCloud as a Node.js site (SSR Node process): the pages are prerendered,
  // only the form endpoint (src/pages/api/forms/) runs on the server.
  // 'standalone' builds dist/server/entry.mjs, a server that also serves the static files from dist/client.
  // xCloud starts it through server.mjs, which first sends the old language addresses (?lang=de) on.
  adapter: node({ mode: 'standalone' }),

  // Old WordPress addresses, as permanent redirects (see redirects.mjs).
  redirects: Object.fromEntries(
    Object.entries(OUDE_ADRESSEN).map(([van, naar]) => [van, { status: 301, destination: naar }])
  )
});
