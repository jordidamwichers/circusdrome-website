/* The link in the newsletter confirmation mail (see src/lib/nieuwsbrief.ts).

   GET (the click in the mail) changes nothing: it sends the visitor on to the homepage in their language with the
   signed token, and the newsletter form's script there confirms it with a POST. Mail filters (Outlook's Safe Links and
   the like) open every link in a mail to check it; they do not run the page's script, so they cannot subscribe anyone.

   POST puts the contact in Mailchimp as subscribed, with language, salutation, email permission and the signup and
   opt-in times and IPs Mailchimp keeps as proof of consent. Someone who once unsubscribed can only be brought back by
   Mailchimp's own confirmation (Mailchimp refuses "subscribed" for them): they are set to pending instead. */
import type { APIRoute } from 'astro';
import { SITE, lees, mailchimp, lidPad, gegevens } from '../../../lib/nieuwsbrief';

export const prerender = false;

const geen = { 'cache-control': 'no-store' };

export const GET: APIRoute = ({ url }) => {
  const token = url.searchParams.get('t') ?? '';
  const a = token ? lees(token) : 'ongeldig';
  const taal = typeof a === 'object' && a.taal !== 'nl' ? a.taal + '/' : '';
  const naar = new URL(`${SITE}/${taal}`);
  if (typeof a === 'object') naar.searchParams.set('nieuwsbrief-bevestig', token);
  else naar.searchParams.set('nieuwsbrief', a);
  naar.hash = 'nieuwsbrief-aanmelden';
  return new Response(null, { status: 303, headers: { location: naar.toString(), ...geen } });
};

const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d+Z$/, 'Z');

export const POST: APIRoute = async ({ request }) => {
  const antwoord = (reden: string, status = 200) =>
    new Response(JSON.stringify({ ok: status === 200, reden }), { status, headers: { 'content-type': 'application/json', ...geen } });
  let a;
  try {
    a = lees(String((await request.formData()).get('t') ?? ''));
  } catch (e) {
    console.error('[nieuwsbrief/bevestig]', e);
    return antwoord('fout', 502);
  }
  if (a === 'verlopen' || a === 'ongeldig') return antwoord(a, 422);

  try {
    const mc = mailchimp();
    const ip = (request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
    const lid = {
      email_address: a.email,
      status_if_new: 'subscribed',
      status: 'subscribed',
      ...(await gegevens(mc, a)),
      ...(a.ip ? { ip_signup: a.ip } : {}),
      timestamp_signup: iso(a.tijd),
      ...(ip ? { ip_opt: ip } : {}),
      timestamp_opt: iso(Date.now()),
    };
    const res = await mc(lidPad(a.email), { method: 'PUT', body: lid });
    if (res.status === 200) return antwoord('bevestigd');
    if (res.status === 400 && /compliance/i.test(String(res.data.title ?? ''))) {
      const opnieuw = await mc(lidPad(a.email), { method: 'PATCH', body: { status: 'pending' } });
      if (opnieuw.status === 200) return antwoord('opnieuw');
    }
    console.error('[nieuwsbrief/bevestig]', res.status, res.data.title, res.data.detail);
    return antwoord('fout', 502);
  } catch (e) {
    console.error('[nieuwsbrief/bevestig]', e);
    return antwoord('fout', 502);
  }
};
