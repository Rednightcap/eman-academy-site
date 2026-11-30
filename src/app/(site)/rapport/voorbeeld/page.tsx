import type { Metadata } from "next";
import Link from "next/link";
import {
  Feit,
  Radar,
  Scores,
  gemiddelde,
  komma,
  onderdelen,
  speler,
  verloop,
} from "@/components/rapport";
import { btn } from "@/components/site";

export const metadata: Metadata = {
  title: "Voorbeeldrapport",
  description: "Zo ziet een maandrapport van Eman Academy eruit.",
};

const goed = [
  "Bij de zware conditieoefening ging Jayden door toen anderen stopten. Mentaal was hij deze maand de sterkste van de groep.",
  "Zijn dribbel naar binnen is veel beter geworden. Hij durft de actie nu sneller te maken.",
  "De eerste aanname met rechts lukt ook als er een tegenstander dichtbij staat.",
];

const werkpunten = [
  {
    titel: "Passen onder druk",
    tekst: "Jayden speelt de bal te gehaast af als er iemand op hem afkomt. We oefenen: aannemen, hoofd omhoog en dan pas spelen.",
  },
  {
    titel: "Afwerken met links",
    tekst: "Acht van de tien schoten neemt hij met rechts. Elke training doen we drie afwerkvormen met links.",
  },
  {
    titel: "De vrije man zien",
    tekst: "In combinaties zoekt hij vaak zelf de oplossing. We werken aan het vinden van de medespeler die vrij staat.",
  },
];

const doelen = [
  "7 van de 10 passes komen aan onder druk, gemeten in een oefenvorm.",
  "Elke training minstens 3 doelpogingen met links.",
  "Elke training 1 keer bewust de vrije man aanspelen in een combinatie.",
];

const thuis = [
  "Tien minuten per dag tegen een muur passen, om en om met links en rechts.",
  "Honderd keer hooghouden per week, waarvan de helft met links.",
];

const sterkste = [...onderdelen].sort((a, b) => b.nu - a.nu)[0];
const kop = "font-head text-[20px] font-bold tracking-tight text-navy";
const maxCijfer = 10;

export default function Voorbeeldrapport() {
  return (
    <div className="bg-mist px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/rapport" className="text-[15px] font-semibold text-navy hover:underline">
            ← Terug naar maandrapport
          </Link>
          <p className="text-[14px] text-ink/70">
            Dit is een voorbeeld. Naam en cijfers zijn verzonnen.
          </p>
        </div>

        <article className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
          <header className="bg-navy px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="flex items-start justify-between gap-4 text-[14px] text-white/80">
              <span className="whitespace-nowrap font-head text-[17px] font-extrabold tracking-tight text-white">Eman Academy</span>
              <span className="text-right">Maandrapport {speler.maand}</span>
            </div>
            <h1 className="mt-8 font-head text-[44px] font-extrabold leading-none tracking-tight sm:text-[56px]">
              {speler.naam}
            </h1>
            <p className="mt-3 text-[16px] text-white/85">
              {speler.leeftijd} jaar · {speler.club} {speler.team} · {speler.positie}
            </p>
          </header>

          <div className="grid grid-cols-3 gap-3 border-b border-line px-6 py-6 text-center sm:px-10">
            <Feit getal={`${speler.aanwezig} van ${speler.sessies}`} tekst="trainingen aanwezig" />
            <Feit getal={komma(gemiddelde("nu"))} tekst={`gemiddeld (was ${komma(gemiddelde("vorig"))})`} />
            <Feit getal={sterkste.naam} tekst="sterkste punt" />
          </div>

          <section className="grid gap-8 border-b border-line px-6 py-8 sm:px-10 md:grid-cols-2 md:items-center">
            <div>
              <Radar className="mx-auto w-full max-w-[340px]" />
              <p className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] text-ink/70">
                <span className="flex items-center gap-2">
                  <span className="h-[3px] w-5 bg-navy" /> maart
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-5 border-t-2 border-dashed border-[#7b8798]" /> februari
                </span>
              </p>
            </div>
            <div>
              <h2 className={kop}>Scores</h2>
              <p className="mt-1 text-[14px] text-ink/70">
                Cijfers van 1 tot 10. Het streepje is de score van vorige maand.
              </p>
              <div className="mt-3">
                <Scores />
              </div>
            </div>
          </section>

          <section className="grid gap-8 border-b border-line px-6 py-8 sm:px-10 md:grid-cols-[1fr_220px]">
            <div>
              <h2 className={kop}>Wat goed ging</h2>
              <ul className="mt-4 space-y-3 text-[16px] leading-relaxed text-ink/85">
                {goed.map((g) => (
                  <li key={g} className="flex gap-3">
                    <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#17794a]" aria-hidden />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={kop}>Verloop</h2>
              <p className="mt-1 text-[14px] text-ink/70">Gemiddelde per maand</p>
              <div className="mt-4 flex h-28 items-end gap-4">
                {verloop.map((v, i) => (
                  <div key={v.maand} className="flex flex-1 flex-col items-center justify-end">
                    <span className="text-[14px] font-semibold text-ink">{komma(v.cijfer)}</span>
                    <div
                      className={`mt-1 w-full rounded-t ${i === verloop.length - 1 ? "bg-navy" : "bg-[#b9c6da]"}`}
                      style={{ height: `${(v.cijfer / maxCijfer) * 84}px` }}
                    />
                    <span className="mt-1.5 text-[13px] text-ink/70">{v.maand}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border-b border-line px-6 py-8 sm:px-10">
            <h2 className={kop}>Waar we aan werken</h2>
            <dl className="mt-4 grid gap-6 md:grid-cols-3">
              {werkpunten.map((w) => (
                <div key={w.titel} className="border-t-2 border-navy pt-3">
                  <dt className="text-[16px] font-semibold text-ink">{w.titel}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/80">{w.tekst}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="grid gap-8 border-b border-line px-6 py-8 sm:px-10 md:grid-cols-2">
            <div>
              <h2 className={kop}>Doelen voor april</h2>
              <ol className="mt-4 space-y-3 text-[16px] leading-relaxed text-ink/85">
                {doelen.map((d, i) => (
                  <li key={d} className="flex gap-3">
                    <span className="font-semibold text-navy">{i + 1}.</span>
                    {d}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className={kop}>Thuis oefenen</h2>
              <ul className="mt-4 space-y-3 text-[16px] leading-relaxed text-ink/85">
                {thuis.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-navy" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <footer className="px-6 py-8 sm:px-10">
            <p className="max-w-2xl text-[17px] leading-relaxed text-ink/90">
              “Jayden, je hebt deze maand hard gewerkt en dat zie ik terug. Blijf die actie naar
              binnen maken. In april gaan we je linkerbeen net zo goed maken als je rechter.”
            </p>
            <p className="mt-3 text-[15px] font-semibold text-navy">Sam Eman, trainer</p>
          </footer>
        </article>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link href="/rapport" className="text-[15px] font-semibold text-navy hover:underline">
            ← Terug naar maandrapport
          </Link>
          <Link href="/aanmelden" className={btn}>
            Proeftraining boeken
          </Link>
        </div>
      </div>
    </div>
  );
}
