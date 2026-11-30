/* Voorbeelddata voor het maandrapport. Naam, cijfers en teksten zijn verzonnen. */

export const speler = {
  naam: "Jayden",
  achternaam: "M.",
  leeftijd: 11,
  club: "SV Loosduinen JO12",
  positie: "Aanvaller",
  voet: "Rechts",
  groep: "Zaterdag 10:15",
  sinds: "november 2025",
};

export const ONDERDELEN = ["Techniek", "Snelheid", "Mentaliteit", "Passing", "Afwerking"] as const;

export type MetingKey = "sprint" | "hooghouden" | "druk" | "links" | "slalom";

export const METINGEN: {
  key: MetingKey;
  naam: string;
  eenheid: string;
  lagerIsBeter: boolean;
  decimalen: number;
  uitleg: string;
}[] = [
  { key: "sprint", naam: "Sprint 20 meter", eenheid: "s", lagerIsBeter: true, decimalen: 2, uitleg: "Elektronische tijd, beste van 2" },
  { key: "hooghouden", naam: "Hooghouden", eenheid: "keer", lagerIsBeter: false, decimalen: 0, uitleg: "Beste van 3 pogingen" },
  { key: "druk", naam: "Passen onder druk", eenheid: "/10", lagerIsBeter: false, decimalen: 0, uitleg: "Aankomende passes in de oefenvorm" },
  { key: "links", naam: "Afwerken met links", eenheid: "/10", lagerIsBeter: false, decimalen: 0, uitleg: "Schoten binnen de palen" },
  { key: "slalom", naam: "Slalom met bal", eenheid: "s", lagerIsBeter: true, decimalen: 1, uitleg: "10 pionnen, 15 meter" },
];

export type Doel = { tekst: string; meting: MetingKey; waarde: number };

export type Maand = {
  id: string;
  kort: string;
  naam: string;
  scores: number[]; // volgorde van ONDERDELEN
  metingen: Record<MetingKey, number>;
  sessies: { datum: string; aanwezig: boolean; focus: string }[];
  samenvatting: string;
  besteMoment: string;
  bericht: string;
  observaties: string[];
  werkpunten: { titel: string; tekst: string }[];
  doelenVolgende: Doel[];
  thuis: { titel: string; tekst: string }[];
  advies?: string;
};

export const maanden: Maand[] = [
  {
    id: "dec",
    kort: "dec",
    naam: "december",
    scores: [5, 5, 6, 5, 5],
    metingen: { sprint: 4.38, hooghouden: 21, druk: 4, links: 1, slalom: 12.4 },
    sessies: [
      { datum: "za 6 dec", aanwezig: true, focus: "Nulmeting" },
      { datum: "za 13 dec", aanwezig: false, focus: "Dribbelen met buitenkant" },
      { datum: "za 20 dec", aanwezig: true, focus: "Een tegen een" },
    ],
    samenvatting:
      "Jayden is goed begonnen. Hij is snel en durft, maar zijn techniek onder druk is nog wisselend. We beginnen bij de basis: aannemen en passen.",
    besteMoment: "Je eerste een-tegen-een gewonnen tegen een speler die een jaar ouder is.",
    bericht: "Welkom bij de groep, Jayden. Je hebt lef, dat zie ik meteen. Nu gaan we je techniek daarbij zetten.",
    observaties: [
      "Zoekt de actie en is niet bang voor een duel.",
      "Neemt de bal vaak te ver mee bij de eerste aanname.",
    ],
    werkpunten: [
      { titel: "Eerste aanname", tekst: "Bal dichter bij de voet houden, ook als er iemand aankomt." },
      { titel: "Linkerbeen", tekst: "Schiet en passt bijna alles met rechts." },
    ],
    doelenVolgende: [
      { tekst: "Hooghouden: 30 keer", meting: "hooghouden", waarde: 30 },
      { tekst: "Sprint 20 meter onder 4,35 s", meting: "sprint", waarde: 4.35 },
      { tekst: "Afwerken met links: 2 van 10", meting: "links", waarde: 2 },
    ],
    thuis: [
      { titel: "Hooghouden", tekst: "Elke dag drie pogingen. Schrijf je beste score op." },
      { titel: "Muurpassen", tekst: "Vijf minuten per dag, alleen met links." },
    ],
  },
  {
    id: "jan",
    kort: "jan",
    naam: "januari",
    scores: [6, 5, 7, 5, 5],
    metingen: { sprint: 4.3, hooghouden: 30, druk: 4, links: 2, slalom: 12.0 },
    sessies: [
      { datum: "za 10 jan", aanwezig: true, focus: "Aannemen en meenemen" },
      { datum: "za 17 jan", aanwezig: false, focus: "Passen over de grond" },
      { datum: "za 24 jan", aanwezig: true, focus: "Een tegen een" },
      { datum: "za 31 jan", aanwezig: true, focus: "Afwerken" },
    ],
    samenvatting:
      "Een goede maand. Zijn aanname is beter en hij haalde alle drie de doelen. Een training gemist door ziekte, dat haalt hij in februari in.",
    besteMoment: "30 keer hooghouden. In december waren het er nog 21.",
    bericht: "Drie van de drie doelen gehaald, Jayden. Dat komt door het oefenen thuis. Ga zo door.",
    observaties: [
      "Eerste aanname gaat beter als hij tijd heeft.",
      "Werkt hard, ook als de oefening hem niet ligt.",
    ],
    werkpunten: [
      { titel: "Passen onder druk", tekst: "Speelt de bal te snel af als er iemand op hem afkomt." },
      { titel: "Linkerbeen", tekst: "Durft het nu in de oefening, nog niet in het partijtje." },
    ],
    doelenVolgende: [
      { tekst: "Hooghouden: 35 keer", meting: "hooghouden", waarde: 35 },
      { tekst: "Passen onder druk: 5 van 10", meting: "druk", waarde: 5 },
      { tekst: "Slalom onder 11,5 s", meting: "slalom", waarde: 11.5 },
    ],
    thuis: [
      { titel: "Muurpassen", tekst: "Tien minuten per dag, om en om links en rechts." },
      { titel: "Hooghouden", tekst: "Elke dag drie pogingen. Doel: 35." },
    ],
  },
  {
    id: "feb",
    kort: "feb",
    naam: "februari",
    scores: [6, 6, 7, 5, 6],
    metingen: { sprint: 4.21, hooghouden: 38, druk: 5, links: 2, slalom: 11.8 },
    sessies: [
      { datum: "za 7 feb", aanwezig: true, focus: "Passen onder druk" },
      { datum: "za 14 feb", aanwezig: true, focus: "Draaien met de bal" },
      { datum: "za 21 feb", aanwezig: true, focus: "Een tegen een" },
      { datum: "za 28 feb", aanwezig: true, focus: "Afwerken met links" },
    ],
    samenvatting:
      "Elke training aanwezig en zijn sprint is flink sneller. Passen onder druk gaat beter. De slalom is nog niet onder de 11,5 seconden.",
    besteMoment: "Je sprint ging van 4,30 naar 4,21 seconden. De snelste van de groep.",
    bericht: "Je was er elke keer, Jayden. Dat zie ik terug. Volgende maand gaan we vol voor je linkerbeen.",
    observaties: [
      "Sprint en acceleratie zijn duidelijk beter.",
      "Kijkt vaker op voordat hij de bal krijgt.",
    ],
    werkpunten: [
      { titel: "Afwerken met links", tekst: "Twee van de tien op doel. Dat moet omhoog." },
      { titel: "Slalom", tekst: "Neemt de bal te ver mee tussen de pionnen." },
    ],
    doelenVolgende: [
      { tekst: "Hooghouden: 45 keer", meting: "hooghouden", waarde: 45 },
      { tekst: "Sprint 20 meter onder 4,15 s", meting: "sprint", waarde: 4.15 },
      { tekst: "Passen onder druk: 7 van 10", meting: "druk", waarde: 7 },
    ],
    thuis: [
      { titel: "Schieten met links", tekst: "Twintig schoten per dag tegen een muur of op een doeltje." },
      { titel: "Hooghouden", tekst: "Elke dag drie pogingen. Doel: 45." },
    ],
  },
  {
    id: "mrt",
    kort: "mrt",
    naam: "maart",
    scores: [7, 6, 8, 5, 7],
    metingen: { sprint: 4.12, hooghouden: 52, druk: 6, links: 4, slalom: 11.9 },
    sessies: [
      { datum: "za 7 mrt", aanwezig: true, focus: "Aannemen met de buitenkant" },
      { datum: "za 14 mrt", aanwezig: true, focus: "Een tegen een" },
      { datum: "za 21 mrt", aanwezig: true, focus: "Afwerken met links" },
      { datum: "za 28 mrt", aanwezig: true, focus: "Passen onder druk" },
    ],
    samenvatting:
      "Jayden had een sterke maand. Hij was er elke training en zijn gemiddelde ging van 6,0 naar 6,6. Zijn grootste werkpunt is rustig blijven als er druk op hem staat.",
    besteMoment: "Die goal met links in het partijtje van 21 maart. Precies in de hoek.",
    bericht:
      "Je hebt deze maand hard gewerkt en dat zie ik. Blijf die actie naar binnen maken, ook als hij een keer mislukt. In april maken we je linkerbeen net zo goed als je rechter.",
    observaties: [
      "Bij de zware conditieoefening ging hij door toen anderen stopten.",
      "Zijn dribbel naar binnen is beter. Hij durft de actie sneller te maken.",
      "De eerste aanname met rechts lukt ook met een tegenstander dichtbij.",
    ],
    werkpunten: [
      { titel: "Passen onder druk", tekst: "Aannemen, hoofd omhoog, dan pas spelen. Nu nog te gehaast." },
      { titel: "Afwerken met links", tekst: "Elke training drie afwerkvormen met links." },
      { titel: "De vrije man zien", tekst: "Zoekt in combinaties vaak zelf de oplossing." },
    ],
    doelenVolgende: [
      { tekst: "Sprint 20 meter onder 4,10 s", meting: "sprint", waarde: 4.1 },
      { tekst: "Passen onder druk: 7 van 10", meting: "druk", waarde: 7 },
      { tekst: "Afwerken met links: 5 van 10", meting: "links", waarde: 5 },
    ],
    thuis: [
      { titel: "Muurpassen", tekst: "Tien minuten per dag. Om en om links en rechts, tel je fouten." },
      { titel: "Hooghouden", tekst: "Elke dag drie pogingen. Doel: 70." },
    ],
    advies: "Jayden is klaar voor een tweede training per week. De groep op donderdag past goed.",
  },
];

export const tafelvragen = [
  "Welke actie ging vandaag het best?",
  "Hoe vaak heb je met links geschoten?",
  "Wat zei Sam tegen jou na de oefening?",
];

/* Hulpfuncties */
export const fmt = (n: number, d = 1) => n.toFixed(d).replace(".", ",");
export const gem = (m: Maand) => m.scores.reduce((a, b) => a + b, 0) / m.scores.length;
export const aanwezig = (m: Maand) => m.sessies.filter((s) => s.aanwezig).length;

export function doelGehaald(d: Doel, m: Maand) {
  const def = METINGEN.find((x) => x.key === d.meting)!;
  const v = m.metingen[d.meting];
  return def.lagerIsBeter ? v < d.waarde : v >= d.waarde;
}

export function metingTekst(key: MetingKey, v: number) {
  const def = METINGEN.find((x) => x.key === key)!;
  const n = fmt(v, def.decimalen);
  if (def.eenheid === "/10") return `${n}/10`;
  if (def.eenheid === "s") return `${n} s`;
  return n;
}
