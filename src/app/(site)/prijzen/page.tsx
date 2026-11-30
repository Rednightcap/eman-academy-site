import type { Metadata } from "next";
import Link from "next/link";
import { Garantie, PrijsKaarten, Vragen, vragenVan } from "@/components/blocks";
import Cta from "@/components/cta";
import { Check } from "@/components/icons";
import { btn, h2, lead, wrap } from "@/components/site";
import { vergelijking, voorwaarden } from "@/content/site";

export const metadata: Metadata = {
  title: "Prijzen",
  description:
    "Jaarplan €99 per maand, Flex €125 per maand of privétraining voor €49 per sessie. Begin met een proeftraining van €14,99, niet goed is geld terug.",
};

function Cel({ v }: { v: string | boolean }) {
  if (v === true)
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-navy text-sun" aria-label="Ja">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  if (v === false) return <span className="text-ink/35" aria-label="Nee">—</span>;
  return <span>{v}</span>;
}

export default function Prijzen() {
  return (
    <>
      <section className="pb-12 pt-10 sm:pt-14">
        <div className={wrap}>
          <h1 className="max-w-4xl font-head text-[44px] font-extrabold leading-[1] tracking-[-0.03em] text-navy sm:text-[62px]">
            Wat kost het?
          </h1>
          <p className={`${lead} mt-6 max-w-2xl text-ink/80`}>
            Iedereen begint met een proeftraining. Daarna kies je een van de drie mogelijkheden
            hieronder. Geen inschrijfgeld, geen verborgen kosten.
          </p>
        </div>
      </section>

      {/* PROEFTRAINING */}
      <section className="pb-14">
        <div className={wrap}>
          <div className="grid overflow-hidden rounded-[28px] bg-sun md:grid-cols-[auto_1fr_auto] md:items-center">
            <div className="bg-navy px-8 py-8 text-center md:py-10">
              <p className="text-[14px] font-bold uppercase tracking-wider text-sun">Stap 1</p>
              <p className="mt-1 font-display text-[80px] leading-[0.85] text-white">€14,99</p>
              <p className="mt-1 text-[14px] font-semibold text-white/75">eenmalig</p>
            </div>
            <div className="px-8 py-8">
              <h2 className="font-head text-[26px] font-extrabold tracking-tight text-ink sm:text-[30px]">Proeftraining</h2>
              <ul className="mt-3 grid gap-2 text-[16px] text-ink/85 sm:grid-cols-2">
                {[
                  "Een uur meetrainen in een groep",
                  "Sam bepaalt welke groep past",
                  "Na afloop kort gesprek met Sam",
                  "Niet goed? Geld terug",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-navy" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-8 pb-8 md:pb-0 md:pr-10">
              <Link href="/aanmelden?plan=proef" className={btn}>
                Proeftraining boeken
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PLANNEN */}
      <section className="bg-cream py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} text-navy`}>Stap 2: kies hoe je verder wilt</h2>
          <p className={`${lead} mt-4 max-w-2xl text-ink/75`}>
            Je hoeft pas te kiezen na de proeftraining. Sam geeft advies, jij beslist.
          </p>
          <div className="mt-14">
            <PrijsKaarten />
          </div>
        </div>
      </section>

      {/* VERGELIJKING + REKENVOORBEELD */}
      <section className="py-16 sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-14`}>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">Naast elkaar</h2>
            <div className="mt-6 overflow-x-auto rounded-[22px] bg-cream">
              <table className="w-full min-w-[520px] text-left text-[15px] sm:text-[16px]">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="p-4 font-semibold sm:px-6" />
                    <th className="p-4 font-bold text-sun sm:px-6">Jaarplan</th>
                    <th className="p-4 font-bold sm:px-6">Flex</th>
                    <th className="p-4 font-bold sm:px-6">Privé</th>
                  </tr>
                </thead>
                <tbody>
                  {vergelijking.map((r) => (
                    <tr key={r.wat} className="border-t border-line">
                      <th scope="row" className="p-4 font-semibold text-ink sm:px-6">{r.wat}</th>
                      <td className="bg-white/60 p-4 font-semibold text-navy sm:px-6"><Cel v={r.jaar} /></td>
                      <td className="p-4 text-ink/80 sm:px-6"><Cel v={r.flex} /></td>
                      <td className="p-4 text-ink/80 sm:px-6"><Cel v={r.prive} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="self-start rounded-[24px] bg-navy p-8 text-white">
            <h2 className="font-head text-[24px] font-extrabold tracking-tight">Wat kost een jaar?</h2>
            <dl className="mt-6 space-y-4 text-[16px]">
              <div className="flex justify-between gap-4 border-b border-white/15 pb-4">
                <dt className="text-white/80">12 maanden Flex</dt>
                <dd className="font-bold tabular-nums">€1.500</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-4">
                <dt className="text-white/80">12 maanden Jaarplan</dt>
                <dd className="font-bold tabular-nums">€1.188</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-sun">Je bespaart</dt>
                <dd className="font-display text-[40px] leading-none text-sun">€312</dd>
              </div>
            </dl>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75">
              Plus kleding en bidon erbij. Per training betaal je met het Jaarplan ongeveer €23,
              minder dan de helft van een privéles.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className={wrap}>
          <Garantie />
        </div>
      </section>

      {/* EXTRA + VOORWAARDEN */}
      <section className="bg-sand py-16 sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <div className="space-y-5">
            <div className="rounded-[22px] bg-cream p-7">
              <h2 className="font-head text-[21px] font-bold text-navy">Vaker trainen</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-ink/80">
                Met een abonnement boek je een extra groepstraining voor €25, als er plek is. Of
                combineer met een privétraining van €49.
              </p>
            </div>
            <div className="rounded-[22px] bg-cream p-7">
              <h2 className="font-head text-[21px] font-bold text-navy">Broer of zus erbij</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-ink/80">
                Het tweede kind krijgt 10% korting op het abonnement.
              </p>
            </div>
          </div>
          <div>
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">Voorwaarden</h2>
            <ul className="mt-6 space-y-4 text-[16px] leading-relaxed text-ink/85">
              {voorwaarden.map((v) => (
                <li key={v} className="flex gap-3">
                  <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-navy" aria-hidden />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={wrap}>
          <div className="max-w-4xl">
            <h2 className="font-head text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">Vragen over betalen</h2>
            <div className="mt-6">
              <Vragen items={vragenVan("Over prijzen en betalen")} />
            </div>
          </div>
        </div>
      </section>

      <Cta titel="Begin met één training" />
    </>
  );
}
