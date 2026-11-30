import type { Metadata } from "next";
import Link from "next/link";
import { Vragen, vragenVan } from "@/components/blocks";
import Cta from "@/components/cta";
import { RapportKaart, metingen } from "@/components/rapport";
import { btn, h2, lead, wrap } from "@/components/site";

export const metadata: Metadata = {
  title: "Maandrapport",
  description:
    "Elke maand een rapport over je kind: voor de speler, voor de ouder en voor de trainer. Met scores, metingen, doelen en oefeningen voor thuis.",
};

const lezers = [
  {
    wie: "De speler",
    vraag: "“Word ik beter?”",
    kleur: "bg-sun",
    tekst: "Een eigen pagina in gewone taal. Kinderen lezen hem zelf en willen volgende maand een hoger cijfer.",
    punten: [
      "Je sterkste moment van de maand",
      "Mijlpalen die je hebt gehaald",
      "Eén uitdaging voor volgende maand",
      "Twee oefeningen voor thuis",
      "Een persoonlijk bericht van Sam",
    ],
  },
  {
    wie: "De ouder",
    vraag: "“Hoe gaat het nou echt?”",
    kleur: "bg-navy text-white",
    tekst: "In dertig seconden weten waar je kind staat. Zonder voetbaltaal, met een duidelijke volgende stap.",
    punten: [
      "Samenvatting in drie zinnen",
      "Aanwezigheid en voortgang over de maanden",
      "Hoe je thuis kunt helpen",
      "Vragen die je aan tafel kunt stellen",
      "Advies over de club of een volgende stap",
    ],
  },
  {
    wie: "De trainer",
    vraag: "“Wat trainen we nu?”",
    kleur: "bg-cream",
    tekst: "Cijfers en metingen per onderdeel. Daarmee bepaalt Sam waar de training de komende maand op draait.",
    punten: [
      "Cijfer per onderdeel, met vorige maand",
      "Vijf vaste metingen, elke maand dezelfde",
      "Wat Sam in de trainingen zag",
      "Werkpunten en hoe hij ze aanpakt",
      "Drie meetbare doelen",
    ],
  },
];

const jaar = [
  { wanneer: "Week 1", wat: "Proeftraining en nulmeting. Sam ziet waar je kind staat." },
  { wanneer: "Week 4", wat: "Eerste maandrapport, via WhatsApp als pdf." },
  { wanneer: "Elke maand", wat: "Nieuw rapport, met dezelfde metingen ernaast." },
  { wanneer: "Elk kwartaal", wat: "Tien minuten gesprek met Sam na de training." },
  { wanneer: "Na een jaar", wat: "Jaaroverzicht: twaalf maanden voortgang op één pagina." },
];

export default function Rapport() {
  return (
    <>
      <section className="pb-14 pt-10 sm:pt-14">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16`}>
          <div>
            <h1 className="font-head text-[44px] font-extrabold leading-[1] tracking-[-0.03em] text-navy sm:text-[62px]">
              Je ziet <span className="marker">wat</span> je kind leert. Elke maand.
            </h1>
            <p className={`${lead} mt-6 text-ink/80`}>
              Na elke maand schrijft Sam een rapport. Zo weet je wat er op het veld gebeurt, ook als
              je er niet bij staat. En je kind ziet zelf dat het beter wordt.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/rapport/voorbeeld" className={btn}>
                Bekijk een voorbeeldrapport
              </Link>
            </div>
          </div>
          <div className="rounded-[28px] bg-sand p-6 sm:p-10">
            <div className="mx-auto max-w-[420px] rotate-1">
              <RapportKaart />
            </div>
            <p className="mt-5 text-center text-[14px] text-ink/70">Voorbeeld. Naam en cijfers zijn verzonnen.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} max-w-3xl text-navy`}>Eén rapport, drie lezers</h2>
          <p className={`${lead} mt-5 max-w-2xl text-ink/75`}>
            Een kind, een ouder en een trainer willen elk iets anders weten. Daarom heeft het rapport
            voor elk een eigen deel.
          </p>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {lezers.map((l) => (
              <article key={l.wie} className={`flex flex-col rounded-[24px] p-7 sm:p-8 ${l.kleur}`}>
                <h3 className="font-head text-[26px] font-extrabold tracking-tight">{l.wie}</h3>
                <p className="mt-1 font-head text-[18px] font-semibold opacity-75">{l.vraag}</p>
                <p className="mt-4 text-[16px] leading-relaxed opacity-85">{l.tekst}</p>
                <ul className="mt-6 space-y-2.5 border-t border-current/15 pt-5 text-[15px]">
                  {l.punten.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
          <div>
            <h2 className={`${h2} text-navy`}>Gemeten, niet gegokt</h2>
            <p className={`${lead} mt-5 text-ink/75`}>
              Elke maand doet je kind dezelfde vijf tests. Zo zie je niet alleen wat Sam vindt, maar
              ook wat de stopwatch zegt.
            </p>
          </div>
          <div className="overflow-hidden rounded-[24px] bg-cream">
            <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-navy px-5 py-4 text-[13px] font-bold uppercase tracking-wider text-white/80 sm:px-7">
              <span>Test</span>
              <span>Februari</span>
              <span className="text-sun">Maart</span>
            </div>
            {metingen.map((m) => (
              <div key={m.test} className="grid grid-cols-[1.4fr_1fr_1fr] items-center border-t border-line px-5 py-4 sm:px-7">
                <span>
                  <span className="block text-[15px] font-bold text-ink sm:text-[16px]">{m.test}</span>
                  <span className="block text-[13px] text-ink/60">{m.uitleg}</span>
                </span>
                <span className="tabular-nums text-ink/60">
                  {m.vorig} <span className="text-[13px]">{m.eenheid}</span>
                </span>
                <span className={`font-bold tabular-nums ${m.beter ? "text-grass" : "text-ink/70"}`}>
                  {m.nu} <span className="text-[13px] font-semibold">{m.eenheid}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="veld py-16 text-white sm:py-24">
        <div className={wrap}>
          <h2 className={h2}>Zo gaat het in een jaar</h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {jaar.map((j, i) => (
              <li key={j.wanneer} className="relative border-t-4 border-sun pt-5">
                <span className="font-display text-[20px] tracking-wide text-sun">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-1 font-head text-[20px] font-bold">{j.wanneer}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{j.wat}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">
              Lees een heel rapport
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/80">
              Het voorbeeld van Jayden (11) laat alle drie de delen zien: voor hem, voor zijn ouders
              en voor Sam.
            </p>
            <Link href="/rapport/voorbeeld" className={`${btn} mt-7`}>
              Open het voorbeeldrapport
            </Link>
          </div>
          <div>
            <Vragen items={vragenVan("Over het maandrapport")} />
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
