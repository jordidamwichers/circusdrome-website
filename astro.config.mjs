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

  // Write the CSS so that iPhones stuck on iOS 15 (iPhone 6s, 7, first SE) and 16 (8, X) read it too:
  // nested rules are flattened and range media queries ((width<=48rem)) become max-width/min-width,
  // which Safari only understands natively from 16.4/16.5. On iOS (Chrome too: same engine) the rules
  // they don't understand are dropped whole, which left the shows wall without its layout there.
  vite: { build: { cssTarget: ['safari15', 'ios15'] } },

  // Old WordPress addresses, as permanent redirects (see redirects.mjs).
  redirects: Object.fromEntries(
    Object.entries(OUDE_ADRESSEN).map(([van, naar]) => [van, { status: 301, destination: naar }])
  )
});
