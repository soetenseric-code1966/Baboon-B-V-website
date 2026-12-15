// Opgeleverde projecten die live in gebruik zijn en die we mogen tonen.
// Alleen eigen producten of klantprojecten met akkoord van de klant.
export const LIVE = [
  {
    name: 'Qfleetz',
    url: 'https://www.qfleetz.com',
    host: 'qfleetz.com',
    screen: '/video/qfleetz-van-idee-tot-live.jpg',
    status: 'live',
    kind: { nl: 'Platform · vlootbeheer', en: 'Platform · fleet management' },
    text: {
      nl: 'Fleetmanagementplatform dat facturen voor onderdelen, brandstof, onderhoud en banden omzet in realtime inzicht: wat de vloot kost, en wat het zou moeten kosten.',
      en: 'Fleet management platform that turns invoices for parts, fuel, maintenance and tyres into real-time insight: what the fleet costs, and what it should cost.',
    },
    points: {
      nl: ['Factuurregels automatisch gekoppeld aan voertuigen', 'Controle op prijsafspraken', 'Kosten per kilometer en vergelijking tussen vloten'],
      en: ['Invoice lines matched to vehicles automatically', 'Checks against price agreements', 'Cost per kilometre and benchmarking across fleets'],
    },
  },
  {
    name: 'Qeldr',
    url: 'https://qeldr.nl',
    host: 'qeldr.nl',
    screen: '/showcase/qeldr.jpg',
    status: 'live',
    kind: { nl: 'Business-idee · website en app', en: 'Business idea · website and app' },
    text: {
      nl: 'Jouw privé wijnkelder die zichzelf bijvult: een abonnement op kwaliteitswijn naar jouw smaak, elke maand gratis thuisbezorgd. Met smaaktest, een overzicht van al je flessen thuis en in het gewelf, en bieden en inschrijven op wijn. Van idee tot merk, website en app.',
      en: 'Your private wine cellar that refills itself: a subscription to quality wine matched to your taste, delivered free every month. With a taste test, an overview of all your bottles at home and in the vault, and bidding and subscribing to wine. From idea to brand, website and app.',
    },
    points: {
      nl: ['Abonnement met smaaktest en drie smaakprofielen', 'Mijn Qeldr: alle flessen thuis en in het gewelf', 'Bieden en inschrijven op wijn'],
      en: ['Subscription with taste test and three taste profiles', 'My Qeldr: all bottles at home and in the vault', 'Bidding and subscribing to wine'],
    },
  },
  {
    name: 'Urenregistratie',
    title: { nl: 'Urenregistratie voor zzp’ers', en: 'Time tracking for freelancers' },
    url: 'https://uren.datawerf.com',
    host: 'uren.datawerf.com',
    screen: '/showcase/uren.jpg',
    status: 'demo',
    kind: { nl: 'App · urenregistratie', en: 'App · time tracking' },
    text: {
      nl: 'Voor zzp’ers die de hele dag achter de computer werken en hun uren kwijtraken. De app ziet welk programma en bestand openstaat en zet de tijd automatisch op het juiste project; bij twijfel doet hij een voorstel. Eén keer per dag goedkeuren, en de uren staan klaar voor de factuur.',
      en: 'For freelancers who work at a computer all day and lose track of their hours. The app sees which program and file are open and puts the time on the right project automatically; when in doubt it makes a suggestion. Approve once a day and the hours are ready for the invoice.',
    },
    points: {
      nl: ['Tijdlijn van de werkdag per project', 'AI-voorstel als een activiteit niet herkend wordt', 'Goedgekeurde uren direct klaar voor de factuur'],
      en: ['Timeline of the working day per project', 'AI suggestion when an activity is not recognised', 'Approved hours ready for the invoice'],
    },
  },
  {
    name: 'Aardappelmonitor',
    title: { nl: 'Aardappelmonitor', en: 'Potato monitor' },
    url: 'https://aardappelmonitor.datawerf.com',
    host: 'aardappelmonitor.datawerf.com',
    screen: '/showcase/aardappelmonitor.jpg',
    status: 'live',
    kind: { nl: 'Monitor · markt en prijsverwachting', en: 'Monitor · market and price forecast' },
    text: {
      nl: 'Openbare monitor voor de markt van fritesaardappelen in Noordwest-Europa. Prijzen, oogst, handel, weer en gewasconditie uit vele bronnen, elke nacht automatisch bijgewerkt, met een prijsverwachting voor het seizoen. Van losse Excel-lijsten en websites naar één scherm dat een teler of handelaar helpt kiezen wanneer hij verkoopt.',
      en: 'Public monitor for the processing potato market in north-west Europe. Prices, harvest, trade, weather and crop condition from many sources, updated automatically every night, with a price forecast for the season. From scattered spreadsheets and websites to one screen that helps a grower or trader decide when to sell.',
    },
    points: {
      nl: ['Vrije markt en contractprijzen uit NL, BE, DE en FR', 'Weer en neerslagtekort; gewasconditie via satellietbeelden', 'Prijsverwachting per seizoen, getoetst op eerdere jaren', 'Inzicht in het verkoopmoment, met uitleg van begrippen'],
      en: ['Free-market and contract prices from NL, BE, DE and FR', 'Weather and rainfall deficit; crop condition from satellite images', 'Seasonal price forecast, tested against previous years', 'Insight into when to sell, with explanations of terms'],
    },
  },
  {
    name: 'Dagplanning',
    title: { nl: 'Dagplanning wagenpark', en: 'Daily fleet planning' },
    url: 'https://planning.datawerf.com/demo',
    host: 'planning.datawerf.com',
    screen: '/showcase/dagplanning.jpg',
    status: 'demo',
    kind: { nl: 'Platform · busvervoer', en: 'Platform · bus operations' },
    text: {
      nl: 'Elke ochtend moet er per stalling het juiste aantal bussen van het juiste type klaarstaan voor de dienstregeling. Het planbord toont per stalling wat nodig is en wat er staat, telt mee met de stallingen, stelt verplaatsingen voor en volgt bussen bij de onderhoudspartijen. Vlootbeheerder, wagenparkbeheerder, stalling en onderhoudspartij werken elk vanuit hun eigen scherm.',
      en: 'Every morning each depot needs the right number of buses of the right type ready for the timetable. The planning board shows per depot what is needed and what is there, takes in the depot counts, suggests transfers and tracks buses at the maintenance partners. Fleet manager, fleet supervisor, depot and maintenance partner each work from their own screen.',
    },
    points: {
      nl: ['Planbord per stalling: nodig volgens dienstregeling tegenover inzetbaar', 'Voorstel voor verplaatsingen; met één klik een opdracht geven', 'Onderhoud volgen per partij: wacht, gestart, gereed', 'Eigen scherm per rol, demo met fictieve gegevens'],
      en: ['Planning board per depot: needed by timetable versus available', 'Suggested transfers; issue the order in one click', 'Maintenance tracked per partner: waiting, started, ready', 'Own screen per role, demo with fictitious data'],
    },
  },
  {
    name: 'Qtyrez',
    title: { nl: 'Qtyrez bandenmonitor', en: 'Qtyrez tyre monitor' },
    url: 'https://qtyrez.datawerf.com/demo',
    host: 'qtyrez.datawerf.com',
    screen: '/showcase/qtyrez.jpg',
    status: 'demo',
    kind: { nl: 'Monitor · banden en kosten', en: 'Monitor · tyres and costs' },
    text: {
      nl: 'Wat kosten banden echt, per voertuig, vestiging en bandpositie? Qtyrez leest de facturen van de bandenleverancier, de km-standen en het budget, en rekent de kosten per km en per mm profiel uit. Zo is te zien welke band het voordeligst is en waar iets afwijkt.',
      en: 'What do tyres really cost, per vehicle, depot and tyre position? Qtyrez reads the tyre supplier’s invoices, the odometer readings and the budget, and calculates the cost per km and per mm of tread. So you see which tyre is the most economical and where something is off.',
    },
    points: {
      nl: ['Kosten per km en per mm, per merk, maat, positie en voertuig', 'Afwijkingen en ongelijke slijtage direct in beeld', 'Vervangplanning, budget en prognose'],
      en: ['Cost per km and per mm, by brand, size, position and vehicle', 'Anomalies and uneven wear at a glance', 'Replacement planning, budget and forecast'],
    },
  },
  {
    // Testsite met verzonnen gegevens (noindex), link besloten door Eric 29-11-2026. Trustport gaf toestemming voor naam en logo.
    name: 'Trustport',
    title: { nl: 'Trustport verzekeringen', en: 'Trustport insurance' },
    url: 'https://test-trustport.pages.dev/',
    host: 'test-trustport.pages.dev',
    logo: '/showcase/trustport-logo.png',
    logoVlak: '#21406b',
    screen: '/video/qinsuranz.jpg',
    status: 'test · white label',
    kind: { nl: 'Platform · zakelijke verzekering', en: 'Platform · commercial insurance' },
    text: {
      nl: 'Online zakelijke transportverzekering voor Trustport: van aanvraag tot polis en schade in één platform. Het kenteken haalt merk, type, APK en WAM direct uit de RDW; de klant krijgt een offerte met dekkingsalternatieven en gaat akkoord in het klantportaal. Partners en dealers gebruiken dezelfde motor onder hun eigen naam.',
      en: 'Online commercial transport insurance for Trustport: from application to policy and claims in one platform. The licence plate pulls make, type, MOT and liability cover straight from the RDW; the customer gets a quote with cover alternatives and accepts it in the customer portal. Partners and dealers use the same engine under their own name.',
    },
    points: {
      nl: ['Aanvraag op kenteken met RDW-gegevens', 'Offerte met dekkingsalternatieven, akkoord in het klantportaal', 'Schade melden via de app, complete afwikkeling incl. herstel met partners'],
      en: ['Application by licence plate with RDW data', 'Quote with cover alternatives, acceptance in the customer portal', 'Report damage via the app, full claims handling incl. repair with partners'],
    },
  },
  {
    // Vehisell (besluit Eric 15-12-2026): platform van Vehisell B.V. (klant), gebouwd door Datawerf.
    name: 'Vehisell',
    url: 'https://www.vehisell.com',
    host: 'vehisell.com',
    screen: '/showcase/vehisell.jpg',
    status: 'live',
    kind: { nl: 'Platform · voertuighandel', en: 'Platform · vehicle trading' },
    text: {
      nl: 'Alles-in-één software voor bedrijven die werken met voertuigen, machines en materieel: van inspectie en taxatie via inkoop en voorraad tot verkoop, remarketing en administratie, in één systeem. Advertenties gaan in één keer naar de advertentieportalen, en per object is de marktwaarde, de boekwaarde en de prijsontwikkeling te zien. Voor transport, landbouw, grondverzet, handel, intern transport en verhuur.',
      en: 'All-in-one software for companies that work with vehicles, machines and equipment: from inspection and valuation through purchasing and stock to sales, remarketing and administration, in one system. Listings go to the ad portals in one go, and each object shows its market value, book value and price development. For transport, agriculture, earthmoving, trade, materials handling and rental.',
    },
    points: {
      nl: ['Inspectie, taxatie en inkoop op één plek', 'Voorraad, verkoop en publiceren naar advertentieportalen', 'Marktwaarde, boekwaarde en prijsontwikkeling per object'],
      en: ['Inspection, valuation and purchasing in one place', 'Stock, sales and publishing to ad portals', 'Market value, book value and price development per object'],
    },
  },
] as const;

export const LIVE_TEXT = {
  nl: { eb: 'Live in gebruik', t: 'Opgeleverd en in gebruik', s: 'Deze projecten bouwden we en ze draaien echt. Klik door naar de live omgeving of de demo.', open: 'Bekijk live', demo: 'Bekijk de demo' },
  en: { eb: 'Live in use', t: 'Delivered and in use', s: 'We built these projects and they are running for real. Click through to the live site or the demo.', open: 'View live', demo: 'View the demo' },
};

export function liveUrl(name?: string) {
  return LIVE.find((p) => p.name === name)?.url;
}
