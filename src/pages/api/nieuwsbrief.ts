/* Newsletter signup: the form in the footer (component NewsletterSignup) posts here.
   - Already on the list and confirmed: the details (language, salutation, name) are brought up to date in Mailchimp,
     no mail is sent, and the visitor is told they are already subscribed.
   - Otherwise: a confirmation mail in the page's language goes out from Circusdrome with a signed link
     (/api/nieuwsbrief/bevestig); nothing is put in Mailchimp until that link is followed. See src/lib/nieuwsbrief.ts.
   The fields keep the names of Mailchimp's own form: MERGE0 email, MERGE1 first name, MERGE2 last name, MERGE8 the
   salutation ("Geslacht"), gdpr[...] the consent box, MC_LANGUAGE the page's language. */
import type { APIRoute } from 'astro';
import { TALEN, type Taal, type Aanmelding, mailchimp, lidPad, gegevens, stuurBevestiging } from '../../lib/nieuwsbrief';

export const prerender = false;

const EMAIL = /^[^@\s]+@[^@\s.]+\.[^@\s]+$/;
const VAL = 'b_6f70db581b491bebbf3ba1317_fc0dc18588';
const AANHEF = ['Vrouw', 'Man', 'Anders'];

type Antwoord = { ok: boolean; reden?: string };

/* A few signups per address and per visitor an hour is plenty; more is someone filling in other people's addresses. */
const pogingen = new Map<string, number[]>();
function magNog(sleutel: string): boolean {
  const nu = Date.now();
  const recent = (pogingen.get(sleutel) ?? []).filter((t) => nu - t < 60 * 60 * 1000);
  if (recent.length >= 5) return false;
  recent.push(nu);
  pogingen.set(sleutel, recent);
  return true;
}

function taalVan(veld: string, verwijzer: string | null): Taal {
  const t = veld.trim().toLowerCase().slice(0, 2) as Taal;
  if (TALEN.includes(t)) return t;
  try {
    const eerste = new URL(verwijzer ?? '').pathname.split('/')[1] as Taal;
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
  const ip = (request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  if (!magNog(email.toLowerCase()) || (ip && !magNog(ip))) return { ok: false, reden: 'te-vaak' };

  const aanmelding: Aanmelding = {
    email,
    voornaam: waarde('MERGE1').slice(0, 100),
    achternaam: waarde('MERGE2').slice(0, 100),
    aanhef: AANHEF.includes(waarde('MERGE8')) ? waarde('MERGE8') : '',
    taal: taalVan(waarde('MC_LANGUAGE'), request.headers.get('referer')),
    toestemming: [...form.keys()].some((k) => k.startsWith('gdpr[')),
    ip,
    tijd: Date.now(),
  };

  const mc = mailchimp();
  const nu = await mc(`${lidPad(email)}?fields=status`);
  if (nu.status === 200 && nu.data.status === 'subscribed') {
    const bij = await mc(lidPad(email), { method: 'PATCH', body: await gegevens(mc, aanmelding) });
    if (bij.status !== 200) console.error('[nieuwsbrief] bijwerken', bij.status, bij.data.title, bij.data.detail);
    return { ok: true, reden: 'al-aangemeld' };
  }
  await stuurBevestiging(aanmelding);
  return { ok: true };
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
  // Without scripts: back to the page the form was on (its path only, never off this site), with the outcome in the address.
  let pad = '/';
  try {
    pad = new URL(request.headers.get('referer') ?? '/', request.url).pathname;
  } catch {
    // keep the homepage
  }
  const terug = new URL(pad, request.url);
  terug.searchParams.set('nieuwsbrief', uitkomst.ok ? (uitkomst.reden === 'al-aangemeld' ? 'al-aangemeld' : 'bevestig') : uitkomst.reden ?? 'fout');
  terug.hash = 'nieuwsbrief-aanmelden';
  return new Response(null, { status: 303, headers: { location: terug.toString() } });
};
