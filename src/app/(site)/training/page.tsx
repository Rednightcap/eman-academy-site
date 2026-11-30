import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MeerLink, Vragen, vragenVan } from "@/components/blocks";
import Cta from "@/components/cta";
import { Check } from "@/components/icons";
import { btn, h2, lead, wrap } from "@/components/site";
import { LOCATIE, meenemen, opbouw, rooster } from "@/content/site";

export const metadata: Metadata = {
  title: "Training",
  description:
    "Een uur voetbaltraining met maximaal vijf spelers in Den Haag. Voor wie het is, hoe een training gaat en wanneer we trainen.",
};

export default function Training() {
  return (
    <>
      <section className="pb-14 pt-10 sm:pt-14">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <div>
            <h1 className="font-head text-[44px] font-extrabold leading-[1] tracking-[-0.03em] text-navy sm:text-[62px]">
              Een uur met de bal. <span className="marker">Vijf spelers.</span> Eén trainer.
            </h1>
            <p className={`${lead} mt-6 text-ink/80`}>
              Er wordt weinig stilgestaan. Elke week staat één vaardigheid centraal, en die oefent je
              kind net zo lang tot het lukt.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["60", "minuten"],
                ["5", "spelers max"],
                ["52", "weken per jaar"],
              ].map(([n, t]) => (
                <div key={t} className="rounded-2xl bg-cream p-4">
                  <p className="font-display text-[44px] leading-none text-navy">{n}</p>
                  <p className="mt-1 text-[14px] font-semibold text-ink/70">{t}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-mist">
            <Image
              src="/actie.jpg"
              alt="Kopduel tijdens een wedstrijd op het veld van SVV Scheveningen"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-3 lg:gap-10`}>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy">Voor wie</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
              Jongens en meiden van 7 tot 14 jaar die beter willen worden. Je hoeft niet in een
              selectieteam te spelen. Je moet wel zin hebben om te trainen.
            </p>
          </div>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy">Naast de club</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
              Je kind blijft bij het eigen team. Hier werkt het aan de dingen waar op de club geen
              tijd voor is: techniek, durf, de zwakke voet.
            </p>
          </div>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy">Groepsindeling</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
              Sam deelt in op leeftijd én niveau. Na de proeftraining hoor je welke groep past, zodat
              je kind wordt uitgedaagd maar niet overvraagd.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} text-navy`}>Hoe een training gaat</h2>
          <p className={`${lead} mt-4 max-w-2xl text-ink/75`}>De inhoud wisselt per week. De opbouw is altijd zo.</p>
          <ol className="relative mt-12 grid gap-4 lg:grid-cols-5">
            {opbouw.map((o, i) => (
              <li key={o.titel} className={`flex flex-col rounded-[22px] p-6 ${i === 2 ? "bg-navy text-white" : "bg-cream"}`}>
                <span className={`font-display text-[30px] leading-none ${i === 2 ? "text-sun" : "text-navy"}`}>
                  {o.min} min
                </span>
                <h3 className="mt-4 font-head text-[19px] font-bold leading-tight">{o.titel}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${i === 2 ? "text-white/80" : "text-ink/75"}`}>{o.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="rooster" className="bg-sand py-16 sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
          <div>
            <h2 className={`${h2} text-navy`}>Wanneer en waar</h2>
            <p className={`${lead} mt-5 text-ink/80`}>
              Het hele jaar door, ook in de schoolvakanties. {LOCATIE.uitleg}
            </p>
            <div className="mt-8 rounded-[22px] bg-cream p-6">
              <h3 className="font-head text-[19px] font-bold text-ink">Groep vol?</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink/80">
                Dan kom je op de wachtlijst. Zodra er een plek vrijkomt, hoor je het als eerste. Of je
                kiest een andere dag.
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-[24px] bg-white">
            <div className="grid grid-cols-[1fr_1.2fr_1fr_auto] gap-3 bg-navy px-5 py-4 text-[13px] font-bold uppercase tracking-wider text-white/80 sm:px-7">
              <span>Dag</span>
              <span>Tijd</span>
              <span>Leeftijd</span>
              <span className="w-[86px] text-right">Plek</span>
            </div>
            <ul>
              {rooster.map((r) => (
                <li
                  key={r.dag + r.tijd}
                  className="grid grid-cols-[1fr_1.2fr_1fr_auto] items-center gap-3 border-t border-line px-5 py-4 text-[15px] sm:px-7 sm:text-[16px]"
                >
                  <span className="font-bold text-ink">{r.dag}</span>
                  <span className="tabular-nums text-ink/80">{r.tijd}</span>
                  <span className="text-ink/80">{r.groep}</span>
                  <span className="w-[86px] text-right">
                    {r.status === "vol" ? (
                      <span className="rounded-full bg-mist px-2.5 py-1 text-[13px] font-bold text-ink/60">Wachtlijst</span>
                    ) : (
                      <span className="rounded-full bg-grass/15 px-2.5 py-1 text-[13px] font-bold text-grass">Plek vrij</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">Wat neem je mee</h2>
            <ul className="mt-6 space-y-3 text-[17px] text-ink/85">
              {meenemen.map((m) => (
                <li key={m} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun text-navy">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[16px] text-ink/70">Ballen, pionnen en doeltjes zijn er.</p>
            <div className="mt-10 rounded-[22px] bg-navy p-7 text-white">
              <p className="font-head text-[20px] font-bold">Na elke maand: het rapport</p>
              <p className="mt-2 text-[16px] leading-relaxed text-white/80">
                Wat in de training gebeurt, lees je terug. Met cijfers, metingen en doelen.
              </p>
              <div className="mt-5">
                <MeerLink href="/rapport" light>
                  Zo werkt het maandrapport
                </MeerLink>
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">Veelgestelde vragen</h2>
            <div className="mt-6">
              <Vragen items={vragenVan("Over de training")} />
            </div>
            <Link href="/aanmelden" className={`${btn} mt-8`}>
              Proeftraining boeken
            </Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
