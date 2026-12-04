---
name: Circusdrome
description: Reizend paradetheater uit Groningen; verwondering op de vierkante centimeter.
colors:
  bordrood: "#b42428"
  bordrood-diep: "#911d20"
  lampgoud: "#e9c46a"
  affichecreme: "#f1ebbf"
  nachtzwart: "#0b0b0d"
  diepzwart: "#000000"
  wit: "#ffffff"
typography:
  display:
    fontFamily: "Bebas Neue, sans-serif"
    fontSize: "clamp(4.5rem, 2.4rem + 9vw, 10rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Bebas Neue, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.8vw, 4rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.02em"
  title:
    fontFamily: "Bebas Neue, sans-serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.4vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.02em"
  body:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1rem, 0.956rem + 0.188vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.2rem, 1.127rem + 0.31vw, 1.406rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-monospace, SF Mono, JetBrains Mono, Menlo, monospace"
    fontSize: "clamp(0.694rem, 0.685rem + 0.038vw, 0.72rem)"
    fontWeight: 400
    letterSpacing: "0.22em"
  nav:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(0.833rem, 0.81rem + 0.1vw, 0.9rem)"
    fontWeight: 500
    letterSpacing: "0.14em"
rounded:
  s: "4px"
  m: "8px"
  l: "16px"
  pil: "999px"
spacing:
  xs: "clamp(0.444rem, 0.366rem + 0.334vw, 0.667rem)"
  s: "clamp(0.667rem, 0.549rem + 0.501vw, 1rem)"
  m: "clamp(1rem, 0.824rem + 0.751vw, 1.5rem)"
  l: "clamp(1.5rem, 1.236rem + 1.127vw, 2.25rem)"
  xl: "clamp(2.25rem, 1.854rem + 1.69vw, 3.375rem)"
  sectie-m: "clamp(3rem, 2.296rem + 3.005vw, 5rem)"
  sectie-l: "clamp(4.5rem, 3.444rem + 4.507vw, 7.5rem)"
  sectie-xl: "clamp(6.75rem, 5.165rem + 6.761vw, 11.25rem)"
components:
  knop-hoofd:
    backgroundColor: "{colors.bordrood}"
    textColor: "{colors.wit}"
    rounded: "{rounded.pil}"
    padding: "0.9em 1.6em"
  knop-hoofd-hover:
    backgroundColor: "{colors.bordrood-diep}"
    textColor: "{colors.wit}"
  knop-tekst:
    textColor: "{colors.wit}"
    padding: "0.65em 0"
  toegangskaartje:
    backgroundColor: "{colors.affichecreme}"
    textColor: "{colors.nachtzwart}"
    rounded: "{rounded.l}"
    padding: "36px"
  voorstellingskaart:
    backgroundColor: "{colors.nachtzwart}"
    textColor: "{colors.wit}"
    rounded: "{rounded.m}"
  invoerveld:
    backgroundColor: "rgba(255, 255, 255, 0.1)"
    textColor: "{colors.wit}"
    rounded: "4px 4px 0 0"
    padding: "0.6em 0.9em"
  label-plaatje:
    backgroundColor: "rgba(0, 0, 0, 0.62)"
    textColor: "rgba(255, 255, 255, 0.8)"
    rounded: "{rounded.s}"
    padding: "0.4em 0.75em"
---

# Design System: Circusdrome

## Overview

**Creative North Star: "Het theater bij nacht"**

Circusdrome speelt kleine voorstellingen voor tien tot vijfenveertig mensen tegelijk, in eigen
wagens, op festivals bij avond. De site is dat moment: een warm donker plein waarop een
theaterfront aangaat. Nachtzwart is de grond, de woorden staan er als crème afficheletters met een
rode geschilderde schaduw, en het licht komt van kleine gouden gloeilampjes die aangaan wanneer je
iets aanwijst of wanneer een bord in beeld komt. Rood is het bord van het logo: het draagt de
hoofdactie en verder bijna niets.

De dichtheid is die van een affiche, niet van een catalogus: grote smalle koppen, veel donkere
ruimte, foto's en filmlussen die het werk laten zien. Beweging is ambachtelijk en kort: lampjes
springen aan in stappen, een film opent zich vanuit een klein vierkant (het kijkgat, naar hun eigen
slogan "verwondering op de vierkante centimeter"), foto's hangen een fractie scheef als afdrukken op
een bord. Niets glijdt eindeloos of zweeft decoratief.

Afgewezen in de bouw: een donkere site met video en een oranje knop (generiek), een gecentreerde
kop boven een kleurverloop, drie gelijke kaarten, genummerde labels ("01 —"), een panorama-galerij,
tweekleurige titels en een geschilderd uithangbord als slotkop.

**Key Characteristics:**
- Nachtzwarte grond over de hele site, geen witte of grijze banden tussen secties.
- Affichetitels in Bebas Neue, crème, de belangrijkste met een rode geschilderde schaduw.
- Gouden gloeilampjes als signatuur: op lichtborden, onder het menu en rond elke rode knop.
- Eén rode hoofdknop per scherm, als pil, magnetisch naar de muis.
- Foto's als afdrukken (scheef, diepe schaduw) en films die openen als een kijkgat.

## Colors

Een palet uit het logo en een verlichte theatergevel bij nacht: zwart, crème, bordrood en lampgoud.

### Primary
- **Bordrood** (#b42428): het rode bord van het logo. Alleen als vlak: de hoofdknoppen, de rode
  geschilderde schaduw onder affichetitels, de dunne rand van een lichtbord, de rode gloed rond
  "Boek ons". In sitereal staan primary en accent allebei op dit rood; de site gebruikt `--accent`.
- **Diep bordrood** (#911d20): het rood van een hoofdknop onder de muis.

### Secondary
- **Lampgoud** (#e9c46a): het licht. Brandende lampjes (`--lamp-aan`) en hun gloed (`--lamp-gloed`),
  het sterretje voor elk label, dunne lijnen boven waarden en cijfers, de streep onder tekstknoppen,
  de focusrand en gewone links (`--focus-color`, `--link-color`).

### Tertiary
- **Affichecrème** (#f1ebbf, variabele `--k-inkt`): de letters van het logo. Alle titels, de
  cijfers, het toegangskaartje op /boeken en, op halve sterkte, de lampjes die uit zijn
  (`--lamp-uit`, `--lamp-uit-hover` bij aanwijzen).

### Neutral
- **Nachtzwart** (#0b0b0d): de grond van elke sectie, de header en de footer (`--neutral`, en ook
  `--base`).
- **Diepzwart** (#000000): achter films en grote foto's in de opening van een pagina, en voor
  schaduwen en scrims.
- **Wit** (#ffffff): lopende tekst, in stappen van transparantie: 80% voor tekst, 60 tot 70% voor
  bijzaken, 10% voor haarlijnen tussen rijen.

### Named Rules
**The Lamplicht Rule.** Goud is licht, geen vlak. Het staat op lampjes, lijntjes, sterretjes en
focusranden; nooit als achtergrond achter tekst.

**The Bordrood Rule.** Rood is een vlak, nooit kleine tekst op zwart (contrast 3:1). Eén rode
hoofdactie per scherm.

**The Lampkleuren Rule.** Elk lampje op de site leest zijn kleur uit `--lamp-aan`, `--lamp-gloed`,
`--lamp-uit` en `--lamp-uit-hover` in de globale stijlen. Pas de kleur daar aan, nooit per onderdeel.

## Typography

**Display Font:** Bebas Neue (met sans-serif)
**Body Font:** Bricolage Grotesque (met sans-serif)
**Label/Mono Font:** het systeem-monospace (ui-monospace, SF Mono, JetBrains Mono, Menlo)

**Character:** een smalle affichekapitaal die luid mag zijn, naast een warme, licht eigenzinnige
grotesk die rustig leest. De monospace is klein en technisch, alleen voor labels en datums.

### Hierarchy
- **Display** (400, `--display-1`: 4,5 tot 10rem, regelhoogte 0,95): de paginakop (H1) en de slotkop,
  in hoofdletters, crème met rode geschilderde schaduw (`.display-title--affiche`). Op de homepage
  `--display-2` zodat beide knoppen in het eerste scherm passen.
- **Headline** (400, `--display-2` en `--display-3`: 2,25 tot 6rem): sectietitels in één kleur crème,
  zonder schaduw; ook de feitencijfers (die wel met schaduw).
- **Title** (400, `--display-4` en `--display-5`: 1,4 tot 2,75rem): namen op voorstellingskaarten en
  waarden in lijsten.
- **Lead** (400, `--text-l` en `--text-xl`): openingsalinea's en de pitch van een voorstelling.
- **Body** (400, `--text-m`: 16 tot 18px, regelhoogte 1,6): lopende tekst in wit 80%, maximaal
  ongeveer 46rem breed.
- **Label** (400, `--text-xs`, spatiëring 0,22em, hoofdletters): labels boven secties (`.eyebrow`),
  datums en kolomkoppen in de footer.
- **Nav** (500, `--text-s`, spatiëring 0,14em, hoofdletters): het hoofdmenu, wit 70%, wit bij
  aanwijzen en op de huidige pagina.

### Named Rules
**The Eén Gewicht Rule.** Bebas Neue heeft één gewicht (400). Nooit vet zetten: de browser maakt er
dan een nep-vet van.

**The Twee Niveaus Rule.** Affiche (crème met rode schaduw) alleen voor paginakoppen, de slotkop,
cijfers en lichtborden. Alle andere titels één kleur crème. Nooit tweekleurige titels.

**The Label Rule.** Een label is alleen het woord ("Onderweg"), nooit een nummer ervoor. Er staat
altijd een gouden sterretje voor, een paar graden scheef.

## Layout

Een inhoudsbreedte van 80rem met zijruimte `clamp(1rem, 4vw, 2.5rem)`; foto's en films in de opening
van een pagina gaan tot de rand. Secties krijgen hun eigen ruimte uit de sectieschaal (3 tot 11rem)
en wisselen bewust van ritme: een opening als affiche, dan een wand, dan feiten, dan een afsluiter.

De voorstellingenwand staat op een raster van 12 kolommen: paren die afwisselen, breed (7) naast smal
(5) en smal naast breed; een losse laatste kaart staat gecentreerd (8 kolommen). Het smalle paar
bepaalt de hoogte (4:5), het brede rekt mee. Ensemble onderbreekt de wand als een lichtbord over de
volle breedte.

Breekpunten zoals ze in de code staan: onder 48rem wordt de wand één kolom, onder 56rem worden
rasters van drie twee kolommen, onder 1000px klapt het menu in, onder 30rem verdwijnt "Boek ons" uit
de balk (hij staat dan onderaan het uitgeklapte menu). Tikdoelen zijn minstens 44px.

## Elevation & Depth

Plat op een donkere grond: diepte komt van licht, niet van lagen kaarten. Drie middelen:

### Shadow Vocabulary
- **Afdruk** (`box-shadow: 0 0.75rem 2rem rgba(0, 0, 0, 0.6)`): foto's die als afdruk op een bord
  hangen (voorstellingspagina's, Over ons, pers).
- **Kaartje** (`box-shadow: 0 1.2rem 2.5rem rgba(0, 0, 0, 0.6)`): het crème toegangskaartje op /boeken
  en in het boekingsblok.
- **Gloed** (`box-shadow: 0 0 1.5rem color-mix(in srgb, #b42428 55%, transparent)`): rond "Boek ons"
  bij aanwijzen; daarnaast de gouden `drop-shadow` rond brandende lampjes.

Labels over foto's en film krijgen een donker plaatje met een lichte vervaging (`backdrop-filter:
blur(6px)`), zodat ze over het helderste beeld leesbaar blijven. Filmgrein ligt stil over de hele
pagina op 4%.

### Named Rules
**The Licht-Is-Diepte Rule.** Een kaart wordt niet opgetild met een schaduw om aanwijsbaar te lijken;
hij licht op (de foto wordt helder, de film opent, lampjes gaan aan).

## Shapes

Licht afgeronde rechthoeken: kaarten en foto-vlakken 8px (`--radius-m`), het toegangskaartje 16px
(`--radius-l`), labelplaatjes 4px (`--radius-s`). Knoppen zijn pillen (999px). Invoervelden zijn
alleen bovenaan afgerond (4px 4px 0 0), met een lijn onderaan die goud wordt bij focus.

Terugkerende vormen: de golvende rand van een tentdoek onder de header en, in spiegelbeeld, boven de
footer; ronde portretten met een gouden ring (Douwe, Jordi); het logo een paar graden scheef dat
langzaam zwaait; foto's als afdrukken tussen -1,5 en 2,2 graden scheef die rechttrekken onder de
muis; het kijkgat, een vierkantje van ongeveer een centimeter waaruit films en pagina's opengaan.

## Components

### Buttons
Twee soorten, nergens een derde.
- **Shape:** pil (999px).
- **Hoofdknop:** bordrood vlak, witte tekst in Bricolage 600 (in de header in monospace hoofdletters),
  `data-magnetic`: hij buigt licht mee naar de muis. Rondom een ring kleine lampjes (snippet "Lampjes
  op rode knoppen"): uit in crème op halve sterkte, bij aanwijzen of toetsenbordfocus loopt ieder derde
  lampje rond in goud.
- **Hover / Focus:** diep bordrood, lampjes lopen, gouden focusrand van 2px met 2px ruimte.
- **Tekstknop:** `.btn.btn--white.btn--text.onderlijn`, witte tekst met een kort gouden streepje
  eronder dat bij aanwijzen of focus doortekent onder het hele label. Geen omlijnde pillen.

### Cards / Containers
- **Voorstellingskaart:** foto (4:5, of breed in de wand), 8px hoeken, onderaan een donker verloop met
  het label op een plaatje, de naam in Bebas en duur en publiek klein. Gedimd in rust; bij aanwijzen,
  focus of (op touch) in beeld wordt de foto helder, zoomt ze een fractie in en opent de filmlus als een
  kijkgat vanuit een vierkantje in het midden.
- **Toegangskaartje:** crème vlak (16px hoeken, 36px binnenruimte, schaduw "Kaartje") met donkere tekst:
  "Jouw programma" op /boeken en de feiten van een voorstelling in het boekingsblok.
- **Afdruk:** een foto zonder kaart eromheen, scheef, met schaduw "Afdruk" en een kleine monospace
  onderschrift.

### Inputs / Fields
- **Style:** donker vlak (wit 10%, in de footer zwart 30%), dunne lijn wit 30%, alleen bovenaan
  afgerond, tekst wit.
- **Focus:** de lijn wordt goud; selectievakjes krijgen een gouden vinkje.

### Navigation
- **Style:** een balk die over de opening zweeft, met het grote scheve logo links dat bij scrollen
  kleiner wordt, het menu in Nav-letters, de taalkeuze en rechts "Boek ons" (hoofdknop met eigen
  lampjesring en rode gloed). Onder de balk de golvende tentrand.
- **States:** onder het aangewezen woord springen kleine lampjes van links naar rechts aan en loopt
  ieder derde in goud; onder de huidige pagina branden ze stil.
- **Mobiel:** onder 1000px een menuknop met een paneel over het hele scherm, grote links en "Boek ons"
  onderaan.

### Lichtbord (signature)
Een woord in crème afficheletters met rode schaduw, in een lijst van kleine lampjes die het script
strak om de langste regel tekent, met een dunne rode rand. Uit: crème lampjes op halve sterkte. Komt
het bord midden in beeld, dan springen de lampjes van links naar rechts aan en loopt ieder derde rond
in goud. Het bord is decoratie (aria-hidden); de kop ernaast draagt dezelfde woorden als tekst.
Gebruikt voor Ensemble in de wand.

### Label (eyebrow)
Monospace hoofdletters met een gouden vijfpuntig sterretje ervoor (1,5 keer de letterhoogte), per
label een eigen hoek tussen 6 en 24 graden en een eigen moment om te twinkelen. Op foto of film een
donker plaatje erachter (`.eyebrow--plaat`).

### Speellijstrij
Een rij per speeldag over de volle breedte, gescheiden door haarlijnen (wit 10%): datum, voorstelling
(link), evenement met plaats en vlag. Opties staan er als "Voorlopig" bij. Dezelfde rij staat op de
speellijst en onder elke voorstellingspagina.

### Feitencijfers
Een getal in afficheletters (crème met rode schaduw, `--display-2`) boven een klein woord, met een
dunne gouden lijn ernaast of erboven. Telt eenmalig op van 0 als het in beeld komt.

## Do's and Don'ts

### Do:
- **Do** zet elke sectie op nachtzwart (#0b0b0d); diepzwart alleen achter films en grote foto's.
- **Do** gebruik voor elke rode hoofdactie `.btn.btn--accent.btn--pill` met `data-magnetic`, zodat hij
  vanzelf zijn lampjesring krijgt.
- **Do** laat hovers op kleur, rand, achtergrond en schaduw duren `var(--hover-duur) ease` (180ms), en
  kleine hoverbewegingen `var(--hover-beweging) var(--motion-ease)` (260ms). `--motion-duration`
  (700ms) is alleen voor het binnenkomen bij scrollen.
- **Do** houd scroll-reveals op 16px afstand en een stagger van 50 tot 80ms.
- **Do** zet beweging onder aanwijzen binnen `@media (hover: hover) and (pointer: fine)`; focus en
  `.is-open` (touch) blijven erbuiten.
- **Do** dim of verhelder met een laag die van `opacity` verandert, en laat bij "minder beweging"
  alles meteen staan (lampjes branden, niets loopt).
- **Do** open dingen vanuit een klein vierkant (kijkgat): de kaartfilm in ongeveer 0,6s en dicht in
  0,25s, de pagina-overgang in 0,45s met een sterke ease-out.

### Don't:
- **Don't** gebruik rood als kleine tekst op zwart, of goud als vlak achter tekst.
- **Don't** zet een nummer voor een label, of een label zonder sterretje.
- **Don't** maak drie gelijke kaarten naast elkaar of een horizontale panorama-galerij; de wand werkt
  in afwisselend brede en smalle paren.
- **Don't** maak titels tweekleurig of zet Bebas Neue vet.
- **Don't** gebruik `filter` in animaties of overgangen, blur op scrollende beelden of eindeloze
  animaties op `background-position`.
- **Don't** geef lampjes een eigen kleur per onderdeel; ze lezen allemaal de lampvariabelen.
- **Don't** zet een omlijnde of witte pil als tweede knop; de tweede knop is de tekstknop met de gouden
  streep.
