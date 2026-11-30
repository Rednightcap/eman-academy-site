import type { Metadata } from "next";
import Link from "next/link";
import { btn } from "@/components/site";

export const metadata: Metadata = {
  title: "Prijzen",
  description: "Jaarplan €99 per maand, Flex €125 per maand of privétraining voor €49 per sessie. Proeftraining €14,99.",
};

const plans = [
  {
    name: "Jaarplan",
    price: "€99",
    unit: "per maand",
    note: "Voordeligst. Contract van 12 maanden.",
    features: [
      "Elke week een groepstraining",
      "Maximaal 5 spelers",
      "60 minuten per training",
      "Trainingsshirt, trainingsbroek en bidon inbegrepen",
    ],
    featured: true,
  },
  {
    name: "Flex",
    price: "€125",
    unit: "per maand",
    note: "Per maand opzegbaar.",
    features: ["Elke week een groepstraining", "Maximaal 5 spelers", "60 minuten per training"],
  },
  {
    name: "Privétraining",
    price: "€49",
    unit: "per sessie",
    note: "Geen abonnement nodig.",
    features: ["Een op een met Sam", "60 minuten, afgestemd op de speler", "Dag en tijd in overleg"],
  },
];

export default function Prijzen() {
  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-head text-[36px] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-[46px]">
          Prijzen
        </h1>
        <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink/80">
          Begin met een proeftraining van €14,99. Bevalt het, dan kies je daarna een van de
          onderstaande mogelijkheden.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-xl border bg-white p-7 ${
                p.featured ? "border-navy border-t-[6px]" : "border-line"
              }`}
            >
              <h2 className="font-head text-[22px] font-bold text-ink">{p.name}</h2>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="font-head text-[44px] font-extrabold leading-none tracking-tight text-navy">
                  {p.price}
                </span>
                <span className="text-[15px] text-ink/70">{p.unit}</span>
              </p>
              <p className="mt-2 text-[15px] text-ink/70">{p.note}</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6 text-[16px] text-ink/85">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <svg viewBox="0 0 16 16" className="mt-1.5 h-3.5 w-3.5 shrink-0 text-navy" aria-hidden>
                      <path d="M2 8.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-xl bg-white p-7 sm:flex-row sm:items-center">
          <div>
            <p className="font-head text-[20px] font-bold text-ink">Proeftraining voor €14,99</p>
            <p className="mt-1 text-[16px] text-ink/75">
              Je kind traint één keer mee in een groep. Je zit nergens aan vast.
            </p>
          </div>
          <Link href="/aanmelden" className={btn}>
            Proeftraining boeken
          </Link>
        </div>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-head text-[20px] font-bold text-navy">Vaker trainen</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink/80">
              Met een abonnement kun je extra trainingen bijboeken voor €25 per keer, als er plek
              is in een groep.
            </p>
          </div>
          <div>
            <h2 className="font-head text-[20px] font-bold text-navy">Voorwaarden</h2>
            <ul className="mt-3 space-y-3 text-[16px] leading-relaxed text-ink/80">
              <li>
                Het jaarplan loopt 12 maanden en betaal je per maand. De kleding en bidon krijg je
                na de tweede maand. Na 12 maanden loopt het door als Flex (€125 per maand), tenzij
                je een nieuw jaarplan afsluit.
              </li>
              <li>
                Flex zeg je op vóór de 15e van de maand. Het stopt dan aan het einde van de
                volgende maand. Na de eerste maand is een trainingsshirt verplicht (€35).
              </li>
              <li>Alle trainingen zijn onder voorbehoud van beschikbaarheid.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
