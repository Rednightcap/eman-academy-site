/*
 * Alle teksten en cijfers die nog gecheckt moeten worden, staan hier op één plek.
 * Zie NOG-CHECKEN.md in de root voor de lijst met verzonnen onderdelen.
 */

export const PROEF = { prijs: "€14,99", duur: "60 minuten" };

export const plannen = [
  {
    id: "jaarplan",
    naam: "Jaarplan",
    prijs: "€99",
    eenheid: "per maand",
    perTraining: "± €23 per training",
    kort: "Voor wie echt beter wil worden. Het voordeligst.",
    looptijd: "12 maanden, per maand betalen",
    populair: true,
    inbegrepen: [
      "Elke week een groepstraining van 60 minuten",
      "Maximaal 5 spelers per groep",
      "Elke maand een maandrapport",
      "Meetmoment elke maand: sprint, techniek, afwerken",
      "Trainingsshirt, broek en bidon (na maand 2)",
      "Extra training bijboeken voor €25",
    ],
  },
  {
    id: "flex",
    naam: "Flex",
    prijs: "€125",
    eenheid: "per maand",
    perTraining: "± €29 per training",
    kort: "Zelfde training, maandelijks opzegbaar.",
    looptijd: "Per maand opzegbaar",
    populair: false,
    inbegrepen: [
      "Elke week een groepstraining van 60 minuten",
      "Maximaal 5 spelers per groep",
      "Elke maand een maandrapport",
      "Meetmoment elke maand",
      "Extra training bijboeken voor €25",
    ],
  },
  {
    id: "prive",
    naam: "Privétraining",
    prijs: "€49",
    eenheid: "per sessie",
    perTraining: "60 minuten één op één",
    kort: "Alleen met Sam, volledig op maat.",
    looptijd: "Geen abonnement",
    populair: false,
    inbegrepen: [
      "Eén op één met Sam",
      "60 minuten, afgestemd op één werkpunt",
      "Dag en tijd in overleg",
      "Korte terugkoppeling via WhatsApp na elke sessie",
    ],
  },
] as const;

/* Vergelijking: wat zit in welk plan */
export const vergelijking: { wat: string; jaar: string | boolean; flex: string | boolean; prive: string | boolean }[] = [
  { wat: "Groepstraining per week", jaar: "1×", flex: "1×", prive: false },
  { wat: "Spelers per training", jaar: "max 5", flex: "max 5", prive: "1" },
  { wat: "Maandrapport", jaar: true, flex: true, prive: false },
  { wat: "Maandelijks meetmoment", jaar: true, flex: true, prive: false },
  { wat: "Kledingpakket", jaar: true, flex: false, prive: false },
  { wat: "Extra training bijboeken (€25)", jaar: true, flex: true, prive: false },
  { wat: "Opzegtermijn", jaar: "na 12 mnd", flex: "per maand", prive: "geen" },
];

export const voorwaarden = [
  "Het Jaarplan loopt 12 maanden en betaal je per maand. Na 12 maanden loopt het door als Flex, tenzij je een nieuw Jaarplan afsluit.",
  "Flex zeg je op vóór de 15e van de maand. Het stopt dan aan het eind van de volgende maand.",
  "Bij Flex is na de eerste maand een trainingsshirt verplicht (€35). Bij het Jaarplan zit kleding erbij.",
  "Gemiste training? Meld het vóór 12:00 op de dag zelf via WhatsApp, dan haal je hem in een andere groep in (als er plek is).",
  "Er wordt het hele jaar getraind, ook in de schoolvakanties. Alleen tussen kerst en oud en nieuw is er geen training.",
];

/* Rooster: verzonnen, moet gecheckt */
export const rooster = [
  { dag: "Maandag", tijd: "17:00 – 18:00", groep: "7 – 9 jaar", status: "plek" },
  { dag: "Maandag", tijd: "18:15 – 19:15", groep: "10 – 11 jaar", status: "vol" },
  { dag: "Woensdag", tijd: "15:00 – 16:00", groep: "7 – 9 jaar", status: "plek" },
  { dag: "Woensdag", tijd: "16:15 – 17:15", groep: "12 – 14 jaar", status: "plek" },
  { dag: "Donderdag", tijd: "17:30 – 18:30", groep: "10 – 11 jaar", status: "plek" },
  { dag: "Zaterdag", tijd: "09:00 – 10:00", groep: "7 – 9 jaar", status: "vol" },
  { dag: "Zaterdag", tijd: "10:15 – 11:15", groep: "10 – 11 jaar", status: "plek" },
  { dag: "Zaterdag", tijd: "11:30 – 12:30", groep: "12 – 14 jaar", status: "plek" },
] as const;

export const LOCATIE = {
  naam: "Sportpark in Den Haag",
  uitleg: "We trainen op kunstgras in Den Haag. Het precieze veld hoor je bij de aanmelding, dat hangt af van je groep.",
};

/* Opbouw van een training: verzonnen, moet gecheckt */
export const opbouw = [
  {
    min: "0 – 10",
    titel: "Bal aan de voet",
    tekst: "Geen rondjes lopen. Iedereen heeft vanaf de eerste minuut een eigen bal: dribbelen, kappen, draaien.",
  },
  {
    min: "10 – 25",
    titel: "Techniek van de week",
    tekst: "Eén vaardigheid, bijvoorbeeld aannemen met de buitenkant. Sam doet het voor en verbetert elke speler apart.",
  },
  {
    min: "25 – 40",
    titel: "Een tegen een",
    tekst: "Durven, proberen, opnieuw proberen. Straatvoetbal zoals op Aruba: wie de bal heeft, gaat erop af.",
  },
  {
    min: "40 – 50",
    titel: "Afwerken",
    tekst: "Schieten op doel met links én rechts. Elke speler komt minstens twintig keer aan de bal voor goal.",
  },
  {
    min: "50 – 60",
    titel: "Partijtje",
    tekst: "Twee tegen twee of drie tegen twee. Wat je net hebt geleerd, laat je zien in een echte wedstrijd.",
  },
];

export const meenemen = [
  "Voetbalschoenen voor kunstgras",
  "Scheenbeschermers",
  "Bidon met water",
  "Kleding voor buiten (in de winter: lange mouwen en handschoenen)",
];

export const stappen = [
  {
    titel: "Stuur een bericht",
    tekst: "Vul het formulier in of app Sam direct. Hij reageert binnen 24 uur.",
  },
  {
    titel: "Proeftraining voor €14,99",
    tekst: "Je kind traint een uur mee in een groep die past bij leeftijd en niveau. Bevalt het niet, dan krijg je je geld terug.",
  },
  {
    titel: "Kies een plan",
    tekst: "Na de proeftraining vertelt Sam wat hij zag. Daarna kies je zelf of en hoe je verder wilt.",
  },
  {
    titel: "Na 4 weken: het eerste rapport",
    tekst: "Je ziet waar je kind staat, wat beter gaat en waar Sam de komende maand aan werkt.",
  },
];

/* FAQ: verzonnen antwoorden, moeten gecheckt */
export const faq: { cat: string; vragen: { q: string; a: string }[] }[] = [
  {
    cat: "Over de training",
    vragen: [
      {
        q: "Voor welke leeftijd is de training?",
        a: "Voor jongens en meiden van 7 tot 14 jaar. Sam deelt de groepen in op leeftijd en niveau, zodat iedereen wordt uitgedaagd.",
      },
      {
        q: "Moet mijn kind al goed kunnen voetballen?",
        a: "Nee. Je kind moet vooral zin hebben om te trainen. Bij de proeftraining kijkt Sam welke groep past.",
      },
      {
        q: "Moet mijn kind bij een club spelen?",
        a: "Nee. De meeste spelers trainen hier naast hun club, maar het hoeft niet.",
      },
      {
        q: "Is dit naast of in plaats van de club?",
        a: "Naast de club. Je kind blijft gewoon bij het eigen team. Hier krijgt het de persoonlijke aandacht die er op de club vaak niet is.",
      },
      {
        q: "Gaat de training door als het regent?",
        a: "Ja. Alleen bij onweer, storm of een afgekeurd veld gaat het niet door. Je krijgt dan uiterlijk twee uur van tevoren een bericht via WhatsApp en de training wordt ingehaald.",
      },
      {
        q: "Wat als mijn kind een keer niet kan?",
        a: "Meld het vóór 12:00 op de dag zelf via WhatsApp. Dan haal je de training in een andere groep in, als daar plek is.",
      },
      {
        q: "Mag ik blijven kijken?",
        a: "Ja, langs de lijn. Bij de proeftraining raden we dat zelfs aan.",
      },
    ],
  },
  {
    cat: "Over prijzen en betalen",
    vragen: [
      {
        q: "Wat als de proeftraining niet bevalt?",
        a: "Dan krijg je de €14,99 terug. Een bericht aan Sam is genoeg, je hoeft niets uit te leggen.",
      },
      {
        q: "Wat is het verschil tussen Jaarplan en Flex?",
        a: "De training is hetzelfde. Bij het Jaarplan zit je 12 maanden vast en betaal je €26 per maand minder, plus kleding erbij. Flex kun je elke maand opzeggen.",
      },
      {
        q: "Hoe betaal ik?",
        a: "Je krijgt aan het begin van elke maand een betaalverzoek. Privétraining betaal je per sessie.",
      },
      {
        q: "Kan mijn kind vaker dan één keer per week trainen?",
        a: "Ja. Met een abonnement boek je een extra groepstraining voor €25, als er plek is. Of je combineert met privétraining.",
      },
      {
        q: "Krijg ik korting met twee kinderen?",
        a: "Ja, het tweede kind krijgt 10% korting op het abonnement.",
      },
    ],
  },
  {
    cat: "Over het maandrapport",
    vragen: [
      {
        q: "Wanneer krijg ik het rapport?",
        a: "In de eerste week van elke maand, als pdf via WhatsApp. Het gaat over de maand ervoor.",
      },
      {
        q: "Wat als mijn kind een slechte maand had?",
        a: "Dan staat dat erin, eerlijk en met een plan. Sam schrijft altijd wat goed ging, wat beter kan en wat de volgende stap is.",
      },
      {
        q: "Kan ik het rapport met Sam bespreken?",
        a: "Ja. Elk kwartaal is er een kort gesprek van tien minuten na de training. Tussendoor kun je altijd appen.",
      },
    ],
  },
  {
    cat: "Aanmelden",
    vragen: [
      {
        q: "Wat als de groep vol is?",
        a: "Dan kom je op de wachtlijst. Zodra er een plek vrijkomt in een passende groep, hoor je het als eerste.",
      },
      {
        q: "Hoe snel kan mijn kind beginnen?",
        a: "Meestal binnen een week. Sam reageert binnen 24 uur op je aanmelding.",
      },
    ],
  },
];
