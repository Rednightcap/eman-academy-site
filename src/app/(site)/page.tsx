import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/cta";
import { Radar } from "@/components/rapport";
import { btn, btnSun } from "@/components/site";

const verwachten = [
  {
    title: "Maximaal vijf spelers per groep",
    text: "In een team van achttien sta je vaak te wachten op je beurt. Hier ben je de hele training bezig en ziet Sam alles wat je doet.",
  },
  {
    title: "Het hele jaar door",
    text: "Er is geen zomerstop of winterstop. Wie elke week traint, merkt dat na een paar maanden op het veld.",
  },
  {
    title: "Elke maand een rapport",
    text: "Je krijgt op papier wat goed ging, wat beter kan en wat het doel is voor de komende maand.",
  },
  {
    title: "Eerst proberen",
    text: "Een proeftraining kost €14,99. Je zit daarna nergens aan vast.",
  },
];

const whiteLink =
  "font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white";
const h2 = "font-head text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[40px]";

export default function Home() {
  return (
    <>
      <section className="px-5 pt-6 sm:px-8 sm:pt-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-navy lg:grid-cols-[1.55fr_1fr]">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[600px]">
            <Image
              src="/hero-bg.jpg"
              alt="Speler neemt de bal mee over het gras"
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-[25%_center]"
            />
          </div>
          <div className="flex flex-col justify-center p-7 text-white sm:p-12">
            <h1 className="font-head text-[36px] font-extrabold leading-[1.05] tracking-tight sm:text-[50px]">
              Voetbaltraining in kleine groepen in Den Haag
            </h1>
            <p className="mt-5 text-[18px] leading-relaxed text-white/85">
              Sam Eman traint spelers van 7 tot 14 jaar. Er staan nooit meer dan vijf kinderen
              op het veld, dus hij ziet van iedereen wat goed gaat en wat beter kan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/aanmelden" className={btnSun}>
                Proeftraining boeken
              </Link>
              <Link href="/prijzen" className={whiteLink}>
                Bekijk de prijzen
              </Link>
            </div>
            <p className="mt-10 border-t border-white/20 pt-5 text-[15px] text-white/80">
              Proeftraining €14,99 · groepen van maximaal 5 · het hele jaar door
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl bg-sun" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist sm:aspect-[5/5]">
              <Image
                src="/sam.jpg"
                alt="Sam Eman met een teamgenoot en de beker na een gewonnen finale"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[60%_30%]"
              />
            </div>
          </div>
          <div>
            <h2 className={`${h2} text-navy`}>Je traint bij Sam Eman</h2>
            <div className="mt-6 space-y-4 text-[18px] leading-relaxed text-ink/85">
              <p>
                Sam groeide op in Aruba en voetbalde daar elke dag op straat. Later speelde hij
                voor het nationale team van Aruba.
              </p>
              <p>
                Nu woont hij in Den Haag en traint hij jeugdteams bij SVV Scheveningen. Bij Eman
                Academy geeft hij de training die hij op de club niet kan geven: met een klein
                groepje en aandacht voor elk kind.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-5">
              <div>
                <dt className="text-[14px] text-ink/70">Speler</dt>
                <dd className="mt-0.5 font-head text-[17px] font-bold text-ink">Nationaal team Aruba</dd>
              </div>
              <div>
                <dt className="text-[14px] text-ink/70">Trainer</dt>
                <dd className="mt-0.5 font-head text-[17px] font-bold text-ink">JO13-1 Scheveningen</dd>
              </div>
              <div>
                <dt className="text-[14px] text-ink/70">Diploma</dt>
                <dd className="mt-0.5 font-head text-[17px] font-bold text-ink">UEFA C</dd>
              </div>
            </dl>
            <Link href="/over-sam" className={`${btn} mt-8`}>
              Lees meer over Sam
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <Link href="/training" className="group relative block overflow-hidden rounded-3xl bg-navy">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/actie.jpg"
                  alt="Kopduel tijdens een wedstrijd op het veld van SVV Scheveningen"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 text-white sm:p-9">
                <h2 className="font-head text-[26px] font-extrabold tracking-tight group-hover:underline sm:text-[30px]">
                  Zo gaat een training
                </h2>
                <p className="mt-2 text-[17px] leading-relaxed text-white/85">
                  Zestig minuten met de bal. Wat we doen, voor wie het is en waar we trainen.
                </p>
              </div>
            </Link>

            <Link href="/rapport" className="group relative block overflow-hidden rounded-3xl bg-paper">
              <div className="flex aspect-[16/10] items-center justify-center">
                <Radar className="h-[92%] transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="p-7 sm:p-9">
                <h2 className="font-head text-[26px] font-extrabold tracking-tight text-navy group-hover:underline sm:text-[30px]">
                  Het maandrapport
                </h2>
                <p className="mt-2 text-[17px] leading-relaxed text-ink/80">
                  Elke maand lees je wat je kind heeft geleerd, met cijfers, metingen en doelen.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className={`${h2} text-navy`}>Wat je kunt verwachten</h2>
            <p className="mt-4 text-[18px] leading-relaxed text-ink/80">
              De training is een aanvulling op de club. Je kind blijft gewoon bij het eigen team
              spelen en traint hier extra.
            </p>
          </div>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2">
            {verwachten.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-7">
                <dt className="font-head text-[20px] font-bold text-ink">{v.title}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-ink/80">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-navy px-5 py-16 text-white sm:px-8 sm:py-24">
        <figure className="mx-auto max-w-4xl">
          <blockquote className="font-head text-[26px] font-bold leading-snug tracking-tight sm:text-[36px]">
            “Mijn zoon kwam thuis en zei: papa, zo moet een training voelen. Sindsdien vraagt hij
            elke week wanneer hij weer mag.”
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 text-[16px] text-white/85">
            <span className="h-[3px] w-8 bg-sun" aria-hidden />
            Vader van een speler uit Den Haag
          </figcaption>
        </figure>
      </section>

      <div className="pt-16 sm:pt-20">
        <Cta />
      </div>
    </>
  );
}
