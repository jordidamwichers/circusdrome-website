# DESIGN.md: Circusdrome

## Huisstijl (site-breed, vastgelegd 2 december 2026)

Vijf regels, zodat stijlkeuzes niet meer door elkaar lopen.

1. **Lettertypen.** Koppen in Bebas Neue (`.display-title`), tekst in Bricolage Grotesque.
   Monospace alleen voor het menu en kleine labels (`.eyebrow`, datums, badges). Rye (van de
   proefpagina /kermis) is op 3 december 2026 opgeruimd.
2. **Hoofdknop: de rode pil, magnetisch.** Elke rode hoofdactie is `.btn.btn--accent.btn--pill`
   met `data-magnetic`: hij buigt licht mee naar de muis (snippet "Magnetic buttons" plus de
   gedeelde regel `[data-magnetic]` in de globale stijlen). Alleen "Boek ons" rechtsboven heeft
   daarnaast de rand van kermislampjes; dat is de signatuur van de site. Kaartje en lampjes op
   andere knoppen zijn vervallen.
3. **Tweede knop: tekst met een gouden lijn.** `.btn.btn--white.btn--text.onderlijn`: gewone
   tekst met een kort gouden streepje eronder dat bij aanwijzen of focus doortekent onder het
   hele label. Geen witte omlijnde pillen meer.
4. **Labels zonder nummers.** `.eyebrow` met alleen het woord ("Onderweg"), geen "01 —". Ervoor staat een
   gouden vijfpuntig sterretje (1,5 × de letterhoogte), per label een paar graden scheef en af en toe
   schitterend, elk op een eigen moment (snippet "Sterren scheef"; stil bij minder beweging). Op een
   foto of film krijgt het label een donker plaatje: `.eyebrow--plaat`.
5. **Hoeken.** Kaarten en foto's licht afgerond (`--radius-m`); knoppen als kaartje.

**Kleuren.** Accent is bordrood `#b42428` (uit het logo) voor vlakken: knoppen, labels met
witte tekst, kalenderblokjes. Secondary is lampgoud `#e9c46a` voor kleine dingen op donker:
focusranden, onderstrepingen, lijntjes, hover-kleur van links. Rood nooit als kleine tekst op
zwart (3:1); goud nooit als vlak achter tekst.

**Kleurrollen in sitereal (opgeruimd 4 december 2026).** Primary is hetzelfde rood als accent
(`#b42428`, de huisstijlkleur in de instellingen), base is het zwart van de site (`#0b0b0d`). De
focusrand en gewone links zijn goud via `:root` in de globale stijlen (`--focus-color`, `--link-color`),
want rood valt op zwart te weinig op. De site zelf gebruikt accent, secondary, neutral, white en de
variabele Affichecrème (`--k-inkt`).

**Beweging (na de animatiereview van 4 december 2026).**
- Hover op kleur, rand, achtergrond, schaduw: `var(--hover-duur) ease` (180ms). Kleine hoverbewegingen
  (pijltjes, scheve foto's die rechttrekken): `var(--hover-beweging) var(--motion-ease)` (260ms). Niet
  `--motion-duration` (700ms): die is voor het binnenkomen bij scrollen.
- Scroll-reveals: 16px afstand, stagger 50–80ms (designsysteem); geen eigen stagger boven 80ms.
- Bewegen bij aanwijzen alleen binnen `@media (hover: hover) and (pointer: fine)`; focus en `.is-open`
  (aanraakschermen) erbuiten.
- Geen `filter` in animaties of overgangen (repaint): dimmen met een laag die van opacity verandert,
  geen blur op scrollende hero's. Geen eindeloze animatie op `background-position`.
- Pagina-overgang (kijkgat) 0.45s, sterke ease-out. Film in een kaart: opent in ~0.6s, sluit in 0.25s.
- De magnetische knop krijgt `translate` direct op de knop (snippet), geen variabele op de ouder.

---

# /kermis (proefpagina voor een nieuwe homepage; verwijderd op 3 december 2026, dit blijft als achtergrond)

Dit document hoort bij de proefpagina `/kermis`. De rest van de site volgt voorlopig gewoon het
ontwerpsysteem van sitereal. Op `/kermis` wijken we bewust af (eigen palet, eigen beweging met
GSAP); dat is met Jordi afgesproken op 1 december 2026. Bevalt het, dan beslissen we later of
het site-breed wordt.

## 0. Brief

- **Wie:** Circusdrome, reizend paradetheater uit Groningen, sinds 2008 op pad. Gezicht: Douwe van
  Oven en Jordi Damwichers, met een vaste kring gastacteurs.
- **Wat:** kleine voorstellingen in eigen wagens en kramen, elk een "wereldwonder": Morna (het
  kleinste levende wezen, 20 cm, in een vissenkom), Bombardo (de levende kanonskogel),
  Metamorfoso (Ludmilla wordt een gorilla), Levita (het zwevende meisje), Maharadja, Homo
  Vitalis, La Fuente del Amor, Drown the clown, Showtime, De sleutel van het circus, Ensemble.
  Vaak gepresenteerd door het personage Davido Drome.
- **Schaal:** 10 tot 45 toeschouwers per voorstelling, 5 tot 15 minuten, 3 tot 4 rondes per dag.
  Hun eigen slogan: *verwondering op de vierkante centimeter*.
- **Publiek:** festivalprogrammeurs (boeken), daarna festivalbezoekers (waar staan ze), pers.
- **Taak van de pagina:** geboekt worden. Binnen 3 seconden: wie dit is, wat ze doen, waar je
  boekt.
- **Materiaal dat er is:** per voorstelling foto's, een logo, een videolus en een trailer
  (EmDash); de showreel; de verlichte Bombardo-gevel bij avond; het logo (tentnok, rood bord,
  crème Tuscan-letters).
- **Aannames:** de teksten op de proefpagina zijn van mij en gemarkeerd als voorlopig; echte
  paradetaal van Douwe vervangt ze.

## 1. Concepten

| | A. Het kijkgat | B. Het wonderkabinet | C. De kermisstraat |
|---|---|---|---|
| Gebied | hun eigen slogan (naam/identiteit) | hoe ze werken (Davido Drome toont wonderen) | plaats (de festivalstraat) |
| Idee | Verwondering op de vierkante centimeter, letterlijk: je ziet hun wereld eerst door een vierkant gaatje van precies 1 cm², en wie dichterbij komt krijgt meer te zien | De site is de collectie van Davido Drome: elk wonder een object met museumlabel, en een loep laat het levend zien | Je loopt langs de kramen; elke gevel wordt wakker als je passeert |
| Anker | de slogan, en het feit dat hun publiek per voorstelling 10 tot 45 mensen is: dichtbij, klein, intiem | het personage Davido Drome en de "wereldwonderen" | de wagens en gevels op festivals |
| Layout | zwart vlak met één vierkante opening; daarna een wand van gesloten luiken, elk met een kijkgat | vitrines en labels in een raster | horizontale straat van gevels |
| Bewegingswerkwoord | gluren, dan openzwaaien | uitlichten | voorbijlopen |
| Signatuur | het kijkgat groeit bij het scrollen van 1 cm² (ware grootte) tot het hele scherm | de loep over de vitrine | doek en lampjes bij elke kraam |
| Screenshot | een zwart scherm met één gaatje van een vierkante centimeter waarin Morna in haar vissenkom zwemt, met eronder "1 cm², ware grootte" | een vitrine met handgeschreven label | een rij verlichte gevels bij nacht |
| Swaptest | een andere goochelaar heeft deze slogan niet: blijft bij Circusdrome | een rariteitenkabinet past bij elk freakshow-thema | elke kermis of circus kan dit |
| O / F / Fe / P | **5 / 5 / 4 / 1** | 4 / 4 / 4 / 3 | 3 / 5 / 4 / 4 |

**Keuze: A, het kijkgat.** Het is het enige concept dat uit hun eigen woorden komt, en het
bepaalt alles: de opening is de layout, de beweging, de hover, de boekingsknop en de 404.
Van C nemen we de gevels mee als beeldmateriaal achter de luiken; van B de labels met echte
gegevens (duur, publiek, rondes) onder elk luik.

Een kanttekening bij C: een horizontale galerij als enige idee staat op de lijst van dingen die
de skill afraadt. Daarom is de straat geen structuur meer, maar een decor.

## Concept Card

```
Idee:          Verwondering op de vierkante centimeter: je ziet hun wereld eerst door een
               vierkant kijkgat van 1 cm², en wie dichterbij komt krijgt meer te zien.
Metafoor:      het kijkgat in het luik van een kermiskraam (peepshow, kijkkast).
Signatuur:     het kijkgat van precies 1 cm² op het scherm (37,8 px) groeit bij het scrollen tot
               het hele scherm vult en de showreel vrijgeeft (gepinde sectie, clip-path inset,
               één driver: scrollvoortgang 0 tot 1). In rust ademt het gaatje een paar pixels
               en volgt het de muis een beetje: iemand gluurt terug.
Emotie:        nieuwsgierigheid. Eerst "wat is dat?", dan "o, zo groot".
Werkwoord:     gluren, dan openzwaaien. Dingen openen zich vanuit een klein vierkant, nooit
               door te faden.
Screenshot:    zwart scherm, één verlicht vierkantje, "1 cm² · ware grootte".
```

## 2. Art direction

### Palet (uit het logo en de kraam bij nacht)

| Rol | Naam | Hex | Bron |
|---|---|---|---|
| ground | nachtzwart | `#0c0a09` | het binnenste van een kraam; warm, niet blauw |
| ink | affichecrème | `#f1ebbf` | de letters van het logo |
| muted | vergeeld | `#b8b18c` | crème bij lamplicht; AA op ground (9,1:1) |
| line | crème 14% | `rgba(241,235,191,.14)` | haarlijnen, randen van luiken |
| accent | bordrood | `#b42428` | het bord van het logo; alleen als vlak (knop, doek), nooit als tekst op zwart |
| light | lampgoud | `#e9c46a` | gloeilampen, focusring, het kijkgat zelf |

Crème op bordrood haalt 5,4:1, dus de boekingsknop is rood met crème tekst. Daarmee is het
contrastprobleem van het huidige oranje weg.

### Typografie

- **Display (beeld):** Rye (Google, OFL), een Tuscan-houtletter zoals op circusaffiches en in
  het logo. Alleen voor de namen van de wonderen en één regel per scherm; nooit voor lopende
  tekst.
- **Tekst en grote uitspraken:** Bricolage Grotesque (al op de site). Groot gezet met optische
  grootte en strakke spatiëring voor uitspraken, normaal voor tekst.
- Geen monospace-labels en geen eyebrow boven elke kop (allebei generieke tells). Labels zijn
  klein kapitaal van Bricolage en dragen echte informatie (duur, publiek, 1 cm²).
- Schaal: `--t-mega clamp(3.5rem, 1rem + 11vw, 12rem)`, `--t-xl`, `--t-l`, `--t-m`, tekst 17 px.

### Raster en ritme

12 kolommen, drie lijnen waar alles aan hangt (kolom 1, 5 en 9). Sectieruimte wisselt bewust:
hero is één gepinde viewport, de wand ademt ruim, de feiten zitten krap.

### Vorm

Eén regel: **vierkant**. Geen afgeronde hoeken, behalve de knop (een kaartje: afgeronde
inkepingen). Het kijkgat is altijd een vierkant.

### Beweging

Eén easing (`expo.out`-achtig, `cubic-bezier(.16,1,.3,1)`), één klok (GSAP-ticker). Groot
beweegt traag (900 ms), klein snel (250 ms). Openen gebeurt altijd met een clip-path vanuit een
vierkantje.

### Compositie

```
1. HET KIJKGAT (scene, gepind, 250vh scroll)
┌──────────────────────────────────────────┐
│                                          │  nachtzwart
│                   ▪  ← 1 cm², showreel   │
│                 1 cm² · ware grootte     │
│                                          │
│ Verwondering op de          Boek ons ▸   │  Rye + Bricolage, onderin
│ vierkante centimeter                     │
└──────────────────────────────────────────┘
scroll → het vierkant groeit tot full bleed; de kop schuift op en wordt crème op beeld

2. DE WAND (gallery wall: luiken van verschillende maten, niet drie gelijke kaarten)
┌────────────┐ ┌──────┐
│  ▪         │ │  ▪   │   elk luik: gevelfoto, gesloten; een kijkgat met de videolus
│ BOMBARDO   │ │MORNA │   hover/focus/in beeld op de telefoon: het gat zwaait open tot het hele luik
│ 15 min · 45│ └──────┘   label: naam (Rye), wat het is, duur/publiek/rondes
└────────────┘

3. DE FEITEN (data, krap)        4. DE MAKERS (asymmetrisch paar)    5. FINALE (affiche)
685 speeldagen · 14 landen       foto door een groot vierkant         "Boek een kijkje"
                                                                      reuzegroot, rode knop
```

Voor de proef bouwen we **1 en 2**. 3 tot en met 5 volgen als de proef bevalt.

### Telefoon (390 px)

Het kijkgat groeit nog steeds met scrollen (geen hover nodig). De wand wordt één kolom; een luik
zwaait open zodra het midden in beeld staat. Tikdoelen minimaal 44 px.

### Minder beweging

Geen pin en geen groei: het kijkgat staat al half open met een stilstaand beeld; de luiken zijn
open met een foto; alle tekst direct zichtbaar.

## Genericiteitstoets

- "Zou een generiek model hier uitkomen?" Een donkere site met video en oranje knop: ja. Daarom
  rood en crème uit het logo in plaats van oranje, en Rye in plaats van alleen Bebas.
- Gecentreerde hero boven een kleurverloop (de eerste /kermis-poging): vervangen door één
  vierkantje in het zwart.
- Drie gelijke kaarten: vervangen door luiken van verschillende maten.
- Eyebrow boven elke kop: geschrapt.

---

# /home-3: De aanprijzer (derde homepage, proef; verwijderd op 3 december 2026, de secties "Sinds 2008 op pad" en "Het gezelschap" leven voort op /home-4)

Gekozen uit drie geschetste concepten (aanprijzer, karavaan, klokbord) op 2 december 2026.
Vrij in stijl, met rood en goud van het logo. De huidige homepage en /home-nieuw blijven staan.

## Concept Card

```
Idee:        de homepage is de aanprijzer: hij roept de wonderen een voor een om in letters
             van gloeilampjes, zoals op het front van een kermiskraam, en bij elke naam licht
             de voorstelling erachter op.
Metafoor:    de parade voor de kraam; lichtreclame met gloeilampen.
Signatuur:   lampjesborden (svg-tekst, de omtrek als een snoer lampjes). Een bord gaat aan
             als het midden in beeld komt: de lampjes springen van links naar rechts aan en
             lopen daarna rond. Eén aanstuurder: in beeld = aan.
Emotie:      "Dames en heren!": nieuwsgierig, warm licht in een donkere avond.
Werkwoord:   aangaan. Dingen schuiven niet in beeld; ze gaan aan, lampje voor lampje.
Screenshot:  BOMBARDO in brandende lampjesletters over de nachtfoto van de kraam.
```

## Art direction

- **Palet:** nachtzwart `#0c0a09` (grond), affichecrème `#f1ebbf` (inkt), vergeeld `#b8b18c`
  (gedempt), bordrood `#b42428` (vlakken, gloed), lampgoud `#e9c46a` (lampjes, lijnen).
- **Type:** Bebas Neue voor de lampjesborden en koppen (smal, dus veel lampjes per letter),
  Bricolage Grotesque voor tekst.
- **Ritme:** een opening (poster), dan per voorstelling een eigen scherm (full-bleed beeld met
  een bord), dan feiten en speeldagen (data), het gezelschap (asymmetrisch paar) en een
  afsluiter (poster). Elk blok een andere indeling.
- **Vorm:** foto's zonder hoeken, knoppen als rode pil (huisstijl), lampjes alleen op de borden
  en op "Boek ons" in de header.
- **Beweging:** aangaan in sprongen (steps), rondlopen in rust (stappen van een derde lampje),
  foto's lichten op en zakken een fractie terug. Bij "minder beweging": borden branden,
  niets loopt, niets springt.

## Genericiteitstoets

Een gewone kaartengrid voor voorstellingen is vervangen door een omroep: elke voorstelling een
eigen scherm met een eigen bord. De hero is geen video met een kop, maar een bord.

## /home-3: besluiten tijdens de bouw

- Het bord is een component (LichtBord): de tekst staat als data-tekst op het bord, het script tekent
  de letters als SVG (rode vlakken, gouden lampjes op de omtrek), past ze in het vak op een of twee
  regels, en zet het bord aan zodra het midden in beeld komt. Het bord is decoratie (aria-hidden); de
  kop ernaast draagt dezelfde woorden als tekst.
- Ensemble is een bundel, geen voorstelling: in de omroep krijgt het een korte tussenregel in plaats
  van een eigen scherm.
- Per voorstelling de eerste alinea uit EmDash (max. drie regels); elk derde scherm is gesplitst
  (beeld rechts) om het ritme te breken. Op telefoons speelt geen filmlus (data), op grotere schermen
  wel, alleen zolang het bord brandt.
- Rust: het rondlopen van de lampjes is de enige beweging in rust, alleen op een brandend bord in beeld.
- Lampjes (na feedback, 2 december 2026): dezelfde maten als de "Boek ons"-knop in de header. Kleine
  lampjes (ongeveer 3 px) langs de omtrek van de letter, zo'n vijf lampjes uit elkaar, gedimd wit; brandend
  loopt ieder derde lampje rond, iets groter en fel wit met gloed (0,45 s per ronde, als de knop). De
  letter is Bebas Neue met een eigen rode rand van 6% van de korpsgrootte, zodat hij steviger staat en
  de lampjes in het bord zitten. Bij minder beweging branden alle lampjes fel en loopt er niets.
- Huisstijlregel blijft: de lampjesrand op knoppen alleen op "Boek ons" in de header (de critic vroeg
  dat op alle rode knoppen; bewust niet gedaan).
- Geprobeerd en teruggedraaid: één rij lampjes over het midden van elke letterhaal (middenlijn uitgerekend
  met een skelet op een canvas). Dat werd niet mooi; de lampjes blijven langs de omtrek.
- Gekozen na schets (2 december 2026), variant A "Lichtkader": de lampjes zaten op de letters ten koste
  van de leesbaarheid. Nu is de titel gewone tekst in crème (--k-inkt) met een rode geschilderde
  schaduw, in een kader van kleine lampjes dat het script strak om de langste regel tekent. Lampjes en
  looplicht als de "Boek ons"-knop: gedimd wit, ieder derde lampje loopt rond (0,45 s), aangaan van
  links naar rechts in sprongen. Dit vervangt de lampjes langs de letteromtrek hierboven.

---

# De homepage (/), was /home-4: eigen mix van Jordi, 3 december 2026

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
