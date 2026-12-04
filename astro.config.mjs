// @ts-check
import { defineConfig } from 'astro/config';

import node from '@astrojs/node';

/* Old addresses of the WordPress site (circusdrome.nl until December 2026), sent on to their new place with a
   permanent redirect, so links from festivals, search results and bookmarks keep working. The list comes from the
   old site's sitemap (wp-sitemap.xml). Hire items no longer have their own page: they go to their category on
   /verhuur. Kept here and not in sitereal's redirect setting, because sitereal writes those only into the
   .htaccess of a static export. */
const verhuur = (categorie) => ({ status: 301, destination: '/verhuur#' + categorie });
const naar = (destination) => ({ status: 301, destination });

// https://astro.build/config
export default defineConfig({
  // Hosted on xCloud as a Node.js site (SSR Node process): the pages are prerendered,
  // only the form endpoint (src/pages/api/forms/) runs on the server.
  // 'standalone' builds dist/server/entry.mjs, a server that also serves the static files from dist/client.
  adapter: node({ mode: 'standalone' }),

  redirects: {
    '/tour': naar('/speellijst'),
    '/offerte-aanvragen': naar('/boeken'),
    '/feed': naar('/'),

    '/acts': naar('/voorstellingen'),
    '/acts/bombardo': naar('/voorstellingen/bombardo'),
    '/acts/maharadja': naar('/voorstellingen/maharadja'),
    '/acts/morna': naar('/voorstellingen/morna'),
    '/acts/metamorfoso': naar('/voorstellingen/metamorfoso'),
    '/acts/levita': naar('/voorstellingen/levita'),
    '/acts/de-sleutel-van-het-circus': naar('/voorstellingen/de-sleutel-van-het-circus'),
    '/acts/ensemble': naar('/voorstellingen/ensemble'),
    '/acts/la-fuente': naar('/voorstellingen/la-fuente-del-amor'),
    '/acts/homo-vitalis': naar('/voorstellingen/homo-vitalis'),
    '/acts/drown-the-clown': naar('/voorstellingen/drown-the-clown'),
    '/acts/showtime-2': naar('/voorstellingen/showtime'),

    '/product-categorie/woonwagens': verhuur('woonwagens'),
    '/product-categorie/tenten': verhuur('tenten'),
    '/product-categorie/circuspistes-en-decors': verhuur('decors'),
    '/product-categorie/entrees': verhuur('entrees'),
    '/product-categorie/overig': verhuur('overig'),

    '/verhuur/woonwagen-circusdrome': verhuur('woonwagens'),
    '/verhuur/woonwagen-45-m': verhuur('woonwagens'),
    '/verhuur/pagodetent': verhuur('tenten'),
    '/verhuur/bombardo': verhuur('tenten'),
    '/verhuur/metamorfoso': verhuur('tenten'),
    '/verhuur/oosterse-tempel': verhuur('tenten'),
    '/verhuur/2-baldakijnen': verhuur('tenten'),
    '/verhuur/4-baldakijnen': verhuur('tenten'),
    '/verhuur/entree-13m': verhuur('entrees'),
    '/verhuur/entree-17-m': verhuur('entrees'),
    '/verhuur/banners': verhuur('entrees'),
    '/verhuur/circusdecor-6m': verhuur('decors'),
    '/verhuur/circusdecor-12m': verhuur('decors'),
    '/verhuur/circuspiste': verhuur('decors'),
    '/verhuur/tribune-rond-recht-150': verhuur('overig'),
    '/verhuur/tribune-250': verhuur('overig'),
    '/verhuur/houten-speelvloer-6m': verhuur('overig'),
    '/verhuur/draaiorgel': verhuur('overig'),
    '/verhuur/circusposters': verhuur('overig'),

    // pages of the old WooCommerce hire shop
    '/winkelwagen': naar('/verhuur'),
    '/afrekenen': naar('/verhuur'),
    '/mijn-account': naar('/verhuur'),
  }
});
