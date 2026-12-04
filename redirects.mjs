/* Old addresses of the WordPress site (circusdrome.nl until December 2026) and where they live now.
   The list comes from the old site's sitemap (wp-sitemap.xml). Hire items no longer have their own page: they go
   to their category on /verhuur. Used twice: astro.config.mjs turns it into 301 redirects for the plain address,
   server.mjs uses it for the old language addresses (?lang=de and so on). Kept here and not in sitereal's
   redirect setting, because sitereal writes those only into the .htaccess of a static export. */
export const OUDE_ADRESSEN = {
  '/tour': '/speellijst',
  '/offerte-aanvragen': '/boeken',
  '/feed': '/',

  '/acts': '/voorstellingen',
  '/acts/bombardo': '/voorstellingen/bombardo',
  '/acts/maharadja': '/voorstellingen/maharadja',
  '/acts/morna': '/voorstellingen/morna',
  '/acts/metamorfoso': '/voorstellingen/metamorfoso',
  '/acts/levita': '/voorstellingen/levita',
  '/acts/de-sleutel-van-het-circus': '/voorstellingen/de-sleutel-van-het-circus',
  '/acts/ensemble': '/voorstellingen/ensemble',
  '/acts/la-fuente': '/voorstellingen/la-fuente-del-amor',
  '/acts/homo-vitalis': '/voorstellingen/homo-vitalis',
  '/acts/drown-the-clown': '/voorstellingen/drown-the-clown',
  '/acts/showtime-2': '/voorstellingen/showtime',

  '/product-categorie/woonwagens': '/verhuur#woonwagens',
  '/product-categorie/tenten': '/verhuur#tenten',
  '/product-categorie/circuspistes-en-decors': '/verhuur#decors',
  '/product-categorie/entrees': '/verhuur#entrees',
  '/product-categorie/overig': '/verhuur#overig',

  '/verhuur/woonwagen-circusdrome': '/verhuur#woonwagens',
  '/verhuur/woonwagen-45-m': '/verhuur#woonwagens',
  '/verhuur/pagodetent': '/verhuur#tenten',
  '/verhuur/bombardo': '/verhuur#tenten',
  '/verhuur/metamorfoso': '/verhuur#tenten',
  '/verhuur/oosterse-tempel': '/verhuur#tenten',
  '/verhuur/2-baldakijnen': '/verhuur#tenten',
  '/verhuur/4-baldakijnen': '/verhuur#tenten',
  '/verhuur/entree-13m': '/verhuur#entrees',
  '/verhuur/entree-17-m': '/verhuur#entrees',
  '/verhuur/banners': '/verhuur#entrees',
  '/verhuur/circusdecor-6m': '/verhuur#decors',
  '/verhuur/circusdecor-12m': '/verhuur#decors',
  '/verhuur/circuspiste': '/verhuur#decors',
  '/verhuur/tribune-rond-recht-150': '/verhuur#overig',
  '/verhuur/tribune-250': '/verhuur#overig',
  '/verhuur/houten-speelvloer-6m': '/verhuur#overig',
  '/verhuur/draaiorgel': '/verhuur#overig',
  '/verhuur/circusposters': '/verhuur#overig',

  // pages of the old WooCommerce hire shop
  '/winkelwagen': '/verhuur',
  '/afrekenen': '/verhuur',
  '/mijn-account': '/verhuur',
};
