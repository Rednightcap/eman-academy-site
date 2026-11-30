import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/cta";

export const metadata: Metadata = {
  title: "Over Sam",
  description: "Sam Eman speelde voor het nationale team van Aruba en traint nu jeugdspelers in Den Haag.",
};

const cv = [
  { label: "Als speler", value: "Nationaal team van Aruba, SVV Scheveningen, Spartaan ’20" },
  { label: "Als trainer", value: "JO13-1 van SVV Scheveningen (hoofdklasse), Spartaan ’20" },
  { label: "Diploma’s", value: "UEFA C, Fitness A. UEFA B volgt in 2026." },
];

export default function OverSam() {
  return (
    <>
      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist lg:sticky lg:top-28 lg:self-start">
            <Image
              src="/sam.jpg"
              alt="Sam Eman met een teamgenoot en de beker na een gewonnen finale"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[60%_center]"
            />
          </div>

          <div>
            <h1 className="font-head text-[36px] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-[46px]">
              Over Sam
            </h1>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink/85">
              <p>
                Sam Eman groeide op in Aruba. Vanaf zijn zesde stond hij elke dag op straat te
                voetballen, tot het donker werd. Later speelde hij voor het nationale team van
                Aruba.
              </p>
              <p>
                Twee jaar geleden verhuisde hij naar Nederland. Hij voetbalde bij SVV Scheveningen
                en Spartaan ’20 en ging daar ook jeugdteams trainen, waaronder de JO13-1 van
                Scheveningen in de hoofdklasse.
              </p>
              <p>
                Als jeugdtrainer zag hij steeds hetzelfde: in een groep van achttien krijgt een
                kind weinig persoonlijke aandacht. Wie iets extra’s nodig heeft, krijgt dat op de
                club meestal niet. Daarom begon hij Eman Academy, met groepen van maximaal vijf
                spelers.
              </p>
              <p>
                Zijn trainingen zijn pittig. Sam verwacht dat je je best doet en hij zegt eerlijk
                wat beter kan. Kinderen die graag willen leren, zijn bij hem op hun plek.
              </p>
            </div>

            <dl className="mt-10 divide-y divide-line border-y border-line">
              {cv.map((item) => (
                <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
                  <dt className="text-[15px] font-semibold text-navy">{item.label}</dt>
                  <dd className="text-[16px] text-ink/85">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
