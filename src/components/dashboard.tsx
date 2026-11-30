"use client";

import { useState } from "react";
import {
  METINGEN,
  ONDERDELEN,
  aanwezig,
  doelGehaald,
  fmt,
  gem,
  maanden,
  metingTekst,
  speler,
  tafelvragen,
  type Maand,
} from "@/content/rapport-data";
import { NAVY, RASTER, Radar, ScoreBalken, Sparkline, VORIG } from "./rapport";

type Weergave = "ouder" | "speler" | "trainer";

const WEERGAVEN: { id: Weergave; label: string }[] = [
  { id: "ouder", label: "Voor ouders" },
  { id: "speler", label: "Voor Jayden" },
  { id: "trainer", label: "Voor de trainer" },
];

/* ---------- bouwstenen ---------- */

function Kaart({
  titel,
  sub,
  children,
  className = "",
  rechts,
}: {
  titel?: string;
  sub?: string;
  children: React.ReactNode;
  className?: string;
  rechts?: React.ReactNode;
}) {
  return (
    <section className={`min-w-0 rounded-[16px] border border-line/70 bg-white p-5 sm:p-6 ${className}`}>
      {titel && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-head text-[16px] font-bold text-ink">{titel}</h3>
            {sub && <p className="mt-0.5 text-[13px] text-ink/55">{sub}</p>}
          </div>
          {rechts}
        </header>
      )}
      {children}
    </section>
  );
}

function KpiKaart({ label, waarde, sub }: { label: string; waarde: string; sub?: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-[16px] border border-line/70 bg-white p-4 sm:p-5">
      <p className="text-[13px] text-ink/60">{label}</p>
      <p className="mt-2 break-words font-head text-[22px] sm:text-[30px] font-bold leading-none tracking-tight tabular-nums text-ink">{waarde}</p>
      {sub && <div className="mt-2 text-[13px] text-ink/60">{sub}</div>}
    </div>
  );
}

function Status({ ok }: { ok: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[13px] font-semibold ${ok ? "text-ink" : "text-ink/55"}`}>
      {ok ? (
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
          <circle cx="8" cy="8" r="8" fill={NAVY} />
          <path d="M4.5 8.3l2.2 2.2 4.6-4.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
          <circle cx="8" cy="8" r="7" fill="none" stroke="#9b917f" strokeWidth="1.5" />
          <path d="M5 8h6" stroke="#9b917f" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
      {ok ? "Gehaald" : "Niet gehaald"}
    </span>
  );
}

function Delta({ nu, vorig, lagerIsBeter = false, d = 1 }: { nu: number; vorig?: number; lagerIsBeter?: boolean; d?: number }) {
  if (vorig === undefined) return <span className="text-ink/45">–</span>;
  const diff = nu - vorig;
  if (Math.abs(diff) < 1e-9) return <span className="text-ink/55">gelijk</span>;
  const beter = lagerIsBeter ? diff < 0 : diff > 0;
  return (
    <span className="tabular-nums text-ink/70">
      {diff > 0 ? "▲" : "▼"} {fmt(Math.abs(diff), d)}
      <span className="ml-1 text-ink/45">{beter ? "beter" : "minder"}</span>
    </span>
  );
}

/* Lijngrafiek met hover: gemiddeld cijfer per maand */
function Verloop({ tot }: { tot: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const data = maanden.slice(0, tot + 1);
  const W = 520;
  const H = 220;
  const pad = { l: 34, r: 16, t: 16, b: 30 };
  const min = 4;
  const max = 8;
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (maanden.length - 1);
  const y = (v: number) => pad.t + ((max - v) / (max - min)) * (H - pad.t - pad.b);
  const actief = hover ?? tot;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Gemiddeld cijfer: ${data.map((m) => `${m.naam} ${fmt(gem(m))}`).join(", ")}`}
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          let best = 0;
          data.forEach((_, i) => {
            if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i;
          });
          setHover(best);
        }}
      >
        {[4, 5, 6, 7, 8].map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke={RASTER} strokeWidth="1" />
            <text x={pad.l - 10} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize="14" fill="#7a7468">
              {t}
            </text>
          </g>
        ))}
        {maanden.map((m, i) => (
          <text key={m.id} x={x(i)} y={H - 8} textAnchor="middle" fontSize="14" fill={i <= tot ? "#5b5f66" : "#b5ad9e"}>
            {m.kort}
          </text>
        ))}
        <line x1={x(actief)} x2={x(actief)} y1={pad.t} y2={H - pad.b} stroke="#cfc4b0" strokeWidth="1" strokeDasharray="3 3" />
        <polyline
          points={data.map((m, i) => `${x(i)},${y(gem(m))}`).join(" ")}
          fill="none"
          stroke={NAVY}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {data.map((m, i) => (
          <circle key={m.id} cx={x(i)} cy={y(gem(m))} r={i === actief ? 6 : 4} fill={NAVY} stroke="#fff" strokeWidth="2" />
        ))}
      </svg>
      <div
        className="pointer-events-none absolute -translate-x-1/2 rounded-lg bg-navy-deep px-3 py-2 text-[12.5px] text-white shadow-lg"
        style={{ left: `${(x(actief) / W) * 100}%`, top: `${(y(gem(data[actief])) / H) * 100 - 30}%` }}
      >
        <span className="text-white/70">{data[actief].naam}</span>{" "}
        <span className="font-semibold tabular-nums">{fmt(gem(data[actief]))}</span>
      </div>
    </div>
  );
}

function Voortgang({ huidig, doel, lagerIsBeter }: { huidig: number; doel: number; lagerIsBeter: boolean }) {
  const pct = lagerIsBeter ? Math.min(100, (doel / huidig) * 100) : Math.min(100, (huidig / doel) * 100);
  return (
    <div className="h-2 rounded-full bg-[#efe8dc]">
      <div className="h-2 rounded-full bg-navy" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ---------- weergaven ---------- */

function OuderWeergave({ m, v }: { m: Maand; v?: Maand }) {
  const sterkste = ONDERDELEN.map((o, i) => ({ o, s: m.scores[i] })).sort((a, b) => b.s - a.s)[0];
  const gehaald = v ? v.doelenVolgende.filter((d) => doelGehaald(d, m)).length : null;
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiKaart
          label="Aanwezig"
          waarde={`${aanwezig(m)} van ${m.sessies.length}`}
          sub={
            <span className="flex gap-1.5" aria-label={m.sessies.map((s) => `${s.datum} ${s.aanwezig ? "aanwezig" : "afwezig"}`).join(", ")}>
              {m.sessies.map((s) => (
                <span key={s.datum} className={`h-2.5 w-6 rounded-full ${s.aanwezig ? "bg-navy" : "border border-[#b5ad9e]"}`} />
              ))}
            </span>
          }
        />
        <KpiKaart
          label="Gemiddeld cijfer"
          waarde={fmt(gem(m))}
          sub={v ? <Delta nu={gem(m)} vorig={gem(v)} /> : "Eerste maand"}
        />
        <KpiKaart
          label="Doelen gehaald"
          waarde={gehaald === null ? "–" : `${gehaald} van ${v!.doelenVolgende.length}`}
          sub={v ? `Gesteld in ${v.naam}` : "Nog geen doelen"}
        />
        <KpiKaart label="Sterkste onderdeel" waarde={sterkste.o} sub={`Cijfer ${sterkste.s}`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.35fr]">
        <Kaart titel="Samenvatting van Sam">
          <p className="text-[17px] leading-relaxed text-ink/90">{m.samenvatting}</p>
          <p className="mt-4 text-[14px] text-ink/60">Sam Eman, trainer</p>
          <div className="mt-6 border-t border-line/70 pt-5">
            <p className="text-[14px] font-semibold text-ink">Doelen voor {maanden[maanden.indexOf(m) + 1]?.naam ?? "april"}</p>
            <ul className="mt-2 space-y-1.5 text-[15px] text-ink/80">
              {m.doelenVolgende.map((d) => (
                <li key={d.tekst}>{d.tekst}</li>
              ))}
            </ul>
          </div>
        </Kaart>
        <Kaart titel="Gemiddeld cijfer per maand" sub="Gemiddelde van de vijf onderdelen, schaal 1 tot 10">
          <Verloop tot={maanden.indexOf(m)} />
        </Kaart>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Kaart titel="Zo help je thuis">
          <ul className="space-y-3 text-[15px] leading-relaxed text-ink/85">
            {m.thuis.map((t) => (
              <li key={t.titel}>
                <span className="font-semibold text-ink">{t.titel}.</span> {t.tekst}
              </li>
            ))}
            <li>Vraag naar wat er goed ging, niet naar de uitslag.</li>
          </ul>
        </Kaart>
        <Kaart titel="Vraag dit aan tafel">
          <ul className="space-y-2.5 text-[15px] leading-relaxed text-ink/85">
            {tafelvragen.map((t) => (
              <li key={t}>“{t}”</li>
            ))}
          </ul>
        </Kaart>
        <Kaart titel={m.advies ? "Advies van Sam" : `Doelen voor de volgende maand`}>
          {m.advies ? (
            <p className="text-[15px] leading-relaxed text-ink/85">{m.advies}</p>
          ) : (
            <ul className="space-y-2.5 text-[15px] text-ink/85">
              {m.doelenVolgende.map((d) => (
                <li key={d.tekst}>{d.tekst}</li>
              ))}
            </ul>
          )}
        </Kaart>
      </div>
    </div>
  );
}

function SpelerWeergave({ m, v }: { m: Maand; v?: Maand }) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <section className="flex flex-col justify-between gap-8 rounded-[16px] bg-navy p-6 text-white sm:p-8">
          <div>
            <p className="text-[14px] text-white/70">Jouw maand, {m.naam}</p>
            <p className="mt-3 font-head text-[26px] font-bold leading-snug sm:text-[30px]">{m.besteMoment}</p>
          </div>
          <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
            <div>
              <p className="text-[13px] text-white/65">Jouw cijfer</p>
              <p className="font-head text-[56px] font-bold leading-none tabular-nums">{fmt(gem(m))}</p>
            </div>
            {v && (
              <p className="pb-2 text-[15px] text-white/80">
                Vorige maand {fmt(gem(v))}. Dat is {fmt(gem(m) - gem(v))} beter.
              </p>
            )}
          </div>
        </section>
        <Kaart titel="Bericht van Sam">
          <p className="text-[17px] leading-relaxed text-ink/90">{m.bericht}</p>
        </Kaart>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Kaart titel={`Jouw doelen voor ${maanden[maanden.indexOf(m) + 1]?.naam ?? "april"}`} sub="Zo ver ben je nu">
          <ul className="space-y-5">
            {m.doelenVolgende.map((d) => {
              const def = METINGEN.find((x) => x.key === d.meting)!;
              const nu = m.metingen[d.meting];
              return (
                <li key={d.tekst}>
                  <div className="mb-2 flex items-baseline justify-between gap-3 text-[15px]">
                    <span className="font-semibold text-ink">{d.tekst}</span>
                    <span className="shrink-0 tabular-nums text-ink/60">nu {metingTekst(d.meting, nu)}</span>
                  </div>
                  <Voortgang huidig={nu} doel={d.waarde} lagerIsBeter={def.lagerIsBeter} />
                </li>
              );
            })}
          </ul>
        </Kaart>
        <Kaart titel={v ? `Doelen van ${v.naam}` : "Doelen"} sub={v ? "Heb je ze gehaald?" : undefined}>
          {v ? (
            <ul className="divide-y divide-line/70">
              {v.doelenVolgende.map((d) => (
                <li key={d.tekst} className="flex items-center justify-between gap-3 py-3 text-[15px]">
                  <span className="text-ink/85">{d.tekst}</span>
                  <Status ok={doelGehaald(d, m)} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[15px] text-ink/75">Dit was je eerste maand. Volgende maand zie je hier of je je doelen hebt gehaald.</p>
          )}
        </Kaart>
      </div>

      <Kaart titel="Thuis oefenen">
        <ul className="grid gap-4 sm:grid-cols-2">
          {m.thuis.map((t) => (
            <li key={t.titel} className="rounded-xl bg-paper p-4">
              <p className="font-semibold text-ink">{t.titel}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink/75">{t.tekst}</p>
            </li>
          ))}
        </ul>
      </Kaart>
    </div>
  );
}

function TrainerWeergave({ m, v }: { m: Maand; v?: Maand }) {
  const idx = maanden.indexOf(m);
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <Kaart
          titel="Profiel"
          sub="Cijfer per onderdeel"
          rechts={
            <span className="flex flex-col items-end gap-1 text-[12.5px] text-ink/60">
              <span className="flex items-center gap-2">
                <span className="h-[2px] w-5 bg-navy" /> {m.naam}
              </span>
              {v && (
                <span className="flex items-center gap-2">
                  <span className="w-5 border-t-2 border-dashed" style={{ borderColor: VORIG }} /> {v.naam}
                </span>
              )}
            </span>
          }
        >
          <Radar nu={m.scores} vorig={v?.scores} className="mx-auto w-full max-w-[330px]" />
        </Kaart>
        <Kaart titel="Scores" sub={v ? `Streepje is ${v.naam}` : "Nulmeting"}>
          <ScoreBalken nu={m.scores} vorig={v?.scores} />
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line/70 pt-5">
            <div>
              <p className="text-[13px] text-ink/60">Gemiddeld</p>
              <p className="mt-1 font-head text-[24px] font-bold tabular-nums text-ink">{fmt(gem(m))}</p>
            </div>
            <div>
              <p className="text-[13px] text-ink/60">Vorige maand</p>
              <p className="mt-1 font-head text-[24px] font-bold tabular-nums text-ink/55">{v ? fmt(gem(v)) : "–"}</p>
            </div>
          </div>
        </Kaart>
      </div>

      <Kaart titel="Metingen" sub="Elke maand dezelfde vijf tests">
        <div className="-mx-5 overflow-x-auto sm:-mx-6">
          <table className="w-full min-w-[640px] text-left text-[14px]">
            <thead className="border-y border-line/70 bg-paper/60 text-[13px] text-ink/60">
              <tr>
                <th className="px-5 py-2.5 font-medium sm:px-6">Test</th>
                {maanden.map((x, i) => (
                  <th key={x.id} className={`px-3 py-2.5 text-right font-medium ${i === idx ? "text-ink" : ""}`}>
                    {x.kort}
                  </th>
                ))}
                <th className="px-3 py-2.5 font-medium">Verloop</th>
                <th className="px-5 py-2.5 font-medium sm:px-6">Verschil</th>
              </tr>
            </thead>
            <tbody>
              {METINGEN.map((t) => {
                const reeks = maanden.slice(0, idx + 1).map((x) => x.metingen[t.key]);
                return (
                  <tr key={t.key} className="border-b border-line/60 last:border-0">
                    <td className="px-5 py-3 sm:px-6">
                      <span className="block font-semibold text-ink">{t.naam}</span>
                      <span className="block text-[12.5px] text-ink/50">{t.uitleg}</span>
                    </td>
                    {maanden.map((x, i) => (
                      <td
                        key={x.id}
                        className={`px-3 py-3 text-right tabular-nums ${i === idx ? "font-semibold text-ink" : i < idx ? "text-ink/60" : "text-ink/25"}`}
                      >
                        {i <= idx ? metingTekst(t.key, x.metingen[t.key]) : "–"}
                      </td>
                    ))}
                    <td className="px-3 py-3">
                      <Sparkline waarden={reeks} omgekeerd={t.lagerIsBeter} />
                    </td>
                    <td className="px-5 py-3 text-[13px] sm:px-6">
                      <Delta nu={m.metingen[t.key]} vorig={v?.metingen[t.key]} lagerIsBeter={t.lagerIsBeter} d={t.decimalen} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Kaart>

      <div className="grid gap-4 lg:grid-cols-2">
        <Kaart titel="Trainingen" sub={`${aanwezig(m)} van ${m.sessies.length} aanwezig`}>
          <ul className="divide-y divide-line/70">
            {m.sessies.map((s) => (
              <li key={s.datum} className="grid grid-cols-[84px_1fr_auto] items-center gap-3 py-3 text-[14px]">
                <span className="tabular-nums text-ink/60">{s.datum}</span>
                <span className="text-ink">{s.focus}</span>
                <span className={s.aanwezig ? "font-semibold text-ink" : "text-ink/50"}>{s.aanwezig ? "Aanwezig" : "Afwezig"}</span>
              </li>
            ))}
          </ul>
        </Kaart>
        <Kaart titel="Doelen" sub={v ? `Gesteld in ${v.naam}` : "Eerste maand"}>
          {v ? (
            <ul className="divide-y divide-line/70">
              {v.doelenVolgende.map((d) => (
                <li key={d.tekst} className="grid grid-cols-[1fr_auto] items-center gap-3 py-3 text-[14px]">
                  <span>
                    <span className="block text-ink">{d.tekst}</span>
                    <span className="block text-[12.5px] text-ink/50">Gemeten: {metingTekst(d.meting, m.metingen[d.meting])}</span>
                  </span>
                  <Status ok={doelGehaald(d, m)} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-ink/70">Nulmeting. De eerste doelen staan hieronder.</p>
          )}
          <p className="mt-5 text-[13px] font-semibold text-ink">Volgende maand</p>
          <ul className="mt-2 space-y-1.5 text-[14px] text-ink/80">
            {m.doelenVolgende.map((d) => (
              <li key={d.tekst}>{d.tekst}</li>
            ))}
          </ul>
        </Kaart>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Kaart titel="Wat Sam zag">
          <ul className="space-y-3 text-[15px] leading-relaxed text-ink/85">
            {m.observaties.map((o) => (
              <li key={o} className="flex gap-3">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        </Kaart>
        <Kaart titel="Werkpunten">
          <dl className="space-y-3.5">
            {m.werkpunten.map((w) => (
              <div key={w.titel}>
                <dt className="text-[15px] font-semibold text-ink">{w.titel}</dt>
                <dd className="text-[14.5px] leading-relaxed text-ink/75">{w.tekst}</dd>
              </div>
            ))}
          </dl>
        </Kaart>
      </div>
    </div>
  );
}

/* ---------- dashboard ---------- */

export default function Dashboard() {
  const [idx, setIdx] = useState(maanden.length - 1);
  const [weergave, setWeergave] = useState<Weergave>("ouder");
  const m = maanden[idx];
  const v = idx > 0 ? maanden[idx - 1] : undefined;
  const jaar = m.id === "dec" ? 2025 : 2026;

  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-paper shadow-[0_30px_80px_-50px_rgba(15,38,69,0.6)]">
      <div className="bg-navy-deep px-5 py-5 text-white sm:px-7 sm:py-6">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/10 font-head text-[22px] font-bold">J</span>
            <div>
              <h1 className="font-head text-[24px] font-bold leading-tight sm:text-[28px]">
                {speler.naam} {speler.achternaam}
              </h1>
              <p className="mt-0.5 text-[13.5px] text-white/65">
                {speler.leeftijd} jaar · {speler.positie} · {speler.club} · groep {speler.groep}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex rounded-full bg-white/10 p-1" role="group" aria-label="Kies een maand">
              {maanden.map((x, i) => (
                <button
                  key={x.id}
                  onClick={() => setIdx(i)}
                  aria-pressed={i === idx}
                  className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors ${
                    i === idx ? "bg-white text-navy" : "text-white/75 hover:text-white"
                  }`}
                >
                  {x.kort}
                </button>
              ))}
            </div>
            <button
              onClick={() => window.print()}
              className="rounded-full border border-white/25 px-4 py-1.5 text-[13.5px] font-semibold text-white hover:border-white print:hidden"
            >
              Opslaan als pdf
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-line bg-white px-3 sm:px-5">
        <nav className="flex overflow-x-auto" aria-label="Weergave">
          {WEERGAVEN.map((w) => (
            <button
              key={w.id}
              onClick={() => setWeergave(w.id)}
              aria-current={w.id === weergave ? "page" : undefined}
              className={`whitespace-nowrap border-b-2 px-3 py-3.5 text-[14.5px] font-semibold transition-colors sm:px-4 ${
                w.id === weergave ? "border-navy text-navy" : "border-transparent text-ink/55 hover:text-ink"
              }`}
            >
              {w.label}
            </button>
          ))}
        </nav>
        <p className="hidden shrink-0 text-[13px] text-ink/55 md:block">
          Maandrapport {m.naam} {jaar}
        </p>
      </div>

      <div className="p-3 sm:p-5">
        {weergave === "ouder" && <OuderWeergave m={m} v={v} />}
        {weergave === "speler" && <SpelerWeergave m={m} v={v} />}
        {weergave === "trainer" && <TrainerWeergave m={m} v={v} />}
      </div>
    </div>
  );
}
