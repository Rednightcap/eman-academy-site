import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/cta";
import { textLink } from "@/components/site";

export const metadata: Metadata = {
  title: "Training",
  description: "Zestig minuten training met maximaal vijf spelers. Voor wie het is, wat we doen en waar we trainen.",
};

const opbouw = [
  { tijd: "10 min", wat: "Warming-up met de bal", uitleg: "Iedereen heeft meteen een bal aan de voet." },
  { tijd: "20 min", wat: "Techniek", uitleg: "Aannemen, passen, kappen en draaien. Sam doet het voor en corrigeert per speler." },
  { tijd: "15 min", wat: "Duels en afwerken", uitleg: "Een tegen een, twee tegen een en schieten op doel, met beide benen." },
  { tijd: "15 min", wat: "Partijspel", uitleg: "Wat je net hebt geoefend, laat je zien in een kleine wedstrijd." },
];

const vragen = [
  {
    q: "Voor welke leeftijd is de training?",
    a: "Voor spelers van 7 tot 14 jaar. Sam deelt de groepen in op leeftijd en niveau, zodat iedereen wordt uitgedaagd.",
  },
  {
    q: "Moet mijn kind bij een club spelen?",
    a: "Nee. De meeste spelers trainen hier naast hun club, maar het hoeft niet.",
  },
  {
    q: "Wat moet je meenemen?",
    a: "Voetbalschoenen, scheenbeschermers, een bidon en kleding voor buiten. Ballen en materiaal zijn er.",
  },
  {
    q: "Gaat de training door als het regent?",
    a: "Ja. Alleen bij onweer of een afgekeurd veld gaat het niet door. Je krijgt dan een bericht via WhatsApp.",
  },
  {
    q: "Wat als mijn kind een keer niet kan?",
    a: "Laat het Sam op tijd weten via WhatsApp. Hij kijkt dan of de training op een ander moment kan worden ingehaald.",
  },
];

const h2 = "font-head text-[26px] font-bold leading-tight tracking-tight text-navy sm:text-[30px]";

export default function Training() {
  return (
    <>
      <section className="px-5 pt-12 sm:px-8 sm:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-head text-[36px] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-[46px]">
              De training
            </h1>
            <p className="mt-5 text-[18px] leading-relaxed text-ink/80">
              Een uur lang trainen met maximaal vijf spelers. Er wordt weinig stilgestaan en veel
              met de bal gedaan.
            </p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-mist">
            <Image
              src="/actie.jpg"
              alt="Kopduel tijdens een wedstrijd op het veld van SVV Scheveningen"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={h2}>Voor wie</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink/85">
              <p>
                Voor jongens en meiden van 7 tot 14 jaar die beter willen worden. Je hoeft niet in
                een selectieteam te spelen. Je moet wel zin hebben om te trainen.
              </p>
              <p>
                Spelers die hogerop willen, helpt Sam ook met de volgende stap. Hij heeft
                contacten bij onder meer ADO Den Haag, Sparta en Feyenoord.
              </p>
            </div>
          </div>
          <div>
            <h2 className={h2}>Waar en wanneer</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink/85">
              <p>
                We trainen in Den Haag, op doordeweekse dagen na schooltijd en op zaterdagochtend.
                Het hele jaar door, ook in de schoolvakanties.
              </p>
              <p>
                Bij je aanmelding hoor je van Sam welke groep past en op welk veld en tijdstip die
                traint.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className={h2}>Hoe een training gaat</h2>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink/80">
            De inhoud wisselt per week, de opbouw is meestal zo.
          </p>
          <ol className="mt-8 divide-y divide-line border-y border-line bg-white">
            {opbouw.map((o) => (
              <li key={o.wat} className="grid gap-1 px-5 py-5 sm:grid-cols-[100px_220px_1fr] sm:gap-6 sm:px-7">
                <span className="text-[15px] font-semibold text-navy">{o.tijd}</span>
                <span className="font-head text-[17px] font-bold text-ink">{o.wat}</span>
                <span className="text-[16px] leading-relaxed text-ink/75">{o.uitleg}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[17px] text-ink/85">
            Elke maand krijg je een rapport over de voortgang.{" "}
            <Link href="/rapport" className={textLink}>
              Bekijk een voorbeeld
            </Link>
          </p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className={h2}>Veelgestelde vragen</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {vragen.map((v) => (
              <details key={v.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {v.q}
                  <span className="text-[22px] font-normal leading-none text-navy transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-[16px] leading-relaxed text-ink/80">{v.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
