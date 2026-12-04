/* Starts the site on xCloud (start command: node server.mjs).
   It is Astro's own Node server (dist/server/entry.mjs) with one thing in front of it: the old WordPress site put
   the language in the query string (/acts/levita/?lang=de), the new site puts it in the path
   (/de/voorstellingen/levita). Such an address is sent on with a 301 to the same page in that language, or to the
   Dutch page when there is no translation (/organisatie). Everything else goes straight to Astro, which serves the
   prerendered pages, the form endpoint and the other old addresses (redirects in astro.config.mjs). */
import http from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUDE_ADRESSEN } from './redirects.mjs';

process.env.ASTRO_NODE_AUTOSTART = 'disabled';
const { handler } = await import('./dist/server/entry.mjs');

const TALEN = new Set(['nl', 'en', 'de', 'fr', 'es']);
const PAGINAS = fileURLToPath(new URL('./dist/client/', import.meta.url));
const pagina = (pad) => join(PAGINAS, pad, 'index.html');

/* Where a Dutch page lives in another language, read from its own hreflang links: a translated show can have a
   slug of its own (/voorstellingen/showtime is /en/voorstellingen/showtime-2). Read once per page. */
const vertalingen = new Map();
function vertaling(nlPad, taal) {
  if (!vertalingen.has(nlPad)) {
    const html = readFileSync(pagina(nlPad), 'utf8');
    const talen = {};
    for (const [, code, href] of html.matchAll(/<link rel="alternate" hreflang="([a-z-]+)" href="([^"]+)"/g)) {
      talen[code] = new URL(href).pathname;
    }
    vertalingen.set(nlPad, talen);
  }
  return vertalingen.get(nlPad)[taal];
}

/** The new address for an old language address, or null when this is not one. */
function taalAdres(url) {
  const taal = (url.searchParams.get('lang') ?? '').toLowerCase();
  if (!TALEN.has(taal)) return null;

  let pad = decodeURIComponent(url.pathname).replace(/\/+$/, '').toLowerCase() || '/';
  const voorvoegsel = /^\/(en|de|fr|es)(\/.*)?$/.exec(pad);
  if (voorvoegsel) pad = voorvoegsel[2] || '/';

  const [doel, anker] = (OUDE_ADRESSEN[pad] ?? pad).split('#');
  if (!existsSync(pagina(doel))) return null;
  const nieuw = (taal !== 'nl' && vertaling(doel, taal)) || doel;

  const rest = new URLSearchParams(url.searchParams);
  rest.delete('lang');
  const query = rest.toString();
  return nieuw + (query ? '?' + query : '') + (anker ? '#' + anker : '');
}

const server = http.createServer((req, res) => {
  /* An error answer (a 404, a 500) is never to be kept by Cloudflare: its cache rule for circusdrome.nl would
     otherwise hold on to a 404 that a visitor happened to get, and keep serving it after the page is back. */
  const writeHead = res.writeHead;
  res.writeHead = function (status, ...rest) {
    if (status >= 400) this.setHeader('cache-control', 'no-store');
    return writeHead.call(this, status, ...rest);
  };

  if ((req.method === 'GET' || req.method === 'HEAD') && req.url?.includes('lang=') && !req.url.startsWith('/api/')) {
    try {
      const naar = taalAdres(new URL(req.url, 'http://localhost'));
      if (naar) {
        res.writeHead(301, { location: naar, 'cache-control': 'public, max-age=3600' });
        res.end();
        return;
      }
    } catch {
      // a malformed address: let Astro answer it
    }
  }
  handler(req, res);
});

const port = Number(process.env.PORT) || 4321;
const host = process.env.HOST || 'localhost';
server.listen(port, host, () => console.log(`Circusdrome draait op http://${host}:${port}`));
