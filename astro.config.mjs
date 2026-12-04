// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // Pages are prerendered; only the form endpoint runs on Cloudflare.
  // 'compile' optimises images at build time (sharp) instead of via a Cloudflare binding.
  // 'node' prerenders pages in Node, so the EmDash source modules (which read their offline snapshots from disk) keep working.
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' })
});