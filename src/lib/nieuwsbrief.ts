/* Shared by the newsletter routes (src/pages/api/nieuwsbrief.ts and src/pages/api/nieuwsbrief/bevestig.ts).

   The double opt-in is the site's own, not Mailchimp's: Mailchimp writes its confirmation mail in the audience's
   default language (Dutch) whatever the contact's language is, and the audience is read in five. So a signup gets a
   confirmation mail from Circusdrome in the page's language, through the same SMTP_URL as the booking form, with a
   signed link; only when that link is followed is the contact put in Mailchimp, as subscribed, with its language
   (the language segments are built on it), salutation and email permission, and the signup and opt-in times and IPs
   that Mailchimp keeps as proof of consent.

   Needs MAILCHIMP_API_KEY and SMTP_URL in the site's .env; the link is signed with a key derived from
   BEVESTIGING_TOKEN, the secret the booking confirmation already uses. */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

export const LIJST = 'fc0dc18588';
export const SITE = 'https://circusdrome.nl';
export const TALEN = ['nl', 'en', 'de', 'fr', 'es'] as const;
export type Taal = (typeof TALEN)[number];

/* The site's language as Mailchimp names it: plain "es" is Spanish (Mexico) there, Spain is "es_ES". */
export const MAILCHIMP_TAAL: Record<Taal, string> = { nl: 'nl', en: 'en', de: 'de', fr: 'fr', es: 'es_ES' };

/** What a signup carries from the form to the confirmation link. */
export interface Aanmelding {
  email: string;
  voornaam: string;
  achternaam: string;
  aanhef: string; // Vrouw, Man or Anders: the values of Mailchimp's "Geslacht"
  taal: Taal;
  toestemming: boolean;
  ip: string;
  tijd: number; // ms, when the form was sent
}

/* ---- Mailchimp ---- */

export function mailchimp() {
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
export type Mailchimp = ReturnType<typeof mailchimp>;

export const lidPad = (email: string) =>
  `/lists/${LIJST}/members/${createHash('md5').update(email.toLowerCase()).digest('hex')}`;

/* The audience's field tags by number (MERGE8 → its tag) and its email permission: read once, kept while the server runs. */
let opzet: Promise<{ tags: Record<string, string>; toestemming: string | null }> | null = null;
export function leesOpzet(mc: Mailchimp) {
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

/** The contact's details as Mailchimp wants them: name and salutation by tag, language, email permission. */
export async function gegevens(mc: Mailchimp, a: Aanmelding) {
  const { tags, toestemming } = await leesOpzet(mc);
  const velden: Record<string, string> = {};
  for (const [nummer, waarde] of [['1', a.voornaam], ['2', a.achternaam], ['8', a.aanhef]] as const) {
    if (waarde && tags[nummer]) velden[tags[nummer]] = waarde;
  }
  return {
    language: MAILCHIMP_TAAL[a.taal],
    merge_fields: velden,
    ...(toestemming && a.toestemming ? { marketing_permissions: [{ marketing_permission_id: toestemming, enabled: true }] } : {}),
  };
}

/* ---- The signed link ---- */

function sleutel(): Buffer {
  const geheim = process.env.BEVESTIGING_TOKEN ?? '';
  if (geheim.length < 16) throw new Error('BEVESTIGING_TOKEN is not set');
  return createHmac('sha256', geheim).update('circusdrome nieuwsbrief').digest();
}

const GELDIG_MS = 7 * 24 * 60 * 60 * 1000;

export function teken(a: Aanmelding): string {
  const inhoud = Buffer.from(JSON.stringify(a)).toString('base64url');
  const handtekening = createHmac('sha256', sleutel()).update(inhoud).digest('base64url');
  return inhoud + '.' + handtekening;
}

/** The signup a link carries, or why not: "verlopen" when older than a week, "ongeldig" when tampered with. */
export function lees(token: string): Aanmelding | 'verlopen' | 'ongeldig' {
  const [inhoud, handtekening] = token.split('.');
  if (!inhoud || !handtekening) return 'ongeldig';
  const verwacht = createHmac('sha256', sleutel()).update(inhoud).digest();
  const gekregen = Buffer.from(handtekening, 'base64url');
  if (gekregen.length !== verwacht.length || !timingSafeEqual(gekregen, verwacht)) return 'ongeldig';
  try {
    const a = JSON.parse(Buffer.from(inhoud, 'base64url').toString()) as Aanmelding;
    if (Date.now() - a.tijd > GELDIG_MS) return 'verlopen';
    return a;
  } catch {
    return 'ongeldig';
  }
}

/* ---- The confirmation mail ---- */

const MAIL: Record<Taal, { onderwerp: string; aanhef: (n: string) => string; tekst: string; knop: string; niet: string; groet: string }> = {
  nl: {
    onderwerp: 'Bevestig je aanmelding voor de nieuwsbrief van Circusdrome',
    aanhef: (n) => (n ? `Beste ${n},` : 'Hallo,'),
    tekst: 'Leuk dat je de nieuwsbrief van Circusdrome wilt ontvangen! Bevestig je aanmelding met de knop hieronder, dan sturen we je voortaan het nieuws van de karavaan.',
    knop: 'Bevestig mijn aanmelding',
    niet: 'Heb je je niet aangemeld? Dan kun je deze mail negeren: zonder bevestiging word je niet ingeschreven.',
    groet: 'Hartelijke groet,',
  },
  en: {
    onderwerp: 'Please confirm your subscription to the Circusdrome newsletter',
    aanhef: (n) => (n ? `Dear ${n},` : 'Hello,'),
    tekst: 'Lovely that you would like to receive the Circusdrome newsletter! Please confirm your subscription with the button below, and we will send you the news from the caravan.',
    knop: 'Confirm my subscription',
    niet: 'Did not sign up? Then you can ignore this email: without confirmation you will not be subscribed.',
    groet: 'Warm regards,',
  },
  de: {
    onderwerp: 'Bitte bestätige deine Anmeldung zum Newsletter von Circusdrome',
    aanhef: (n) => (n ? `Hallo ${n},` : 'Hallo,'),
    tekst: 'Schön, dass du den Newsletter von Circusdrome erhalten möchtest! Bitte bestätige deine Anmeldung mit dem Button unten, dann schicken wir dir künftig die Neuigkeiten aus der Karawane.',
    knop: 'Anmeldung bestätigen',
    niet: 'Du hast dich nicht angemeldet? Dann kannst du diese E-Mail ignorieren: Ohne Bestätigung wirst du nicht eingetragen.',
    groet: 'Herzliche Grüße',
  },
  fr: {
    onderwerp: 'Confirmez votre inscription au bulletin de Circusdrome',
    aanhef: (n) => (n ? `Bonjour ${n},` : 'Bonjour,'),
    tekst: 'Merci de vouloir recevoir le bulletin de Circusdrome ! Confirmez votre inscription avec le bouton ci-dessous, et nous vous enverrons désormais les nouvelles de la caravane.',
    knop: 'Confirmer mon inscription',
    niet: 'Vous ne vous êtes pas inscrit·e ? Vous pouvez ignorer cet e-mail : sans confirmation, vous ne serez pas inscrit·e.',
    groet: 'Bien cordialement,',
  },
  es: {
    onderwerp: 'Confirma tu suscripción al boletín de Circusdrome',
    aanhef: (n) => (n ? `Hola, ${n}:` : 'Hola:'),
    tekst: '¡Qué bien que quieras recibir el boletín de Circusdrome! Confirma tu suscripción con el botón de abajo y te enviaremos las novedades de la caravana.',
    knop: 'Confirmar mi suscripción',
    niet: '¿No te has suscrito? Puedes ignorar este correo: sin confirmación no quedarás suscrito.',
    groet: 'Un cordial saludo,',
  },
};

const html = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export async function stuurBevestiging(a: Aanmelding): Promise<void> {
  const smtp = process.env.SMTP_URL;
  if (!smtp) throw new Error('SMTP_URL is not set');
  const t = MAIL[a.taal];
  const link = `${SITE}/api/nieuwsbrief/bevestig?t=${teken(a)}`;
  const naam = a.voornaam.slice(0, 60);
  const text = [t.aanhef(naam), '', t.tekst, '', `${t.knop}: ${link}`, '', t.niet, '', t.groet, 'Circusdrome', SITE].join('\n');
  const body = `<!doctype html><html lang="${a.taal}"><body style="margin:0;padding:24px;background:#f4efe6;font-family:Helvetica,Arial,sans-serif;color:#1d1d1f;line-height:1.5">
<div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:8px;padding:28px">
<p style="margin:0 0 16px">${html(t.aanhef(naam))}</p>
<p style="margin:0 0 24px">${html(t.tekst)}</p>
<p style="margin:0 0 24px"><a href="${html(link)}" style="display:inline-block;background:#b42428;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">${html(t.knop)}</a></p>
<p style="margin:0 0 24px;font-size:13px;color:#6b6b70">${html(t.niet)}</p>
<p style="margin:0">${html(t.groet)}<br>Circusdrome<br><a href="${SITE}" style="color:#b42428">circusdrome.nl</a></p>
</div></body></html>`;
  await nodemailer.createTransport(smtp).sendMail({
    from: { name: 'Circusdrome', address: 'info@circusdrome.nl' },
    to: a.email,
    replyTo: 'info@circusdrome.nl',
    subject: t.onderwerp,
    text,
    html: body,
  });
}
