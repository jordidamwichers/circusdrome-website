/* Confirmation mail to whoever sends a programme request on /boeken.
   The form's endpoint (src/pages/api/forms/form-boeken.ts, written by sitereal) mails the request to
   info@circusdrome.nl and calls this route as its webhook action ("bevestiging-aanvrager"), with the filled-in
   fields as JSON and BEVESTIGING_TOKEN as bearer token. This route mails the requester a short thank-you with a
   summary of what they asked for, in the language of the page they used, through the same SMTP_URL.

   The webhook sends the fields under their labels, so each field is looked up by its name and by the label it has
   now; the email address is also recognised by its shape. Free text (the message field) is not repeated in the
   mail, and one address gets at most three confirmations a day: the form cannot be used to send someone else
   mail with words of the sender's choosing. */
import type { APIRoute } from 'astro';
import { timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

export const prerender = false;

type Taal = 'nl' | 'en' | 'de' | 'fr' | 'es';

const VELDEN = {
  festival: ['festival', 'Festival of evenement'],
  plaats: ['plaats', 'Plaats en land'],
  van: ['van', 'Eerste dag'],
  tot: ['tot', 'Laatste dag (optioneel)'],
  speeldagen: ['speeldagen', 'Aantal speeldagen'],
  publiek: ['publiek', 'Verwacht publiek (optioneel)'],
  naam: ['naam', 'Je naam'],
  organisatie: ['organisatie', 'Organisatie (optioneel)'],
  email: ['email', 'E-mailadres'],
  voorstellingen: ['voorstellingen'],
  decoraties: ['decoraties'],
} as const;

const TEKST: Record<Taal, {
  onderwerp: string; aanhef: (naam: string) => string; dank: string; overzicht: string;
  festival: string; plaats: string; data: string; tot: string; speeldagen: string; publiek: string;
  acts: string; decoraties: string; geenActs: string; aanpassen: string; groet: string; locale: string;
}> = {
  nl: {
    onderwerp: 'Je aanvraag bij Circusdrome is binnen',
    aanhef: (n) => (n ? `Beste ${n},` : 'Hallo,'),
    dank: 'Dank je wel voor je aanvraag! Douwe heeft je programma ontvangen en stuurt je zo snel mogelijk een voorstel.',
    overzicht: 'Dit heb je aangevraagd:',
    festival: 'Festival', plaats: 'Plaats', data: 'Datum', tot: 'tot en met', speeldagen: 'Speeldagen',
    publiek: 'Verwacht publiek', acts: 'Acts', decoraties: 'Decoraties', geenActs: 'nog niet gekozen',
    aanpassen: 'Wil je iets aanpassen of aanvullen? Beantwoord deze mail, of bel Douwe op +31 6 54 60 49 96.',
    groet: 'Tot snel!', locale: 'nl-NL',
  },
  en: {
    onderwerp: 'We have received your request',
    aanhef: (n) => (n ? `Dear ${n},` : 'Hello,'),
    dank: 'Thank you for your request! Douwe has received your programme and will send you a proposal as soon as possible.',
    overzicht: 'This is what you asked for:',
    festival: 'Festival', plaats: 'Place', data: 'Date', tot: 'to', speeldagen: 'Performance days',
    publiek: 'Expected audience', acts: 'Acts', decoraties: 'Decorations', geenActs: 'not chosen yet',
    aanpassen: 'Want to change or add something? Just reply to this email, or call Douwe on +31 6 54 60 49 96.',
    groet: 'Speak soon!', locale: 'en-GB',
  },
  de: {
    onderwerp: 'Deine Anfrage bei Circusdrome ist angekommen',
    aanhef: (n) => (n ? `Hallo ${n},` : 'Hallo,'),
    dank: 'Vielen Dank für deine Anfrage! Douwe hat dein Programm erhalten und schickt dir so schnell wie möglich ein Angebot.',
    overzicht: 'Das hast du angefragt:',
    festival: 'Festival', plaats: 'Ort', data: 'Datum', tot: 'bis', speeldagen: 'Spieltage',
    publiek: 'Erwartetes Publikum', acts: 'Acts', decoraties: 'Dekorationen', geenActs: 'noch nicht gewählt',
    aanpassen: 'Möchtest du etwas ändern oder ergänzen? Antworte einfach auf diese Mail oder ruf Douwe an: +31 6 54 60 49 96.',
    groet: 'Bis bald!', locale: 'de-DE',
  },
  fr: {
    onderwerp: 'Nous avons bien reçu votre demande',
    aanhef: (n) => (n ? `Bonjour ${n},` : 'Bonjour,'),
    dank: 'Merci pour votre demande ! Douwe a bien reçu votre programme et vous enverra une proposition au plus vite.',
    overzicht: 'Voici ce que vous avez demandé :',
    festival: 'Festival', plaats: 'Lieu', data: 'Date', tot: 'au', speeldagen: 'Jours de représentation',
    publiek: 'Public attendu', acts: 'Numéros', decoraties: 'Décors', geenActs: 'pas encore choisi',
    aanpassen: 'Vous souhaitez modifier ou ajouter quelque chose ? Répondez simplement à ce mail, ou appelez Douwe au +31 6 54 60 49 96.',
    groet: 'À bientôt !', locale: 'fr-FR',
  },
  es: {
    onderwerp: 'Hemos recibido tu solicitud',
    aanhef: (n) => (n ? `Hola, ${n}:` : 'Hola:'),
    dank: '¡Gracias por tu solicitud! Douwe ha recibido tu programa y te enviará una propuesta lo antes posible.',
    overzicht: 'Esto es lo que has solicitado:',
    festival: 'Festival', plaats: 'Lugar', data: 'Fecha', tot: 'al', speeldagen: 'Días de función',
    publiek: 'Público previsto', acts: 'Números', decoraties: 'Decorados', geenActs: 'aún sin elegir',
    aanpassen: '¿Quieres cambiar o añadir algo? Responde a este correo o llama a Douwe al +31 6 54 60 49 96.',
    groet: '¡Hasta pronto!', locale: 'es-ES',
  },
};

const ONDERTEKENING = 'Douwe van Oven\nCircusdrome\ninfo@circusdrome.nl · +31 6 54 60 49 96 · https://circusdrome.nl';

const EMAIL = /^[^@\s]+@[^@\s.]+\.[^@\s]+$/;
const PER_DAG = 3;
const verstuurd = new Map<string, number[]>();

function magVersturen(adres: string): boolean {
  const nu = Date.now();
  const recent = (verstuurd.get(adres) ?? []).filter((t) => nu - t < 24 * 60 * 60 * 1000);
  if (recent.length >= PER_DAG) return false;
  recent.push(nu);
  verstuurd.set(adres, recent);
  return true;
}

function tokenKlopt(header: string | null): boolean {
  const token = process.env.BEVESTIGING_TOKEN ?? '';
  if (token.length < 16 || !header) return false;
  const a = Buffer.from(header);
  const b = Buffer.from('Bearer ' + token);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** One line, at most 200 characters: nothing a sender types can become a paragraph of its own. */
const kort = (s: string): string => s.replace(/\s+/g, ' ').trim().slice(0, 200);

function datum(waarde: string, locale: string): string {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(waarde) ? new Date(waarde + 'T12:00:00Z') : null;
  return d && !Number.isNaN(d.getTime())
    ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d)
    : waarde;
}

function mail(data: Record<string, string>, t: (typeof TEKST)[Taal]): string {
  const veld = (k: keyof typeof VELDEN): string => {
    for (const sleutel of VELDEN[k]) if (data[sleutel]) return kort(data[sleutel]);
    return '';
  };
  const van = veld('van');
  const tot = veld('tot');
  const regels: [string, string][] = [
    [t.festival, veld('festival')],
    [t.plaats, veld('plaats')],
    [t.data, van ? datum(van, t.locale) + (tot && tot !== van ? ` ${t.tot} ${datum(tot, t.locale)}` : '') : ''],
    [t.speeldagen, veld('speeldagen')],
    [t.publiek, veld('publiek')],
    [t.acts, veld('voorstellingen') || t.geenActs],
    [t.decoraties, veld('decoraties')],
  ];
  const overzicht = regels.filter(([, w]) => w).map(([l, w]) => `${l}: ${w}`).join('\n');
  return [t.aanhef(veld('naam')), '', t.dank, '', t.overzicht, '', overzicht, '', t.aanpassen, '', t.groet, '', ONDERTEKENING].join('\n');
}

export const POST: APIRoute = async ({ request }) => {
  if (!tokenKlopt(request.headers.get('authorization'))) return new Response(null, { status: 401 });

  let data: Record<string, string>;
  try {
    const body = (await request.json()) as { form?: string; data?: Record<string, unknown> };
    if (body.form !== 'form-boeken' || !body.data) return new Response(null, { status: 400 });
    data = Object.fromEntries(Object.entries(body.data).map(([k, v]) => [k, String(v ?? '')]));
  } catch {
    return new Response(null, { status: 400 });
  }

  const adres = (VELDEN.email.map((k) => data[k]).find(Boolean) ?? Object.values(data).find((v) => EMAIL.test(v.trim())) ?? '').trim();
  if (!EMAIL.test(adres)) return new Response(null, { status: 422 });
  /* Too many in one day: answer 200 all the same. The request itself reached Douwe; only the copy is skipped. */
  if (!magVersturen(adres.toLowerCase())) return new Response(null, { status: 200 });

  const taal = (['nl', 'en', 'de', 'fr', 'es'].includes(data.Language) ? data.Language : 'nl') as Taal;
  const t = TEKST[taal];
  const smtp = process.env.SMTP_URL;
  if (!smtp) throw new Error('SMTP_URL is not set');

  await nodemailer.createTransport(smtp).sendMail({
    from: { name: 'Circusdrome', address: 'info@circusdrome.nl' },
    to: adres,
    replyTo: 'info@circusdrome.nl',
    subject: t.onderwerp,
    text: mail(data, t),
  });
  return new Response(null, { status: 200 });
};
