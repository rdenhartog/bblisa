# B&B Lisa — website

Statische, mobile-first website voor **B&B Lisa** aan het Paterswoldsemeer (Meerweg 239, 9752 XD Haren). Gebouwd met gewone HTML, CSS en JavaScript — geen buildstap, geen framework, geen dependencies.

## Lokaal bekijken

```bash
cd bb-lisa
python3 -m http.server 8000
```

Open daarna <http://localhost:8000>. De site werkt ook rechtstreeks vanaf een statische hosting (Netlify, GitHub Pages, eigen server) door de inhoud van deze map te uploaden.

## GitHub Pages & eigen domein

De site is gepubliceerd met **GitHub Pages** via branch `main`, map `/ (root)`:

- **Live URL:** <https://rdenhartog.github.io/bblisa/>
- **Repo:** <https://github.com/rdenhartog/bblisa> (moet **public** zijn; op het gratis plan ondersteunt GitHub Pages geen privérepo's — privérepo's vereisen een betaald plan)
- Elke push naar `main` publiceert de site automatisch opnieuw (binnen ±1 minuut). Bekijk de voortgang onder *Actions* of *Settings → Pages*.

### Opnieuw inschakelen (indien nodig)

1. Repo → *Settings* → *Pages*.
2. *Build and deployment* → Source: **Deploy from a branch**.
3. Branch: `main`, map: `/ (root)` → *Save*.
4. Na ±1 minuut staat de site op `https://rdenhartog.github.io/bblisa/`; HTTPS wordt automatisch geregeld.

### Eigen domein koppelen (`www.bblisa.nl`)

1. *Settings → Pages → Custom domain*: vul `www.bblisa.nl` in → *Save*. GitHub maakt een `CNAME`-bestand in de repo aan — niet verwijderen.
2. Zet bij de domeinregistrar deze DNS-records:
   - `www` → **CNAME** `rdenhartog.github.io`
   - `bblisa.nl` (zonder www) → **A** `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - optioneel IPv6 **AAAA** → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Bij Cloudflare: records op **DNS only** (grijze wolk) zetten.
3. Wacht tot de DNS is bijgewerkt (minuten tot enkele uren) en zet daarna **Enforce HTTPS** aan.
4. De canonical-URL's, `sitemap.xml` en `robots.txt` wijzen al naar `https://www.bblisa.nl/`. Zolang je alleen op `rdenhartog.github.io/bblisa/` test, verwijzen die nog naar het eigen domein; dat klopt zodra het domein is gekoppeld.

## Structuur

```
bb-lisa/
├── index.html                  Home: hero, welkom, accommodaties, aan het water, reviews, omgeving, praktisch
├── omgeving.html               Omgeving & tips: filters, 17 tips, afstanden, eten & drinken
├── contact.html                Contactgegevens, kaart, reserveringsformulier, route, FAQ
├── algemene-voorwaarden.html   Algemene voorwaarden
├── privacybeleid.html          Privacybeleid
├── accommodaties/
│   ├── guesthouse.html         Guesthouse: 70 m², 2 slaapkamers, 2 badkamers
│   └── tuinkamer.html          Tuinkamer: 50 m², begane grond, eigen terras
├── css/
│   └── style.css               Volledige design system en alle pagina-opmaak
├── js/
│   ├── main.js                 Nav, scroll-reveal, lightbox, filters, formulier, jaartal
│   └── reviews.js              Leest data/reviews.json en vult alle reviewcijfers op de pagina's
├── data/
│   └── reviews.json            Eén bron voor alle reviewaantallen en -scores (per platform en totaal)
├── assets/
│   ├── logo-light.webp         Logo (crème, transparant) voor donkere vlakken, incl. 600w-variant
│   ├── logo-dark.webp          Logo (diep teal, transparant) voor lichte vlakken, incl. 600w-variant
│   ├── logo-wordmark-light.webp / logo-wordmark-dark.webp   Woordmerk voor de header
│   ├── favicon.png             Favicon (bloem uit het logo op teal)
│   ├── apple-touch-icon.png    iOS-homepage-icoon (180×180)
│   └── og-image.jpg            Open Graph-afbeelding (1200×630)
├── images/                     Alle foto's als WebP, steeds `naam.webp` en `naam-800.webp`
├── favicon.ico                 Fallback-favicon (16/32/48 px)
├── robots.txt
└── sitemap.xml
```

## Pagina's en functionaliteit

- **Home** (`index.html`) — overlay-header, hero met uitzicht, collage, feature-strip, twee verblijfkaarten, diep-blauw "Aan het water"-blok, reviews met ratingoverzicht, omgevingsteasers, praktische info en CTA-band. Bevat JSON-LD `BedAndBreakfast`.
- **Guesthouse** (`accommodaties/guesthouse.html`) — feitenbalk, omschrijving, fotogalerij met lightbox, indeling, voorzieningen, praktische info, plakkende boekingskaart, teasers en mobiele CTA-balk. JSON-LD `HotelRoom`.
- **Tuinkamer** (`accommodaties/tuinkamer.html`) — zelfde opzet als het Guesthouse, toegespitst op de gelijkvloerse Tuinkamer.
- **Omgeving** (`omgeving.html`) — "Aan het water"-blok, filterbare tips (`water`, `stad`, `cultuur`, `activiteit`, `fietsen wandelen`, `natuur`, `dagtrips`), afstanden, eet- en drinktips, fotocredits.
- **Contact** (`contact.html`) — contactgegevens, OpenStreetMap-kaart, routekaarten (auto, bus, trein, boot), reserveringsformulier en FAQ (`details`/`summary`). JSON-LD `ContactPage` + `FAQPage`.
- **Juridisch** — algemene voorwaarden en privacybeleid in een rustige leeslayout.

### JavaScript-gedrag (`js/main.js`)

- Header krijgt een vaste achtergrond na 24 px scrollen.
- Mobiel menu met `aria-expanded`, `body.no-scroll` en Sluiten met Escape.
- Scroll-reveal via `IntersectionObserver` (valt terug op direct zichtbaar; respecteert `prefers-reduced-motion`).
- Lightbox met `<dialog>`: klikken op een galerijfoto, pijltjestoetsen, teller en Escape.
- Omgevingsfilters via `data-filter` op de knoppen en `data-category` op de kaarten; `#filter-status` wordt bijgewerkt.
- Reserveringsformulier (`#reserveringsformulier`) opent een `mailto:` naar `info@bblisa.nl` met alle ingevulde gegevens. De keuze voor `?accommodatie=guesthouse` of `?accommodatie=tuinkamer` in de URL wordt voorgeselecteerd; de vertrekdatum kan niet vóór de aankomstdatum liggen.
- `[data-year]` vult het huidige jaartal in.

### Reviews & data (`data/reviews.json`, `js/reviews.js`)

- Alle reviewaantallen en -scores staan op één plek: `data/reviews.json`. Pas daar de aantallen of scores aan; `js/reviews.js` leest het bestand en vult alle elementen met een `data-review`-attribuut op de zeven pagina's.
- Het totaal (487) en het Airbnb-gemiddelde (4,9) worden in de browser berekend uit de platformgegevens: Bedandbreakfast.nl (218) + Booking.com (148) + Airbnb (Guesthouse 101 + Tuinkamer 20 = 121).
- De HTML bevat dezelfde waarden als statische fallback, zodat de cijfers ook zonder JavaScript zichtbaar blijven. Na wijziging van `reviews.json` hoeven de HTML-bestanden niet aangepast te worden; controleer wel of de fallback nog klopt bij structurele wijzigingen.
- In de JSON-LD van `index.html` staat `reviewCount` als 487 (totaal) met `ratingValue` 9,5.

## Ontwerp

- **Kleuren:** diep teal `#0f3d42`, meer `#3c8a8c`, crème `#fdfaf4`, zand `#f6f0e4`, mist `#e8f1ee`, klei `#b5572f`, goud `#c9973f`.
- **Lettertypen:** *Fraunces* (koppen) en *Manrope* (lopende tekst), geladen via Google Fonts met systeem-fallbacks.
- **CSS-variabelen** bovenin `css/style.css`: `--radius`, `--header-h`, `--wrap`, `--section-y`, schaduwen en kleuren.
- Mobile-first; breekpunten rond 560, 620, 700, 720, 760, 860, 920, 960, 1000 en 1040 px.

## Inhoud & bronnen

De teksten en feiten zijn gebaseerd op openbaar beschikbare informatie van bblisa.nl, Bedandbreakfast.nl, Booking.com en Airbnb (december 2026): adres, contactgegevens, in- en uitchecktijden, annulering (gratis tot één week voor aankomst), huisregels, betalingsmogelijkheden, talen en voorzieningen. Beoordelingen: 9,5 op Bedandbreakfast.nl (218 reviews), 9,5 op Booking.com (148 geverifieerde reviews), Airbnb 4,88 (Guesthouse, 101 reviews) en 4,85 (Tuinkamer, 20 reviews) — samen 487 reviews. Alle reviewcijfers op de website komen uit `data/reviews.json`.

Let op:

- De **canonical-URL's, `sitemap.xml` en `robots.txt`** gaan uit van `https://www.bblisa.nl/`. Pas ze aan als de site op een ander domein komt te staan.
- De **algemene voorwaarden en het privacybeleid** zijn zorgvuldig opgesteld maar zijn indicatief; laat de eigenaar ze controleren voordat de site live gaat.
- Prijzen en beschikbaarheid staan bewust niet op de site; die verlopen via het formulier of de boekingsplatforms.
- Externe afhankelijkheden: Google Fonts (lettertypen), OpenStreetMap (kaart op de contactpagina) en de links naar boekingsplatforms en attracties.

## Fotocredits

**Eigen foto's** (hero, interieurs, exterieur, sloep, bord en sfeerbeelden): © B&B Lisa / Em & Robert, gebruikt voor deze website. De bestanden zijn verkleind en omgezet naar WebP; de map `/images/` bevat van elk beeld een versie van max. 1600 px breed en een `-800.webp`-variant.

**Omgevingsfoto's** zijn afkomstig van [Wikimedia Commons](https://commons.wikimedia.org) en verkleind/omgezet naar WebP:

| Bestand in `images/` | Origineel op Commons | Auteur | Licentie |
| --- | --- | --- | --- |
| `local-groningen.webp` | [Oosterstraat, Groningen, Martinitoren, Nachtclub VERA.jpg](https://commons.wikimedia.org/wiki/File:Oosterstraat,_Groningen,_Martinitoren,_Nachtclub_VERA.jpg) | MN-19105 | CC0 |
| `local-museum.webp` | [Groninger Museum 1287.jpg](https://commons.wikimedia.org/wiki/File:Groninger_Museum_1287.jpg) | C messier | CC BY-SA 4.0 |
| `local-forum.webp` | [Forum Groningen, 22 Augustus 2022 - 02.jpg](https://commons.wikimedia.org/wiki/File:Forum_Groningen,_22_Augustus_2022_-_02.jpg) | OlafJanssen | CC BY-SA 4.0 |
| `local-drentsche-aa.webp` | [20170601 Nationaal Park De Drentsche Aa Oudemolensche Diep2.jpg](https://commons.wikimedia.org/wiki/File:20170601_Nationaal_Park_De_Drentsche_Aa_Oudemolensche_Diep2.jpg) | Gouwenaar | CC0 |
| `local-hortus.webp` | [Doorgang in muur. Locatie, Chinese tuin Het Verborgen Rijk van Ming. Locatie. Hortus Haren 01.jpg](https://commons.wikimedia.org/wiki/File:Doorgang_in_muur._Locatie,_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg) | Dominicus Johannes Bergsma | CC BY-SA 4.0 |
| `local-appelbergen.webp` | [Appelbergen - vennetje.jpg](https://commons.wikimedia.org/wiki/File:Appelbergen_-_vennetje.jpg) | Hardscarf | CC BY-SA 4.0 |
| `local-zuidlaardermeer.webp` | [6538.Zuidlaardermeer.Wolfsbarge.DeGroeve.Landschap.jpg](https://commons.wikimedia.org/wiki/File:6538.Zuidlaardermeer.Wolfsbarge.DeGroeve.Landschap.jpg) | Andre Hosper | CC BY-SA 4.0 |
| `local-paterswoldsemeer.webp` | [Paterswoldsemeer - steiger.jpg](https://commons.wikimedia.org/wiki/File:Paterswoldsemeer_-_steiger.jpg) | Hardscarf | CC BY-SA 4.0 |
| `local-hoornseplas.webp` | [0157.HoornsePlas.Paterswolde.Groningen.jpg](https://commons.wikimedia.org/wiki/File:0157.HoornsePlas.Paterswolde.Groningen.jpg) | Andre Hosper | CC BY-SA 4.0 |
| `local-lauwersoog.webp` | [00 1287 Port of Lauwersoog.jpg](https://commons.wikimedia.org/wiki/File:00_1287_Port_of_Lauwersoog.jpg) | W. Bulach | CC BY-SA 4.0 |
| `local-bourtange.webp` | [Bourtange (40018).jpg](https://commons.wikimedia.org/wiki/File:Bourtange_(40018).jpg) | Optilete | CC BY-SA 4.0 |
| `local-vosbergen.webp` | [Museum Vosbergen - 05.JPG](https://commons.wikimedia.org/wiki/File:Museum_Vosbergen_-_05.JPG) | Ymnes | CC BY-SA 4.0 |
| `local-golf.webp` | [Golfpark Exloo 2.JPG](https://commons.wikimedia.org/wiki/File:Golfpark_Exloo_2.JPG) | Robvoor | CC BY-SA 3.0 |
| `local-fcgroningen.webp` | [Fcgroningenentree.jpg](https://commons.wikimedia.org/wiki/File:Fcgroningenentree.jpg) | Rickazio | CC BY-SA 3.0 |

CC BY-SA 4.0-beelden mogen worden hergebruikt onder vermelding van auteur en licentie; bewerkte versies (zoals de verkleinde WebP's hier) vallen onder dezelfde licentie. De credits staan ook onderaan `omgeving.html`.

### Beeldmerk "Er gaat niets boven Groningen"

De kaart "Groningen in 10 minuten" gebruikt het ronde beeldmerk met de G (kleur `groeninga`) uit de gratis toolkit van Merk Groningen / Marketing Groningen: <https://www.marketinggroningen.nl/nl/merk-groningen/toolkit-tools-voor-trots/beeldmerken>. Volgens de toolkit mag het beeldmerk op eigen kanalen, waaronder de website, worden gebruikt. Regels: niet vervormen, niet van kleur veranderen, geen effecten toevoegen en klein met vrije ruimte plaatsen. Het bestand staat als `assets/beeldmerk-groningen.png` (578×578, ongewijzigd overgenomen).
