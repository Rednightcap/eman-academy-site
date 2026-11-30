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
  { wat: "Voortgang bijhouden", club: "Nauwelijks", eman: "Elke maand een rapport" },
  { wat: "Training in de vakanties", club: "Meestal niet", eman: "Ja, het hele jaar" },
  { wat: "Contact met de trainer", club: "Langs de lijn", eman: "Direct via WhatsApp" },
];

const homeVragen = [faq[0].vragen[3], faq[1].vragen[0], faq[1].vragen[1], faq[3].vragen[0]];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pb-16 pt-8 sm:pt-12 lg:pb-24">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14`}>
          <div>
            <h1 className="font-head text-[42px] font-extrabold leading-[1] tracking-[-0.03em] text-navy sm:text-[58px] lg:text-[64px]">
              Voetbaltraining in groepjes van vijf
            </h1>
            <p className={`${lead} mt-6 max-w-xl text-ink/80`}>
              Sam Eman traint kinderen van 7 tot 14 jaar in Den Haag. Met maximaal vijf spelers ziet
              hij alles wat je kind doet. Elke maand krijg je een rapport met wat er beter gaat en
              waar hij aan werkt.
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
              {["Niet goed? Geld terug", "Naast je eigen club", "Het hele jaar door", "Sam reageert binnen 24 uur"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-navy" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-navy sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/hero-bg.jpg"
              alt="Een speler neemt de bal mee over het gras"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[28%_center]"
            />
          </div>
        </div>
      </section>

      {/* DRIE USP'S */}
      <section className="bg-cream py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} max-w-3xl text-navy`}>Waarom ouders voor Eman Academy kiezen</h2>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <article className="flex flex-col rounded-[24px] bg-navy p-7 text-white sm:p-8">
              <h3 className="font-head text-[26px] font-extrabold leading-tight tracking-tight">Sam traint zelf</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">
                Elke groep, elke week. Hij kent je kind en weet wat het de vorige keer deed. Op Aruba
                leerde hij voetballen zoals in Zuid-Amerika: met plezier en de bal willen hebben. Dat
                neemt hij mee naar het veld.
              </p>
              <dl className="mt-auto grid gap-3 border-t border-white/15 pt-6 text-[15px]">
                {[
                  ["Speler", "Nationaal team Aruba"],
                  ["Trainer", "JO13-1 SVV Scheveningen"],
                  ["Diploma", "UEFA C, Fitness A"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-white/65">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="flex flex-col rounded-[24px] bg-sand p-7 sm:p-8">
              <h3 className="font-head text-[26px] font-extrabold leading-tight tracking-tight text-ink">
                Nooit meer dan vijf kinderen
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/85">
                Je kind hoeft niet in de rij te wachten. Het is de hele training aan de bal en krijgt
                aanwijzingen die over hem of haar gaan.
              </p>
              <div className="mt-auto space-y-5 pt-8" aria-label="Bij Sam 5 spelers per trainer, op de club vaak 18">
                <div>
                  <p className="text-[14px] font-semibold text-ink">Bij Sam: 5</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="h-5 w-5 rounded-full bg-navy" />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ink/60">Op de club: vaak 18</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <span key={i} className="h-5 w-5 rounded-full border-2 border-navy/25" />
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <article className="flex flex-col rounded-[24px] bg-white p-7 sm:p-8">
              <h3 className="font-head text-[26px] font-extrabold leading-tight tracking-tight text-ink">
                Elke maand een rapport
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/80">
                Met cijfers, metingen en doelen. Je weet wat er op het veld gebeurt, ook als je er
                niet bij bent. En je kind ziet zelf dat het vooruitgaat.
              </p>
              <div className="mt-6 rounded-2xl bg-paper p-3">
                <RapportKaart compact />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* VERGELIJKING */}
      <section className="py-16 sm:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
          <div>
            <h2 className={`${h2} text-navy`}>Het verschil met de club</h2>
            <p className={`${lead} mt-5 text-ink/75`}>
              Je kind blijft gewoon bij het eigen team spelen. Hier traint het extra, op de dingen
              waar op de club geen tijd voor is.
            </p>
          </div>
          <div className="overflow-hidden rounded-[24px] bg-cream">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-navy text-[14px] font-bold text-white sm:text-[15px]">
              <span className="p-4 sm:px-6" />
              <span className="p-4 text-white/70 sm:px-6">Op de club</span>
              <span className="bg-navy-deep p-4 sm:px-6">Eman Academy</span>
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
      <section className="bg-navy py-16 text-white sm:py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20`}>
          <div className="relative mx-auto aspect-[946/1254] w-full max-w-[560px] overflow-hidden rounded-[24px]">
            <Image
              src="/sam.jpg"
              alt="Sam Eman met een teamgenoot en de beker na een gewonnen finale op Aruba"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className={h2}>Sam Eman</h2>
            <div className="mt-6 max-w-xl space-y-4 text-[18px] leading-relaxed text-white/85">
              <p>
                Sam komt uit Aruba en speelde daar in het nationale team. Nu woont hij in Den Haag.
                Hij speelde bij SVV Scheveningen en Spartaan ’20 en traint de JO13-1 van Scheveningen in de hoofdklasse.
              </p>
              <p>
                Op de club zag hij dat kinderen in een groep van achttien weinig aandacht krijgen.
                Daarom begon hij Eman Academy: kleine groepjes, en elk kind krijgt zijn aandacht.
              </p>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-white/15 pt-8">
              {[
                ["Gespeeld bij", "Nationaal team Aruba, SVV Scheveningen, Spartaan ’20"],
                ["Diploma’s", "UEFA C, Fitness A. UEFA B in 2026"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[15px] text-white/60">{k}</dt>
                  <dd className="mt-1 font-head text-[17px] font-bold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <MeerLink href="/over-sam" light>
                Meer over Sam
              </MeerLink>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section className="py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} max-w-3xl text-navy`}>Een training bij Sam</h2>
          <p className={`${lead} mt-4 max-w-2xl text-ink/75`}>
            Een uur, altijd met de bal. Elke week staat één vaardigheid centraal.
          </p>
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
            <ol className="divide-y divide-line rounded-[24px] bg-cream px-6">
              {opbouw.map((o) => (
                <li key={o.titel} className="grid grid-cols-[92px_1fr] gap-4 py-4">
                  <span className="whitespace-nowrap pt-0.5 text-[15px] font-semibold tabular-nums text-navy">{o.min} min</span>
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

      {/* PRIJZEN */}
      <section className="bg-cream py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} text-navy`}>Prijzen</h2>
          <p className={`${lead} mt-4 max-w-2xl text-ink/75`}>
            Iedereen begint met een proeftraining van €14,99. Daarna kies je wat past.
          </p>
          <div className="mt-12">
            <PrijsKaarten kort />
          </div>
          <div className="mt-8">
            <MeerLink href="/prijzen">Bekijk wat er in elk plan zit</MeerLink>
          </div>
          <Garantie className="mt-12" />
        </div>
      </section>

      {/* MAANDRAPPORT */}
      <section className="bg-sand py-16 sm:py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div className="order-2 lg:order-1">
            <div className="mx-auto max-w-[460px]">
              <RapportKaart />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className={`${h2} text-navy`}>Het maandrapport</h2>
            <p className={`${lead} mt-5 text-ink/75`}>
              Na elke maand schrijft Sam een rapport over je kind. Het heeft drie delen.
            </p>
            <dl className="mt-8 space-y-5">
              {[
                ["Voor je kind", "Het beste moment van de maand, gehaalde mijlpalen en een uitdaging voor de volgende maand."],
                ["Voor jou", "Een korte samenvatting, de voortgang over de maanden en hoe je thuis kunt helpen."],
                ["Voor Sam", "Cijfers en metingen per onderdeel. Daarop bepaalt hij wat de groep de maand erna traint."],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-head text-[19px] font-bold text-ink">{k}</dt>
                  <dd className="mt-0.5 text-[16px] leading-relaxed text-ink/75">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/rapport/voorbeeld" className={`${btn} mt-9`}>
              Bekijk een voorbeeldrapport
            </Link>
          </div>
        </div>
      </section>

      {/* AANMELDEN IN STAPPEN */}
      <section className="py-16 sm:py-24">
        <div className={wrap}>
          <h2 className={`${h2} max-w-3xl text-navy`}>Zo meld je je kind aan</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {stappen.map((s) => (
              <li key={s.titel} className="rounded-[24px] bg-cream p-7">
                <h3 className="font-head text-[20px] font-bold leading-tight text-ink">{s.titel}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* OUDER + VRAGEN */}
      <section className="pb-8">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20`}>
          <figure className="self-start rounded-[24px] bg-navy p-8 text-white sm:p-10">
            <blockquote className="font-head text-[24px] font-bold leading-snug sm:text-[28px]">
              “Mijn zoon kwam thuis en zei: papa, zo moet een training voelen. Sindsdien vraagt hij
              elke week wanneer hij weer mag.”
            </blockquote>
            <figcaption className="mt-6 text-[15px] text-white/75">Vader van een speler uit Den Haag</figcaption>
          </figure>
          <div>
            <h2 className={`${h2} text-navy`}>Vragen van ouders</h2>
            <div className="mt-8">
              <Vragen items={homeVragen} />
            </div>
            <div className="mt-8">
              <MeerLink href="/vragen">Alle vragen</MeerLink>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
