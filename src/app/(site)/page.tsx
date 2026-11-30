import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/cta";
import { Radar } from "@/components/rapport";
import { btn, textLink } from "@/components/site";

const tiles = [
  {
    href: "/over-sam",
    src: "/sam.jpg",
    alt: "Sam Eman met een teamgenoot en de beker na een gewonnen finale",
    title: "Over Sam",
    text: "Opgegroeid in Aruba, gespeeld voor het nationale team en nu jeugdtrainer in Den Haag.",
    position: "object-[60%_30%]",
  },
  {
    href: "/training",
    src: "/actie.jpg",
    alt: "Kopduel tijdens een wedstrijd op het veld van SVV Scheveningen",
    title: "Zo gaat een training",
    text: "Zestig minuten met de bal. Wat we doen, voor wie het is en waar we trainen.",
    position: "object-center",
  },
];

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

export default function Home() {
  return (
    <>
      <section className="px-5 pt-6 sm:px-8 sm:pt-10">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-mist lg:grid-cols-[1.5fr_1fr]">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
            <Image
              src="/hero-bg.jpg"
              alt="Speler neemt de bal mee over het gras"
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-[25%_center]"
            />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <h1 className="font-head text-[34px] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-[42px]">
              Voetbaltraining in kleine groepen in Den Haag
            </h1>
            <p className="mt-5 text-[17px] leading-relaxed text-ink/80">
              Sam Eman traint spelers van 7 tot 14 jaar. Er staan nooit meer dan vijf kinderen
              op het veld, dus hij ziet van iedereen wat goed gaat en wat beter kan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/aanmelden" className={btn}>
                Proeftraining boeken
              </Link>
              <Link href="/prijzen" className={textLink}>
                Bekijk de prijzen
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 sm:py-12">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3 sm:gap-6">
          {tiles.map((t) => (
            <Link key={t.href} href={t.href} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-mist">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${t.position}`}
                />
              </div>
              <h2 className="mt-4 font-head text-[20px] font-bold tracking-tight text-navy group-hover:underline">
                {t.title}
              </h2>
              <p className="mt-1 text-[15px] leading-relaxed text-ink/75">{t.text}</p>
            </Link>
          ))}
          <Link href="/rapport" className="group block">
            <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-mist">
              <Radar labels={false} className="h-[86%] transition-transform duration-500 group-hover:scale-[1.04]" />
            </div>
            <h2 className="mt-4 font-head text-[20px] font-bold tracking-tight text-navy group-hover:underline">
              Het maandrapport
            </h2>
            <p className="mt-1 text-[15px] leading-relaxed text-ink/75">
              Elke maand lees je wat je kind heeft geleerd en waar we aan gaan werken.
            </p>
          </Link>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="font-head text-[28px] font-bold leading-tight tracking-tight text-navy sm:text-[34px]">
              Wat je kunt verwachten
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/80">
              De training is een aanvulling op de club. Je kind blijft gewoon bij het eigen team
              spelen en traint hier extra.
            </p>
            <p className="mt-6">
              <Link href="/training" className={textLink}>
                Meer over de training
              </Link>
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {verwachten.map((v) => (
              <div key={v.title} className="py-5">
                <dt className="font-head text-[18px] font-bold text-ink">{v.title}</dt>
                <dd className="mt-1 text-[16px] leading-relaxed text-ink/75">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-20">
        <figure className="mx-auto max-w-3xl">
          <blockquote className="font-head text-[24px] font-semibold leading-snug tracking-tight text-ink sm:text-[28px]">
            “Mijn zoon kwam thuis en zei: papa, zo moet een training voelen. Sindsdien vraagt hij
            elke week wanneer hij weer mag.”
          </blockquote>
          <figcaption className="mt-5 text-[15px] text-ink/70">Vader van een speler uit Den Haag</figcaption>
        </figure>
      </section>

      <Cta />
    </>
  );
}
