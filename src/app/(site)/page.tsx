import Image from "next/image";
import Link from "next/link";
import { Garantie, MeerLink, PrijsKaarten, Vragen } from "@/components/blocks";
import Cta from "@/components/cta";
import { Check, WhatsAppIcon } from "@/components/icons";
import { RapportKaart } from "@/components/rapport";
import { WA_PROEF, btn, btnGhost, h2, lead, wrap } from "@/components/site";
import { faq, opbouw, stappen } from "@/content/site";

const vergelijk = [
  { wat: "Spelers per trainer", club: "Vaak 12 tot 18", eman: "Maximaal 5" },
  { wat: "Persoonlijke aanwijzingen", club: "Als er tijd is", eman: "Elke training, per speler" },
  { wat: "Voortgang zichtbaar", club: "Nauwelijks", eman: "Elke maand een rapport" },
  { wat: "Training in de vakanties", club: "Meestal niet", eman: "Ja, het hele jaar" },
  { wat: "Contact met de trainer", club: "Langs de lijn", eman: "Direct via WhatsApp" },
];

const homeVragen = [faq[0].vragen[3], faq[1].vragen[0], faq[1].vragen[1], faq[3].vragen[0]];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pb-14 pt-8 sm:pt-12 lg:pb-20">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14`}>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-[14px] font-semibold text-navy">
              <span className="h-2 w-2 rounded-full bg-grass" />
              Den Haag · 7 tot 14 jaar · het hele jaar door
            </p>
            <h1 className="mt-6 font-head text-[44px] font-extrabold leading-[0.98] tracking-[-0.03em] text-navy sm:text-[64px] lg:text-[78px]">
              Elke maand <span className="marker">zichtbaar beter</span> op het veld.
            </h1>
            <p className={`${lead} mt-6 max-w-xl text-ink/80`}>
              Voetbaltraining bij Sam Eman, in groepjes van <strong className="text-ink">maximaal vijf</strong>.
              Hij kent elk kind bij naam, ziet elke actie en zet het elke maand op papier.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/aanmelden" className={btn}>
                Proeftraining boeken · €14,99
              </Link>
              <a href={WA_PROEF} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <WhatsAppIcon />
                App Sam
              </a>
            </div>
            <ul className="mt-8 grid gap-2.5 text-[15px] font-medium text-ink/80 sm:grid-cols-2">
              {["Niet goed? Geld terug", "Naast je eigen club", "Sam reageert binnen 24 uur", "Elke maand een rapport"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-navy text-sun">
                    <Check className="h-3 w-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-navy sm:aspect-[5/5] lg:aspect-[4/5]">
              <Image
                src="/hero-bg.jpg"
                alt="Een speler neemt de bal mee over het gras"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[28%_center]"
              />
            </div>
            <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-[20px] bg-sun py-3 pl-3 pr-6 shadow-[0_20px_40px_-20px_rgba(15,38,69,0.6)] sm:-left-8 sm:bottom-10">
              <span className="font-display text-[76px] leading-[0.8] text-navy">5</span>
              <span className="font-head text-[17px] font-extrabold leading-tight text-navy">
                spelers
                <br />
                maximaal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DRIE USP'S */}
      <section className="bg-cream py-16 sm:py-24">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:items-end">
            <h2 className={`${h2} text-navy`}>Drie dingen die je kind op de club niet krijgt</h2>
            <p className={`${lead} text-ink/75 lg:pb-2`}>
              De club is voor het team. Bij Eman Academy draait het om jouw kind: wat het al kan,
              wat beter moet en hoe snel het gaat.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <article className="veld flex flex-col rounded-[24px] p-7 text-white">
              <p className="font-display text-[22px] tracking-wide text-sun">01 · De trainer</p>
              <div className="flex flex-1 flex-col justify-center py-6">
                <p className="font-display text-[64px] leading-[0.9] text-white sm:text-[76px]">Aruba</p>
                <p className="my-1 font-display text-[34px] leading-none text-sun">↓</p>
                <p className="font-display text-[64px] leading-[0.9] text-white sm:text-[76px]">Den Haag</p>
              </div>
              <h3 className="font-head text-[26px] font-extrabold leading-tight tracking-tight">
                Sam kent je kind persoonlijk
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">
                Speelde voor het nationale team van Aruba en neemt de Zuid-Amerikaanse
                straatvoetbal-mentaliteit mee: durven, de bal willen, plezier in het spel. Hij traint
                zelf, elke groep, elke week.
              </p>
            </article>

            <article className="flex flex-col rounded-[24px] bg-sun p-7">
              <p className="font-display text-[22px] tracking-wide text-navy">02 · De groep</p>
              <div className="flex flex-1 items-center py-4">
                <span className="font-display text-[200px] leading-[0.8] text-navy">5</span>
                <span className="ml-3 font-head text-[22px] font-extrabold leading-tight text-navy">
                  kinderen,
                  <br />
                  nooit meer
                </span>
              </div>
              <h3 className="font-head text-[26px] font-extrabold leading-tight tracking-tight text-ink">
                Een uur lang aan de bal
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/85">
                Geen rijen, geen wachten. Met vijf spelers is je kind steeds aan de beurt en krijgt
                het elke training aanwijzingen die over hém gaan.
              </p>
            </article>

            <article className="flex flex-col rounded-[24px] bg-white p-7">
              <p className="font-display text-[22px] tracking-wide text-navy">03 · Het bewijs</p>
              <div className="my-4 rounded-2xl bg-paper p-3">
                <RapportKaart compact />
              </div>
              <h3 className="font-head text-[26px] font-extrabold leading-tight tracking-tight text-ink">
                Elke maand zwart op wit
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/80">
                Een rapport met cijfers, metingen en doelen. Voor jou als ouder, maar ook voor je kind:
                het ziet zelf dat het beter wordt.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* VERGELIJKING */}
      <section className="py-16 sm:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
          <div>
            <h2 className={`${h2} text-navy`}>Wat is het verschil met de club?</h2>
            <p className={`${lead} mt-5 text-ink/75`}>
              Je kind blijft gewoon bij het eigen team spelen. Hier traint het extra, op de punten
              waar op de club geen tijd voor is.
            </p>
          </div>
          <div className="overflow-hidden rounded-[24px] bg-cream">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-navy text-[14px] font-bold text-white sm:text-[15px]">
              <span className="p-4 sm:px-6" />
              <span className="p-4 text-white/70 sm:px-6">Op de club</span>
              <span className="bg-navy-deep p-4 text-sun sm:px-6">Eman Academy</span>
            </div>
            {vergelijk.map((r) => (
              <div key={r.wat} className="grid grid-cols-[1.1fr_1fr_1fr] border-t border-line text-[14px] sm:text-[16px]">
                <span className="p-4 font-semibold text-ink sm:px-6">{r.wat}</span>
                <span className="p-4 text-ink/60 sm:px-6">{r.club}</span>
                <span className="bg-white/60 p-4 font-semibold text-navy sm:px-6">{r.eman}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAM */}
      <section className="veld py-16 text-white sm:py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[28px] bg-sun" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
              <Image
                src="/sam.jpg"
                alt="Sam Eman met een teamgenoot en de beker na een gewonnen finale op Aruba"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[45%_30%]"
              />
            </div>
          </div>
          <div>
            <h2 className={h2}>
              Van straatvoetbal op Aruba naar het <span className="text-sun">nationale team</span>
            </h2>
            <blockquote className="mt-8 border-l-4 border-sun pl-6 font-head text-[22px] font-semibold leading-snug sm:text-[26px]">
              “Op Aruba speel je tot het donker wordt. Je durft, je probeert iets, en lukt het niet,
              dan probeer je het opnieuw. Dat wil ik deze kinderen ook geven.”
            </blockquote>
            <p className="mt-4 text-[15px] font-semibold text-white/70">Sam Eman, oprichter en trainer</p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              {[
                ["Speler", "Nationaal team Aruba"],
                ["Club", "SVV Scheveningen"],
                ["Trainer", "JO13-1 Scheveningen"],
                ["Diploma", "UEFA C · Fitness A"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[13px] font-bold uppercase tracking-wider text-sun">{k}</dt>
                  <dd className="mt-1 font-head text-[16px] font-bold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <MeerLink href="/over-sam" light>
                Lees het verhaal van Sam
              </MeerLink>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section className="py-16 sm:py-24">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className={`${h2} text-navy`}>Zo ziet een uur bij Sam eruit</h2>
            <p className={`${lead} text-ink/75`}>
              Weinig praten, veel spelen. Elke week staat één vaardigheid centraal.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="relative min-h-[300px] overflow-hidden rounded-[24px]">
              <Image
                src="/actie.jpg"
                alt="Kopduel tijdens een wedstrijd op het veld van SVV Scheveningen"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <ol className="rounded-[24px] bg-cream p-3">
              {opbouw.map((o, i) => (
                <li key={o.titel} className={`flex gap-5 rounded-2xl p-4 ${i % 2 === 0 ? "bg-white/70" : ""}`}>
                  <span className="w-[68px] shrink-0 font-display text-[24px] leading-none text-navy">{o.min}</span>
                  <span>
                    <span className="block font-head text-[17px] font-bold text-ink">{o.titel}</span>
                    <span className="mt-0.5 block text-[15px] leading-snug text-ink/70">{o.tekst}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-8">
            <MeerLink href="/training">Trainingstijden en meer over de training</MeerLink>
          </div>
        </div>
      </section>

      {/* MAANDRAPPORT */}
      <section className="bg-sand py-16 sm:py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
          <div className="order-2 lg:order-1">
            <div className="mx-auto max-w-[460px] -rotate-1">
              <RapportKaart />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className={`${h2} text-navy`}>Eén rapport, drie lezers</h2>
            <p className={`${lead} mt-5 text-ink/75`}>
              Na elke maand schrijft Sam een rapport. Niet een paar vinkjes, maar een echt verslag.
            </p>
            <dl className="mt-8 space-y-5">
              {[
                ["Voor je kind", "Wat ging er goed, welke mijlpaal is gehaald, en de uitdaging voor volgende maand."],
                ["Voor jou als ouder", "In dertig seconden weten waar je kind staat, en hoe je thuis kunt helpen."],
                ["Voor de trainer", "Cijfers en metingen per onderdeel, zodat de volgende maand precies daarop traint."],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4">
                  <span className="mt-1 h-6 w-1.5 shrink-0 rounded-full bg-navy" />
                  <div>
                    <dt className="font-head text-[19px] font-bold text-ink">{k}</dt>
                    <dd className="mt-0.5 text-[16px] leading-relaxed text-ink/75">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
              <Link href="/rapport/voorbeeld" className={btn}>
                Bekijk een voorbeeldrapport
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRIJZEN */}
      <section className="py-16 sm:py-24">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className={`${h2} text-navy`}>Duidelijke prijzen, geen verrassingen</h2>
            <p className={`${lead} text-ink/75`}>
              Iedereen begint met een proeftraining van €14,99. Daarna kies je wat past.
            </p>
          </div>
          <div className="mt-12">
            <PrijsKaarten kort />
          </div>
          <div className="mt-8">
            <MeerLink href="/prijzen">Bekijk wat er precies in elk plan zit</MeerLink>
          </div>
          <Garantie className="mt-12" />
        </div>
      </section>

      {/* HOE HET WERKT */}
      <section className="bg-cream py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} max-w-3xl text-navy`}>Van eerste bericht tot eerste rapport</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {stappen.map((s, i) => (
              <li key={s.titel} className="relative rounded-[24px] bg-white p-7">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy font-display text-[26px] text-sun">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-head text-[20px] font-bold leading-tight text-ink">{s.titel}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* OUDER + VRAGEN */}
      <section className="py-16 sm:py-24">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20`}>
          <figure className="self-start rounded-[24px] bg-navy p-8 text-white sm:p-10">
            <span className="font-display text-[90px] leading-[0.6] text-sun" aria-hidden>
              “
            </span>
            <blockquote className="mt-2 font-head text-[24px] font-bold leading-snug sm:text-[28px]">
              Mijn zoon kwam thuis en zei: papa, zo moet een training voelen. Sindsdien vraagt hij
              elke week wanneer hij weer mag.
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-[15px] text-white/80">
              <span className="h-[3px] w-8 bg-sun" aria-hidden />
              Vader van een speler uit Den Haag
            </figcaption>
          </figure>
          <div>
            <h2 className={`${h2} text-navy`}>Vragen van ouders</h2>
            <div className="mt-8">
              <Vragen items={homeVragen} />
            </div>
            <div className="mt-8">
              <MeerLink href="/vragen">Alle vragen en antwoorden</MeerLink>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
