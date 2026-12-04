/* Newsletter signup: the form in the footer (component NewsletterSignup) posts here, and this route signs the visitor
   up through Mailchimp's API. Done on the server and not with Mailchimp's own form, because only the API can set a
   contact's language: the audience's segments (Nederlandstalig, Duitstalig, Franstalig, Engelstalig, Spaanstalig,
   zonder taal) are built on it, and Mailchimp ignores a language sent from a form on another site.

   - New contacts get status "pending": Mailchimp sends them its confirmation mail (double opt-in).
   - The fields keep the names of Mailchimp's form (MERGE0 email, MERGE1 first name, MERGE2 last name, MERGE8 the
     salutation "Geslacht"); their tags in the API are looked up once from the audience itself.
   - The consent box (gdpr[...]) turns on the audience's email permission, found by its wording on an existing contact.
   - The language is the page's: the hidden field MC_LANGUAGE, else the /de/, /en/... of the page the form was on.
   Needs MAILCHIMP_API_KEY (Mailchimp → Account → Extras → API keys) in the site's .env; the key's ending (-us3) says
   which Mailchimp server to call. */
import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';

export const prerender = false;

const LIJST = 'fc0dc18588';
const TALEN = ['nl', 'en', 'de', 'fr', 'es'];
/* The site's language as Mailchimp names it: plain "es" is Spanish (Mexico) there, Spain is "es_ES". */
const MAILCHIMP_TAAL: Record<string, string> = { nl: 'nl', en: 'en', de: 'de', fr: 'fr', es: 'es_ES' };
const EMAIL = /^[^@\s]+@[^@\s.]+\.[^@\s]+$/;
const VAL = 'b_6f70db581b491bebbf3ba1317_fc0dc18588';

type Antwoord = { ok: boolean; reden?: string };

function api() {
  const sleutel = process.env.MAILCHIMP_API_KEY ?? '';
  const dc = sleutel.split('-')[1];
  if (!sleutel || !dc) throw new Error('MAILCHIMP_API_KEY is not set');
  const basis = `https://${dc}.api.mailchimp.com/3.0`;
  const auth = 'Basic ' + Buffer.from('circusdrome:' + sleutel).toString('base64');
  return async (pad: string, init: { method?: string; body?: unknown } = {}) => {
    const res = await fetch(basis + pad, {
      method: init.method ?? 'GET',
      headers: { authorization: auth, 'content-type': 'application/json' },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      signal: AbortSignal.timeout(10000),
    });
    const data = (await res.json().catch(() => ({}))) as Record<string, any>;
    return { status: res.status, data };
  };
}

/* The audience's field tags by number (MERGE8 → its tag) and its email permission: read once, kept while the server runs. */
let opzet: Promise<{ tags: Record<string, string>; toestemming: string | null }> | null = null;
function leesOpzet(mc: ReturnType<typeof api>) {
  opzet ??= (async () => {
    const velden = await mc(`/lists/${LIJST}/merge-fields?count=100&fields=merge_fields.merge_id,merge_fields.tag`);
    if (velden.status !== 200) throw new Error('Mailchimp merge fields: ' + velden.status);
    const tags: Record<string, string> = {};
    for (const v of velden.data.merge_fields ?? []) tags[String(v.merge_id)] = v.tag;
    const lid = await mc(`/lists/${LIJST}/members?count=1&fields=members.marketing_permissions`);
    const rechten: { marketing_permission_id: string; text: string }[] = lid.data.members?.[0]?.marketing_permissions ?? [];
    const mail = rechten.find((r) => /^e-?mail$/i.test(r.text.trim())) ?? rechten.find((r) => /e-?mail/i.test(r.text));
    return { tags, toestemming: mail?.marketing_permission_id ?? null };
  })().catch((e) => {
    opzet = null;
    throw e;
  });
  return opzet;
}

/* A few signups per address an hour is plenty; more is someone filling in other people's addresses. */
const pogingen = new Map<string, number[]>();
function magNog(sleutel: string): boolean {
  const nu = Date.now();
  const recent = (pogingen.get(sleutel) ?? []).filter((t) => nu - t < 60 * 60 * 1000);
  if (recent.length >= 5) return false;
  recent.push(nu);
  pogingen.set(sleutel, recent);
  return true;
}

function taalVan(veld: string, verwijzer: string | null): string {
  const t = veld.trim().toLowerCase().slice(0, 2);
  if (TALEN.includes(t)) return t;
  try {
    const eerste = new URL(verwijzer ?? '').pathname.split('/')[1];
    if (TALEN.includes(eerste)) return eerste;
  } catch {
    // no usable referer: Dutch, the site's own language
  }
  return 'nl';
}

async function aanmelden(form: FormData, request: Request): Promise<Antwoord> {
  const waarde = (naam: string) => String(form.get(naam) ?? '').trim();
  if (waarde(VAL)) return { ok: true }; // the trap was filled in: say yes, do nothing
  const email = waarde('MERGE0');
  if (!EMAIL.test(email)) return { ok: false, reden: 'email' };
  const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for') ?? '';
  if (!magNog(email.toLowerCase()) || (ip && !magNog(ip))) return { ok: false, reden: 'te-vaak' };

  const mc = api();
  const { tags, toestemming } = await leesOpzet(mc);
  const velden: Record<string, string> = {};
  for (const nummer of ['1', '2', '8']) {
    const w = waarde('MERGE' + nummer);
    if (w && tags[nummer]) velden[tags[nummer]] = w.slice(0, 100);
  }
  const ingestemd = [...form.keys()].some((k) => k.startsWith('gdpr['));
  const hash = createHash('md5').update(email.toLowerCase()).digest('hex');
  const lid = {
    email_address: email,
    status_if_new: 'pending',
    language: MAILCHIMP_TAAL[taalVan(waarde('MC_LANGUAGE'), request.headers.get('referer'))],
    merge_fields: velden,
    ...(toestemming && ingestemd ? { marketing_permissions: [{ marketing_permission_id: toestemming, enabled: true }] } : {}),
  };
  const res = await mc(`/lists/${LIJST}/members/${hash}`, { method: 'PUT', body: lid });
  if (res.status === 200) {
    // Someone who once unsubscribed and signs up again: back to pending, so they confirm by mail.
    if (res.data.status === 'unsubscribed' || res.data.status === 'cleaned') {
      await mc(`/lists/${LIJST}/members/${hash}`, { method: 'PATCH', body: { status: 'pending' } });
      return { ok: true };
    }
    // Already on the list and confirmed: Mailchimp only updates the details (language, salutation) and sends no new
    // confirmation mail, so say so instead of "check your inbox".
    if (res.data.status === 'subscribed') return { ok: true, reden: 'al-aangemeld' };
    return { ok: true };
  }
  console.error('[nieuwsbrief]', res.status, res.data.title, res.data.detail);
  if (res.status === 400) return { ok: false, reden: 'email' };
  return { ok: false, reden: 'fout' };
}

export const POST: APIRoute = async ({ request }) => {
  const wilJson = (request.headers.get('accept') ?? '').includes('application/json');
  let uitkomst: Antwoord;
  try {
    uitkomst = await aanmelden(await request.formData(), request);
  } catch (e) {
    console.error('[nieuwsbrief]', e);
    uitkomst = { ok: false, reden: 'fout' };
  }
  if (wilJson) {
    return new Response(JSON.stringify(uitkomst), {
      status: uitkomst.ok ? 200 : uitkomst.reden === 'fout' ? 502 : 422,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }
  // Without scripts: back to the page the form was on, with the outcome in the address.
  let pad = '/';
  try {
    pad = new URL(request.headers.get('referer') ?? '/', request.url).pathname; // only the path: never off this site
  } catch {
    // keep the homepage
  }
  const terug = new URL(pad, request.url);
  terug.searchParams.set('nieuwsbrief', uitkomst.ok ? 'bevestig' : uitkomst.reden ?? 'fout');
  terug.hash = 'nieuwsbrief-aanmelden';
  return new Response(null, { status: 303, headers: { location: terug.toString() } });
};
