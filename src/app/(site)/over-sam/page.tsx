import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/cta";
import { h2, lead, wrap } from "@/components/site";

export const metadata: Metadata = {
  title: "Over Sam",
  description:
    "Sam Eman speelde voor het nationale team van Aruba, traint jeugd bij SVV Scheveningen en begon Eman Academy voor persoonlijke voetbaltraining in Den Haag.",
};

const cv = [
  { label: "Als speler", value: "Nationaal team van Aruba, SVV Scheveningen, Spartaan ’20" },
  { label: "Als trainer", value: "JO13-1 van SVV Scheveningen (hoofdklasse), jeugd bij Spartaan ’20" },
  { label: "Diploma’s", value: "UEFA C, Fitness A. UEFA B volgt in 2026." },
  { label: "Netwerk", value: "Contacten met scouts en jeugdopleidingen, onder meer van ADO Den Haag, Sparta en Feyenoord" },
];

const principes = [
  {
    titel: "Durven",
    tekst: "Een actie die mislukt is beter dan een bal die je niet durft te vragen. Sam beloont lef, niet alleen het resultaat.",
  },
  {
    titel: "Altijd een bal",
    tekst: "Op straat sta je nooit stil. In de training ook niet: elke oefening begint met een bal aan de voet.",
  },
  {
    titel: "Eerlijk",
    tekst: "Sam zegt wat goed gaat en wat beter kan. Tegen het kind en tegen de ouder. Vriendelijk, maar zonder omwegen.",
  },
  {
    titel: "Twee benen",
    tekst: "Wie alleen met rechts kan, is makkelijk te verdedigen. Elke training wordt er met links gewerkt.",
  },
];

export default function OverSam() {
  return (
    <>
      <section className="pb-16 pt-10 sm:pt-14">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative">
              <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[28px] bg-sun" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-mist">
                <Image
                  src="/sam.jpg"
                  alt="Sam Eman met een teamgenoot en de beker na een gewonnen finale op Aruba"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-[45%_center]"
                />
              </div>
            </div>
          </div>

          <div>
            <h1 className="font-head text-[44px] font-extrabold leading-[1] tracking-[-0.03em] text-navy sm:text-[62px]">
              Sam Eman
            </h1>
            <p className={`${lead} mt-4 font-semibold text-ink/80`}>
              Oprichter en trainer. Opgegroeid op Aruba, nu in Den Haag.
            </p>
            <div className="mt-8 space-y-5 text-[18px] leading-relaxed text-ink/85">
              <p>
                Sam is opgegroeid op Aruba. Vanaf zijn zesde stond hij elke dag op straat te voetballen,
                tot het donker werd. Daar leerde hij wat je in Zuid-Amerika overal ziet: spelen met
                plezier, de bal willen hebben en durven een actie te maken. Later speelde hij voor het
                nationale team van Aruba.
              </p>
              <p>
                Twee jaar geleden verhuisde hij naar Nederland. Hij voetbalde bij SVV Scheveningen en
                Spartaan ’20 en ging daar ook jeugdteams trainen, waaronder de JO13-1 van Scheveningen
                in de hoofdklasse.
              </p>
              <p>
                Als jeugdtrainer zag hij steeds hetzelfde. In een groep van achttien krijgt een kind
                weinig persoonlijke aandacht. Wie iets extra’s nodig heeft, krijgt dat op de club
                meestal niet. Daarom begon hij Eman Academy, met groepen van maximaal vijf spelers.
              </p>
              <p>
                Zijn trainingen zijn pittig. Sam verwacht dat je je best doet en hij zegt eerlijk wat
                beter kan. Kinderen die graag willen leren, zijn bij hem op hun plek.
              </p>
            </div>

            <dl className="mt-12 divide-y divide-line border-y border-line">
              {cv.map((item) => (
                <div key={item.label} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <dt className="text-[15px] font-bold uppercase tracking-wider text-navy">{item.label}</dt>
                  <dd className="text-[17px] text-ink/85">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="veld py-16 text-white sm:py-24">
        <div className={wrap}>
          <blockquote className="max-w-5xl font-head text-[30px] font-bold leading-[1.15] tracking-tight sm:text-[44px]">
            “Ik wil dat kinderen de bal <span className="text-sun">willen</span> hebben. Niet dat ze hem
            zo snel mogelijk kwijt willen.”
          </blockquote>
          <p className="mt-6 text-[16px] font-semibold text-white/70">Sam Eman</p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} max-w-3xl text-navy`}>Zo traint Sam</h2>
          <p className={`${lead} mt-5 max-w-2xl text-ink/75`}>
            Vier dingen die je in elke training terugziet.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principes.map((p, i) => (
              <div key={p.titel} className={`rounded-[24px] p-7 ${i === 0 ? "bg-sun" : "bg-cream"}`}>
                <span className="font-display text-[48px] leading-none text-navy">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-head text-[22px] font-extrabold tracking-tight text-ink">{p.titel}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/80">{p.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16`}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
            <Image
              src="/actie.jpg"
              alt="Kopduel tijdens een wedstrijd op het veld van SVV Scheveningen"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-head text-[28px] font-extrabold leading-tight tracking-tight text-navy sm:text-[34px]">
              Hogerop willen?
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/80">
              Sam traint zelf op hoog niveau en kent de weg. Spelers die de stap naar een
              selectieteam of jeugdopleiding willen maken, helpt hij met eerlijk advies over
              wanneer en hoe.
            </p>
          </div>
        </div>
      </section>

      <Cta titel="Maak kennis met Sam" />
    </>
  );
}
