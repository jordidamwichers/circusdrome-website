# BEHEER.md: Circusdrome

Het logboek van besluiten per pagina en de technische notities: hosting, formulieren, nieuwsbrief, oude
adressen en databronnen. Verhuisd uit DESIGN.md op 4 december 2026, woordelijk; DESIGN.md gaat sindsdien
alleen over vormgeving. Nieuwe besluiten en technische afspraken komen hier onderaan.

## Logboek vanaf de nieuwe homepage (3 december 2026)

Op 3 december 2026 is de oude homepage verwijderd en is /home-4 naar / verplaatst. Vertaald naar
Engels, Duits, Frans en Spaans (machinevertaling, nog na te kijken). Geen noindex meer.

- **Lampjes op alle rode knoppen** (besluit van Jordi na de jury, 3 december 2026): op /home-4 krijgt
  elke rode knop (`.btn--accent`) een ring lampjes zoals "Boek ons" in de header: gedimd in rust, ieder
  derde lampje loopt rond bij aanwijzen of toetsenbordfocus. Het paginascript tekent de ring op maat van
  de knop (een lampje per ongeveer 14 px). Dit wijkt af van huisstijlregel 2; site-breed doorvoeren
  is een aparte stap (snippet en stijlregel naar alle pagina's).
- **Opening:** kop op `--display-2` (twee regels op een laptop), zodat beide knoppen in het eerste
  scherm staan. Kop en openingstekst komen meteen in beeld, zonder animatie (laadtijd).
- **Film in de opening:** op telefoons, bij databesparing en bij "minder beweging" alleen een stilstaand
  beeld uit de film (`/images/showreel-lus-still.jpg`, poster); de filmloop van 4,5 MB laadt dan niet.
- **Titels in twee niveaus** (3 december 2026): affiche (crème met rode schaduw) alleen voor de opening en
  de lampjesborden; alle sectietitels één kleur crème (`--k-inkt`) zonder schaduw. Geen tweekleurige titels.
- **Ensemble-bord** groter (tot 7rem), maar kleiner dan het slotbord, dat het grootste blijft.
- **Voorstellingskaart** (was WandKaart): de film opent bij aanwijzen als een kijkgat,
  van een vierkantje van ongeveer een centimeter in het midden tot de hele kaart, terwijl het beeld van 1,3
  naar 1 zoomt. Het openen begint traag, zodat het vierkantje te zien is. Bij minder beweging staat de film
  er meteen.
- **/home-nieuw verwijderd** (3 december 2026, op verzoek van Jordi). Terug te halen uit de geschiedenis in sitereal.
- **Wand zonder panorama:** paren die afwisselen, breed + smal en smal + breed; een losse laatste kaart staat
  gecentreerd. Volgorde: `jaar_van_productie` uit EmDash, nieuwste eerst.
- **Opgeruimd na /kermis** (3 december 2026): de componenten Kijkgat, Luik en KermisKraam, de afbeeldingen
  in `public/images/kermis/`, het lettertype Rye en de kermisvariabelen. Alleen `--k-inkt` (affichecrème)
  blijft, in de groep Kleuren: de titels en lichtborden gebruiken hem.
- **Na jury-ronde 3** (3 december 2026):
  - Paginakoppen (H1) op alle pagina's in affichestijl: `.display-title--affiche` (crème met rode schaduw).
  - Pagina-overgang als kijkgat: de nieuwe pagina opent vanuit een vierkantje in het midden, de header
    blijft staan (snippet "Pagina-overgang kijkgat", cross-document View Transitions; zonder steun gewoon laden).
  - Voorstellingskaart: een film die wazig begint, start verderop (lijst `BEGIN` in het script van het
    component; nu Drown the clown op 6 s). Netter is later een veld in EmDash.
  - Homepage: geen vlak achter "Bekijk de voorstellingen", speeldagen over de volle breedte, geen lijn en
    lege strook boven het slotbord.
- **Footer in de kermisstijl** (3 december 2026, hele site): warme donkere grond (`--neutral`) in plaats
  van zwart, bovenaan de golvende tentrand van de header in spiegelbeeld (met dezelfde lichte rand),
  nieuwsbrief zonder kaart met titel in crème, invulvelden als donkere vlakken met een lijn die goud wordt
  bij focus en een gouden vinkje, kolomkoppen als labels met sterretje, links met de gouden lijn.
- **Menu** (3 december 2026): menulinks zonder zijruimte (36 px tussen de items). Onder het woord een rij
  kleine lampjes zoals op "Boek ons": bij aanwijzen springen ze van links naar rechts aan en loopt ieder
  derde lampje; onder de huidige pagina branden ze stil.
- **Slotkop en Ensemble-bord** (3 december 2026): de afsluiter heeft een zichtbare kop in afficheletters
  (crème met rode schaduw, even groot als de kop van de opening), zonder bord of lampjes. Het Ensemble-bord
  blijft een lampjesbord (LichtBord). Het geschilderde uithangbord is geprobeerd en afgewezen.
- **Voorstellingspagina's in lijn met de homepage** (3 december 2026, component ShowDetail): feitenbalk met
  getallen in afficheletters boven een woord (minuten, kijkers tegelijk, leeftijd), die optellen; "Ontdek ook"
  met dezelfde Voorstellingskaarten als de homepage (3/2/1 kolommen, nieuwste eerst); logo groter en scheef;
  minder lege ruimte. Lampjes op alle rode knoppen site-breed (snippet "Lampjes op rode knoppen", stijl in het
  sjabloon). Boekingsblok (BookingForm, ook op contact): titel in crème zonder afbreken, portret van Douwe.
  De velden rondes en minuten per ronde zijn uit EmDash verwijderd en worden nergens meer gebruikt.
- **Over ons in lijn met de homepage** (3 december 2026): titels in crème, overal de warme donkere grond
  (geen zwarte banden of lijnen tussen secties). Waarden zonder nummers en zonder kaarten: een dunne gouden
  lijn boven elke waarde, de naam in crème. Cijfers zoals op de homepage (crème met rode schaduw, gouden lijn,
  optellen), naast elkaar op elk scherm. De tijdlijn (mijlpalen) is eraf gehaald. "Zo werken we" volgt het
  verhaal zonder eigen ruimte bovenaan, zodat er geen dubbele witruimte tussen zit. Vier foto's scheef als afdrukken op een bord (zoals op de
  voorstellingspagina's) in plaats van de collage. Onderaan het component Afsluiter.
- **Afsluiter als component** (3 december 2026, component Afsluiter): de slotsectie van de homepage staat nu
  één keer, op de homepage en op Over ons. De feiten (duur en publiek, van kort tot lang) komen uit de
  stats-rij van de bron Speellijst overzicht (duurMin, duurMax, pubMin, pubMax; Ensemble telt niet mee).
- **Speellijst uit EmDash** (3 december 2026): EmDash weigert soms een paar van de ~800 losse verzoeken voor
  de koppelingen. Zo'n verzoek wordt nu tot vier keer opnieuw gesteld; komen er dan nog koppelingen niet
  binnen, dan gebruikt de build de laatste volledige lijst in plaats van een halve (handmatige aanpassing in
  src/data/sources/emdash-speellijst.js).
- **Over ons: Douwe en Jordi** (3 december 2026): onder "Ons verhaal" staan Douwe (oprichter) en Jordi
  (kunstenaar) elk met het ronde portret met gouden ring (public/images/douwe-portret.jpg en
  jordi-portret.jpg, uit dezelfde foto bij het kanon) en hun eigen twee zinnen, met daaronder over de hele
  breedte de regel over de Circustheaterdagen en Carnivale Groningen. De voorstellingen in het verhaal
  linken naar hun pagina (in elke taal naar de pagina in die taal). De foto bij het verhaal is een afdruk
  zoals de vier foto's verderop.
- **Boekingspagina /boeken, fase 1** (3 december 2026): "Stel je programma samen" in vijf stappen (Acts,
  Decoraties, Waar en wanneer, Jij, Overzicht) met sitereal's eigen formulierstappen (controle per stap).
  Acts en decoraties zijn allebei optioneel. Ensemble staat bovenaan over de volle breedte en telt als vijf
  acts; het is Ensemble of losse acts (met Ensemble aan worden de losse acts grijs en onkiesbaar). Decoraties
  komen uit de verhuurcollectie met prijsindicatie; prijzen van voorstellingen op aanvraag. Naast het formulier
  het crème toegangskaartje "Jouw programma" (acts, speeldagen, decoraties); op tablet en telefoon een balk
  onderin. Onder het formulier "Ze vragen ons terug": de festivals die ons de meeste jaren boekten, berekend in
  de bron Speellijst overzicht (opties en onze eigen Carnivale Groningen tellen niet). Formulier form-boeken
  mailt naar info@circusdrome.nl. Script: snippet "Programma samenstellen". "Boek ons", de homepageknop, de
  afsluiter en de verhuurknoppen gaan naar /boeken; "Offerte aanvragen" op een verhuurkaart vinkt dat item aan
  (data-book-decor). Overal "zo snel mogelijk" in plaats van "binnen twee werkdagen".
- **Eén plek om te boeken** (3 december 2026): het oude boekingsformulier (component BookingForm, op contact en
  onder elke voorstellingspagina) is vervangen door een crème kaartje "Stel je programma samen" met de vier
  stappen en een knop naar /boeken; op een voorstellingspagina "Boek deze voorstelling", met die act al
  aangevinkt. Ook "Boek deze voorstelling" bovenaan de voorstellingspagina gaat naar /boeken. Het oude formulier
  (form-oa321l) en zijn adres zijn weg. Stap 3 en 4 van /boeken heten "Je evenement" en "Je gegevens".
- **Referenties op /boeken** (3 december 2026): "Festivals die ons jaar na jaar terugvragen" toont acht festivals
  die Circusdrome zelf koos (Olala, Tentaculaires (vroeger Fête dans la ville), Noorderzon, Sint Rosa Festival,
  Cir&Co, León vive la Magia, Sinksen, Theater aan Twater). De keuze staat in de bron Speellijst overzicht
  (REFERENTIES); het aantal jaren rekent de bron uit de speellijst uit. Een festival met meerdere namen in EmDash
  telt samen: Tentaculaires = Fête dans la ville + La Rue est à Amiens + Les Tentaculaires + Tentaculaires.
  León vive la Magia telt ook "Festival de Magia" (León) mee: dat is dezelfde, onder een verkeerde naam.
- **Oude voorstellingen op de speellijst** (3 december 2026): voorstellingen die niet meer gespeeld worden
  (Davido's Circustheater, De Clown) en presentaties ("Circusdrome") staan niet als voorstelling in EmDash. Een
  boeking zonder gekoppelde voorstelling krijgt op de speellijst de naam uit haar titel ("Voorstelling –
  Evenement"), als gewone tekst zonder link (GigRow). Ze tellen mee in de cijfers.
- **Boekingsblok op voorstellingspagina's** (3 december 2026, component BookingForm): de kop noemt de voorstelling
  ("Bombardo op jouw festival?"); links het cijfer uit de speellijst, de compacte lijst "Ze vragen ons terug"
  (dezelfde acht festivals als op /boeken, met link en aantal jaren) en Douwe; rechts het crème kaartje met de
  feiten van die voorstelling (duur, kijkers, leeftijd) en de technische fiche, plus de knop naar /boeken.
- **Footer** (3 december 2026): de nieuwsbrief als één smalle band ("Nieuws van de karavaan": velden en knop op
  één rij, op de telefoon onder elkaar met eerst het vinkje en dan de knop), daaronder logo met tagline en
  social-icoontjes en drie kolommen: Circusdrome (Voorstellingen, Speellijst, Over ons, Verhuur), Boeken &
  contact (Boek ons, mail, telefoon, adres), Stichting (Organisatie (ANBI), Pers, Privacyverklaring), en één
  onderste regel (copyright links, terug naar boven rechts). De zwevende social-balk rechts is weg. De pagina
  /speellijst heet overal "Speellijst" (een tussenstap met "Tour" is teruggedraaid); in het Engels "Tour dates",
  Duits "Tourdaten", Frans "Tournée", Spaans "Gira". Nieuwe pagina /privacy (privacyverklaring).
- **Contactpagina** (4 december 2026): een kleiner eerste scherm met "Laten we praten" en meteen Douwe (rond
  portret met gouden ring, mail en telefoon groot en aanklikbaar, postadres als rustige regel), geen grijze
  kaarten meer. Daaronder "Waarmee kunnen we helpen?": drie routes als rijen met een pijl (Een voorstelling
  boeken → /boeken, Decoratie of tenten huren → /verhuur, Pers en media → /pers). Het boekingsblok staat niet
  meer op de contactpagina, alleen nog op de voorstellingspagina's.
- **404** (4 december 2026): pagina "niet-gevonden" is de foutpagina (site.notFound): "De karavaan is
  doorgetrokken" over de karavaanfoto, met een Engelse regel en knoppen naar homepage, voorstellingen en
  speellijst. De privacyverklaring staat als privacypagina in site.legal.
- **Hosting: xCloud, Node.js** (4 december 2026): de site draait op xCloud als Node.js-site (SSR Node process)
  met @astrojs/node (standalone): de pagina's zijn vooraf gebouwd, alleen het formulier (/api/forms/form-boeken)
  draait op de server. Start: `npm run start` (node ./dist/server/entry.mjs), poort via PORT. Het formulier
  mailt via SMTP (nodemailer); de inloggegevens staan als SMTP_URL in de omgeving van de site in xCloud, nooit
  in de repo. Bij het bouwen is EMDASH_TOKEN nodig (of SITEREAL_ALLOW_SNAPSHOT=1 om met de laatste snapshot te
  bouwen). Cloudflare (adapter, wrangler) is eruit.
  Push deploy staat aan (GitHub-webhook) en een cron job in xCloud start elke nacht om 04:00 (Amsterdam) een
  deploy, zodat nieuwe boekingen uit EmDash op de speellijst komen. Formuliermail via xCloud Managed Email:
  SMTP_URL met smtp:// op poort 587.
- **Oude WordPress-adressen** (4 december 2026): de adressen uit de sitemap van de oude site (/acts/…, /tour,
  /offerte-aanvragen, /verhuur/<item>, /product-categorie/…, winkelwagen en afrekenen) sturen met een 301 door
  naar hun nieuwe plek; verhuuritems gaan naar hun categorie op /verhuur (#tenten, #woonwagens, #entrees,
  #decors, #overig). Ze staan in `redirects` in astro.config.mjs, niet in sitereal: sitereal schrijft
  doorverwijzingen alleen in de .htaccess van een statische export. Het site-adres is https://circusdrome.nl/.
  Oude taaladressen (?lang=de achter elk adres) vangt server.mjs af, het startbestand dat xCloud draait (node
  server.mjs, vóór Astro's eigen server): 301 naar dezelfde pagina in die taal, opgezocht via de hreflang-links
  van de Nederlandse pagina (vertaalde voorstellingen hebben eigen slugs, bijv. showtime-2), anders naar de
  Nederlandse pagina (/organisatie). De lijst oude adressen staat in redirects.mjs.
- **Bevestigingsmail aan de aanvrager** (4 december 2026): het formulier form-boeken heeft naast de mail aan
  info@ een webhook-actie ("bevestiging-aanvrager") naar /api/bevestiging (src/pages/api/bevestiging.ts, eigen
  code). Die stuurt de aanvrager een korte bedankmail met een overzicht van de aanvraag (festival, plaats, data,
  speeldagen, publiek, acts, decoraties) in de taal van de pagina (nl, en, de, fr, es), afzender
  info@circusdrome.nl, via dezelfde SMTP_URL. Beveiligd met BEVESTIGING_TOKEN (in de .env van de site in
  xCloud); het vrije berichtveld wordt niet herhaald en één adres krijgt hooguit drie bevestigingen per dag.
  Mislukt de bevestiging, dan komt de aanvraag nog steeds bij Douwe aan.
- **Voorstellingenpagina** (4 december 2026): /voorstellingen heeft dezelfde wand als de homepage (component
  Voorstellingenwand: kaarten in afwisselend brede en smalle paren, het Ensemble-lichtbord ertussen, nieuwste
  productie eerst) en eindigt met het boekingsblok (Afsluiter). De stijlen van de wand (.voorstellingswand,
  .bundel) staan in de globale stylesheet, omdat de kaarten een eigen component zijn. ShowCard wordt nergens meer
  gebruikt.
- **Deploys zonder gat** (4 december 2026): xCloud bouwt in dist-nieuw en wisselt die pas na een geslaagde build
  om met dist (bouwcommando in xCloud). Zo staan de pagina's tijdens een deploy gewoon klaar, en blijft bij een
  mislukte build de vorige versie draaien. Foutantwoorden (404, 500) krijgen van server.mjs "cache-control:
  no-store", zodat de Cloudflare-cacheregel voor circusdrome.nl nooit een tijdelijke 404 vasthoudt.
- **Nieuwsbrief en Mailchimp** (4 december 2026): het aanmeldformulier vraagt de aanhef (verplicht in Mailchimp als
  "Geslacht", MERGE8; de keuzes zijn vertaald, de waarden blijven Vrouw, Man en Anders). Het formulier post naar
  /api/nieuwsbrief. De site doet de dubbele opt-in zelf, omdat Mailchimp zijn bevestigingsmail altijd in de
  standaardtaal (Nederlands) stuurt: een bevestigingsmail van Circusdrome in de taal van de pagina (via SMTP_URL), met
  een ondertekende link (sleutel afgeleid van BEVESTIGING_TOKEN, een week geldig). De link landt op de homepage in die
  taal; het script van het formulier bevestigt daar met een POST, zodat mailfilters die links openen niemand inschrijven.
  Pas dan komt het contact in Mailchimp: ingeschreven, met contacttaal (Spaans als es_ES, Spanje), aanhef, toestemming
  en de tijden en IP's van aanmelding en bevestiging. Wie al ingeschreven is, krijgt geen mail en de melding "je staat
  al op de lijst". Code: src/lib/nieuwsbrief.ts, src/pages/api/nieuwsbrief.ts en src/pages/api/nieuwsbrief/bevestig.ts.
  Nodig: MAILCHIMP_API_KEY in de .env van de site in xCloud.
- **Speeldagen op voorstellingspagina's** (4 december 2026): tussen de foto's en "Ontdek ook" staat een blok met de
  eerstvolgende drie speeldagen van die voorstelling (dezelfde rijen als de speellijst, GigRow) en een link naar de hele
  speellijst. Heeft een voorstelling niets gepland, dan heet het blok "Onlangs gespeeld" en toont het de laatste drie
  gespeelde data (zonder opties). Koppeling per taal via showId in de bron Speellijst overzicht (het id van de
  Nederlandse voorstelling, translationGroup), zodat ook vertaalde slugs (showtime-2) kloppen.
- **Nieuwsbriefarchief per taal** (4 december 2026): de nieuwsbriefpagina (een EmDash-pagina, component PageDetail)
  toont onder "Eerdere nieuwsbrieven" de verzonden Mailchimp-campagnes uit de map van die taal, nieuwste eerst, elk met
  datum en onderwerp en een link naar de webversie. De bron Nieuwsbrieven haalt ze bij het bouwen op via de Mailchimp-
  API en herkent de taalmappen aan hun naam (Nederlands, Duits, Frans, Engels, Spaans). Zonder sleutel of antwoord:
  een link naar het hele Mailchimp-archief. Nieuwe nieuwsbrieven verschijnen na de volgende deploy (uiterlijk 04:00).
  De link "Eerdere nieuwsbrieven" bij het aanmeldformulier gaat naar dit archief in de taal van de pagina.
