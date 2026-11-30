import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/cta";
import { RapportKaart } from "@/components/rapport";
import { btn } from "@/components/site";

export const metadata: Metadata = {
  title: "Maandrapport",
  description: "Elke maand een rapport over de voortgang van je kind, met scores, feedback van Sam en doelen.",
};

const inhoud = [
  { title: "Aanwezigheid", text: "Hoe vaak je kind er deze maand was." },
  { title: "Scores op vijf onderdelen", text: "Techniek, snelheid, mentaliteit, passing en afwerking, vergeleken met de maand ervoor." },
  { title: "Wat goed ging", text: "Concrete momenten uit de trainingen die Sam zijn opgevallen." },
  { title: "Waar we aan werken", text: "De punten die beter kunnen en hoe Sam die in de training aanpakt." },
  { title: "Doelen voor volgende maand", text: "Twee of drie doelen die je kunt meten, zodat je ziet of het lukt." },
];

export default function Rapport() {
  return (
    <>
      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <h1 className="font-head text-[36px] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-[46px]">
              Het maandrapport
            </h1>
            <p className="mt-5 text-[18px] leading-relaxed text-ink/80">
              Na elke maand schrijft Sam een rapport over je kind. Zo weet je als ouder wat er op
              het veld gebeurt, ook als je er niet bij staat.
            </p>

            <h2 className="mt-10 font-head text-[22px] font-bold text-navy">Wat erin staat</h2>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {inhoud.map((i) => (
                <div key={i.title} className="py-4">
                  <dt className="text-[17px] font-semibold text-ink">{i.title}</dt>
                  <dd className="mt-0.5 text-[16px] leading-relaxed text-ink/75">{i.text}</dd>
                </div>
              ))}
            </dl>

            <Link href="/rapport/voorbeeld" className={`${btn} mt-8`}>
              Bekijk het voorbeeldrapport
            </Link>
          </div>

          <div className="self-start rounded-2xl bg-mist p-5 sm:p-8 lg:sticky lg:top-28">
            <RapportKaart />
            <p className="mt-4 text-center text-[14px] text-ink/70">
              Voorbeeld. Naam en cijfers zijn verzonnen.
            </p>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
