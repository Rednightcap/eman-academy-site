import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "@/components/icons";
import {
  Feit,
  Radar,
  Scores,
  gemiddelde,
  komma,
  metingen,
  onderdelen,
  speler,
  verloop,
} from "@/components/rapport";
import { btn } from "@/components/site";

export const metadata: Metadata = {
  title: "Voorbeeldrapport",
  description: "Zo ziet een maandrapport van Eman Academy eruit: een deel voor de speler, de ouder en de trainer.",
};

const mijlpalen = [
  { wat: "50 keer hooghouden", gehaald: true },
  { wat: "4 van 4 trainingen aanwezig", gehaald: true },
  { wat: "Goal met links in een partijtje", gehaald: true },
  { wat: "Sprint onder de 4,10 sec", gehaald: false },
];

const thuis = [
  { titel: "Muurpassen", tekst: "10 minuten per dag tegen een muur. Om en om links en rechts. Tel hoe vaak het lukt zonder fout." },
  { titel: "Hooghouden", tekst: "Elke dag drie pogingen. Schrijf je beste score op. Doel: 70." },
];

const goed = [
  "Bij de zware conditieoefening ging Jayden door toen anderen stopten. Mentaal was hij deze maand de sterkste van de groep.",
  "Zijn dribbel naar binnen is veel beter geworden. Hij durft de actie nu sneller te maken.",
  "De eerste aanname met rechts lukt ook als er een tegenstander dichtbij staat.",
];

const werkpunten = [
  {
    titel: "Passen onder druk",
    tekst: "Speelt de bal te gehaast af als er iemand op hem afkomt. We oefenen: aannemen, hoofd omhoog, dan pas spelen.",
  },
  {
    titel: "Afwerken met links",
    tekst: "Acht van de tien schoten neemt hij met rechts. Elke training doen we drie afwerkvormen met links.",
  },
  {
    titel: "De vrije man zien",
    tekst: "Zoekt in combinaties vaak zelf de oplossing. We werken aan het vinden van de medespeler die vrij staat.",
  },
];

const doelen = [
  "7 van de 10 passes komen aan onder druk, gemeten in de oefenvorm.",
  "Elke training minstens 3 doelpogingen met links.",
  "Sprint 20 meter onder de 4,10 seconden.",
];

const tafelvragen = [
  "Welke actie ging vandaag het best?",
  "Hoe vaak heb je met links geschoten?",
  "Wat zei Sam tegen jou na de oefening?",
];

const sterkste = [...onderdelen].sort((a, b) => b.nu - a.nu)[0];
const kop = "font-head text-[20px] font-bold tracking-tight text-navy";
const deelKop = "flex items-center gap-4 px-6 pt-10 sm:px-10";

function DeelLabel({ nr, titel, voor }: { nr: string; titel: string; voor: string }) {
  return (
    <div className={deelKop}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sun font-display text-[24px] text-navy">{nr}</span>
      <div>
        <p className="text-[13px] font-bold uppercase tracking-wider text-ink/55">{voor}</p>
        <h2 className="font-head text-[26px] font-extrabold leading-tight tracking-tight text-ink sm:text-[30px]">{titel}</h2>
      </div>
    </div>
  );
}

export default function Voorbeeldrapport() {
  return (
    <div className="bg-sand px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/rapport" className="text-[15px] font-semibold text-navy hover:underline">
            ← Terug naar maandrapport
          </Link>
          <p className="rounded-full bg-cream px-3 py-1 text-[13px] text-ink/70">Voorbeeld · naam en cijfers zijn verzonnen</p>
        </div>

        <nav
          className="sticky top-[72px] z-30 mt-5 flex gap-2 overflow-x-auto rounded-full bg-navy p-1.5 text-[14px] font-semibold text-white shadow-lg sm:top-[84px]"
          aria-label="Delen van het rapport"
        >
          {[
            ["#speler", "Jayden", "Voor Jayden"],
            ["#ouder", "Ouders", "Voor ouders"],
            ["#trainer", "Trainer", "Voor de trainer"],
          ].map(([href, kort, lang]) => (
            <a key={href} href={href} className="flex-1 whitespace-nowrap rounded-full px-3 py-2 text-center hover:bg-white/10">
              <span className="sm:hidden">{kort}</span>
              <span className="hidden sm:inline">{lang}</span>
            </a>
          ))}
        </nav>

        <article className="mt-5 overflow-hidden rounded-[24px] bg-white">
          <header className="veld px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="flex items-start justify-between gap-4 text-[14px] text-white/80">
              <span className="font-head text-[17px] font-extrabold tracking-tight text-white">Eman Academy</span>
              <span className="text-right">Maandrapport {speler.maand}</span>
            </div>
            <h1 className="mt-8 font-head text-[48px] font-extrabold leading-none tracking-tight sm:text-[64px]">
              {speler.naam}
            </h1>
            <p className="mt-3 text-[16px] text-white/85">
              {speler.leeftijd} jaar · {speler.club} {speler.team} · {speler.positie} · {speler.groep}
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6">
              <Feit light getal={`${speler.aanwezig} van ${speler.sessies}`} tekst="trainingen aanwezig" />
              <Feit light getal={komma(gemiddelde("nu"))} tekst={`gemiddeld (was ${komma(gemiddelde("vorig"))})`} />
              <Feit light getal={sterkste.naam} tekst="sterkste punt" />
            </div>
          </header>

          {/* DEEL 1: SPELER */}
          <section id="speler" className="scroll-mt-40 bg-cream pb-10">
            <DeelLabel nr="1" voor="Voor de speler" titel="Jayden, dit was jouw maand" />
            <div className="mt-8 grid gap-5 px-6 sm:px-10 md:grid-cols-2">
              <div className="rounded-2xl bg-sun p-6">
                <p className="text-[13px] font-bold uppercase tracking-wider text-navy/70">Jouw beste moment</p>
                <p className="mt-2 font-head text-[22px] font-bold leading-snug text-ink">
                  Die goal met links in het partijtje van 22 maart. Precies in de hoek.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6">
                <p className="text-[13px] font-bold uppercase tracking-wider text-navy/70">Mijlpalen</p>
                <ul className="mt-3 space-y-2.5">
                  {mijlpalen.map((m) => (
                    <li key={m.wat} className="flex items-center gap-3 text-[16px]">
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                          m.gehaald ? "bg-grass text-white" : "border-2 border-dashed border-ink/30"
                        }`}
                      >
                        {m.gehaald && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className={m.gehaald ? "font-semibold text-ink" : "text-ink/60"}>{m.wat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-navy p-6 text-white">
                <p className="text-[13px] font-bold uppercase tracking-wider text-sun">Jouw uitdaging voor april</p>
                <p className="mt-2 font-head text-[22px] font-bold leading-snug">
                  Sprint 20 meter onder de 4,10 seconden. Je zit op 4,12. Dat haal je.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6">
                <p className="text-[13px] font-bold uppercase tracking-wider text-navy/70">Thuis oefenen</p>
                <ul className="mt-3 space-y-3">
                  {thuis.map((t) => (
                    <li key={t.titel}>
                      <p className="font-bold text-ink">{t.titel}</p>
                      <p className="text-[15px] leading-relaxed text-ink/75">{t.tekst}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <blockquote className="mx-6 mt-5 rounded-2xl border-l-4 border-sun bg-white p-6 sm:mx-10">
              <p className="text-[17px] leading-relaxed text-ink/90">
                “Jayden, je hebt deze maand hard gewerkt en dat zie ik. Blijf die actie naar binnen
                maken, ook als hij een keer mislukt. In april maken we je linkerbeen net zo goed als
                je rechter.”
              </p>
              <footer className="mt-3 text-[15px] font-semibold text-navy">Sam</footer>
            </blockquote>
          </section>

          {/* DEEL 2: OUDER */}
          <section id="ouder" className="scroll-mt-40 pb-10">
            <DeelLabel nr="2" voor="Voor ouders" titel="In dertig seconden" />
            <div className="mt-6 px-6 sm:px-10">
              <p className="max-w-3xl rounded-2xl bg-paper p-6 text-[18px] leading-relaxed text-ink/90">
                Jayden had een sterke maand. Hij was er elke training en zijn gemiddelde ging van{" "}
                {komma(gemiddelde("vorig"))} naar {komma(gemiddelde("nu"))}. Zijn grootste werkpunt is rustig blijven
                als er druk op hem staat.
              </p>
            </div>
            <div className="mt-8 grid gap-8 px-6 sm:px-10 md:grid-cols-[1fr_1.2fr]">
              <div>
                <h3 className={kop}>Voortgang</h3>
                <p className="mt-1 text-[14px] text-ink/70">Gemiddeld cijfer per maand</p>
                <div className="mt-5 flex h-36 items-end gap-4">
                  {verloop.map((v, i) => (
                    <div key={v.maand} className="flex flex-1 flex-col items-center justify-end">
                      <span className="text-[14px] font-semibold text-ink">{komma(v.cijfer)}</span>
                      <div
                        className={`mt-1 w-full rounded-t-lg ${i === verloop.length - 1 ? "bg-navy" : "bg-mist"}`}
                        style={{ height: `${(v.cijfer / 10) * 110}px` }}
                      />
                      <span className="mt-1.5 text-[13px] text-ink/70">{v.maand}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-cream p-6">
                  <h3 className={kop}>Zo help je thuis</h3>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink/85">
                    <li>Vraag naar wat er goed ging, niet naar de uitslag.</li>
                    <li>Moedig het muurpassen met links aan, vijf dagen per week.</li>
                    <li>Zorg dat hij uitgerust is op zaterdag: vrijdag op tijd naar bed.</li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-cream p-6">
                  <h3 className={kop}>Vraag dit aan tafel</h3>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink/85">
                    {tafelvragen.map((t) => (
                      <li key={t}>“{t}”</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="mx-6 mt-6 flex flex-col gap-2 rounded-2xl bg-navy p-6 text-white sm:mx-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[16px]">
                <span className="font-bold text-sun">Advies van Sam:</span> Jayden is klaar voor een tweede
                training per week. Een extra groepstraining op donderdag past goed.
              </p>
            </div>
          </section>

          {/* DEEL 3: TRAINER */}
          <section id="trainer" className="scroll-mt-40 border-t border-line pb-10">
            <DeelLabel nr="3" voor="Voor de trainer" titel="Cijfers, metingen en plan" />
            <div className="mt-8 grid gap-8 px-6 sm:px-10 md:grid-cols-2 md:items-center">
              <div>
                <Radar className="mx-auto w-full max-w-[340px]" />
                <p className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] text-ink/70">
                  <span className="flex items-center gap-2">
                    <span className="h-[3px] w-5 bg-navy" /> maart
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-5 border-t-2 border-dashed border-[#8a8170]" /> februari
                  </span>
                </p>
              </div>
              <div>
                <h3 className={kop}>Scores</h3>
                <p className="mt-1 text-[14px] text-ink/70">Cijfers van 1 tot 10. Het streepje is vorige maand.</p>
                <div className="mt-3">
                  <Scores />
                </div>
              </div>
            </div>

            <div className="mt-10 px-6 sm:px-10">
              <h3 className={kop}>Metingen</h3>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full text-left text-[14px] sm:text-[15px]">
                  <thead className="bg-paper text-[13px] uppercase tracking-wider text-ink/60">
                    <tr>
                      <th className="px-3 py-3 sm:px-5 font-bold">Test</th>
                      <th className="px-3 py-3 sm:px-5 font-bold">Februari</th>
                      <th className="px-3 py-3 sm:px-5 font-bold">Maart</th>
                      <th className="hidden px-3 py-3 sm:px-5 font-bold sm:table-cell">Verschil</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metingen.map((m) => (
                      <tr key={m.test} className="border-t border-line">
                        <td className="px-3 py-3 sm:px-5 font-semibold text-ink">{m.test}</td>
                        <td className="px-3 py-3 sm:px-5 tabular-nums text-ink/65">{m.vorig} {m.eenheid}</td>
                        <td className="px-3 py-3 sm:px-5 font-bold tabular-nums text-navy">{m.nu} {m.eenheid}</td>
                        <td className={`hidden px-3 py-3 sm:px-5 font-semibold sm:table-cell ${m.beter ? "text-grass" : "text-ink/55"}`}>
                          {m.beter ? "Beter" : "Gelijk"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-10 grid gap-8 px-6 sm:px-10 md:grid-cols-2">
              <div>
                <h3 className={kop}>Wat Sam zag</h3>
                <ul className="mt-4 space-y-3 text-[16px] leading-relaxed text-ink/85">
                  {goed.map((g) => (
                    <li key={g} className="flex gap-3">
                      <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-grass" aria-hidden />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={kop}>Meetbare doelen voor april</h3>
                <ol className="mt-4 space-y-3 text-[16px] leading-relaxed text-ink/85">
                  {doelen.map((d, i) => (
                    <li key={d} className="flex gap-3">
                      <span className="font-bold text-navy">{i + 1}.</span>
                      {d}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-10 px-6 sm:px-10">
              <h3 className={kop}>Waar we aan werken</h3>
              <dl className="mt-4 grid gap-6 md:grid-cols-3">
                {werkpunten.map((w) => (
                  <div key={w.titel} className="border-t-4 border-sun pt-3">
                    <dt className="text-[16px] font-bold text-ink">{w.titel}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/80">{w.tekst}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper px-6 py-6 text-[15px] sm:px-10">
            <span className="font-semibold text-navy">Sam Eman, trainer</span>
            <span className="text-ink/60">Volgend rapport: begin mei</span>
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
