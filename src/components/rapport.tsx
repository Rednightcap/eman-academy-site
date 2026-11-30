/* Grafieken en de compacte rapportkaart. Geen hooks, dus ook bruikbaar in servercomponenten. */
import { METINGEN, ONDERDELEN, aanwezig, fmt, gem, maanden, speler, type Maand } from "@/content/rapport-data";

export const NAVY = "#163763";
export const VORIG = "#9b917f";
export const RASTER = "#e6dccb";

const laatste = maanden[maanden.length - 1];
const vorige = maanden[maanden.length - 2];

/* Oude export, gebruikt op de rapportpagina */
export const metingen = METINGEN.map((m) => ({
  test: m.naam,
  uitleg: m.uitleg,
  vorig: fmt(vorige.metingen[m.key], m.decimalen),
  nu: fmt(laatste.metingen[m.key], m.decimalen),
  eenheid: m.eenheid === "s" ? "s" : m.eenheid === "/10" ? "van 10" : "keer",
  beter: m.lagerIsBeter
    ? laatste.metingen[m.key] < vorige.metingen[m.key]
    : laatste.metingen[m.key] > vorige.metingen[m.key],
}));

function punt(i: number, n: number, waarde: number, r: number, c: number) {
  const hoek = (Math.PI * 2 * i) / n - Math.PI / 2;
  const straal = (waarde / 10) * r;
  return [c + straal * Math.cos(hoek), c + straal * Math.sin(hoek)] as const;
}
const veelhoek = (w: number[], r: number, c: number) =>
  w.map((v, i) => punt(i, w.length, v, r, c).map((n) => n.toFixed(1)).join(",")).join(" ");

export function Radar({ nu, vorig, className = "" }: { nu: number[]; vorig?: number[]; className?: string }) {
  const size = 320;
  const c = size / 2;
  const r = 104;
  const n = nu.length;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label={ONDERDELEN.map((o, i) => `${o} ${nu[i]}`).join(", ")}>
      {[2, 4, 6, 8, 10].map((ring) => (
        <polygon key={ring} points={veelhoek(Array(n).fill(ring), r, c)} fill="none" stroke={RASTER} strokeWidth="1" />
      ))}
      {ONDERDELEN.map((o, i) => {
        const [x, y] = punt(i, n, 10, r, c);
        return <line key={o} x1={c} y1={c} x2={x} y2={y} stroke={RASTER} strokeWidth="1" />;
      })}
      {vorig && (
        <polygon points={veelhoek(vorig, r, c)} fill="none" stroke={VORIG} strokeWidth="1.5" strokeDasharray="4 4" />
      )}
      <polygon points={veelhoek(nu, r, c)} fill={NAVY} fillOpacity="0.1" stroke={NAVY} strokeWidth="2" strokeLinejoin="round" />
      {nu.map((v, i) => {
        const [x, y] = punt(i, n, v, r, c);
        return <circle key={i} cx={x} cy={y} r="4" fill={NAVY} stroke="#fff" strokeWidth="2" />;
      })}
      {ONDERDELEN.map((o, i) => {
        const [x, y] = punt(i, n, 12.7, r, c);
        return (
          <text key={o} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="12.5" fill="#16191f">
            <tspan fontWeight="600">{o}</tspan>
            <tspan x={x} dy="15" fill="#5b5f66">{nu[i]}</tspan>
          </text>
        );
      })}
    </svg>
  );
}

export function Sparkline({
  waarden,
  className = "h-8 w-24",
  omgekeerd = false,
}: {
  waarden: number[];
  className?: string;
  omgekeerd?: boolean;
}) {
  const w = 96;
  const h = 32;
  const min = Math.min(...waarden);
  const max = Math.max(...waarden);
  const span = max - min || 1;
  const pts = waarden.map((v, i) => {
    const x = waarden.length === 1 ? w / 2 : 4 + (i * (w - 8)) / (waarden.length - 1);
    const t = (v - min) / span;
    const y = omgekeerd ? 4 + t * (h - 8) : h - 4 - t * (h - 8);
    return [x, y] as const;
  });
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={NAVY} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lx} cy={ly} r="3.5" fill={NAVY} stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}

export function ScoreBalken({ nu, vorig }: { nu: number[]; vorig?: number[] }) {
  return (
    <ul className="space-y-3.5">
      {ONDERDELEN.map((o, i) => {
        const d = vorig ? nu[i] - vorig[i] : 0;
        return (
          <li key={o}>
            <div className="flex items-baseline justify-between gap-3 text-[14px]">
              <span className="font-medium text-ink">{o}</span>
              <span className="tabular-nums text-ink/60">
                {vorig && <span className="mr-2">{d > 0 ? `▲ ${d}` : d < 0 ? `▼ ${-d}` : "gelijk"}</span>}
                <span className="font-semibold text-ink">{nu[i]}</span>
              </span>
            </div>
            <div className="relative mt-1.5 h-1.5 rounded-full bg-[#efe8dc]">
              <div className="h-1.5 rounded-full bg-navy" style={{ width: `${nu[i] * 10}%` }} />
              {vorig && (
                <span className="absolute -top-[3px] h-3 w-[2px] rounded bg-[#9b917f]" style={{ left: `calc(${vorig[i] * 10}% - 1px)` }} aria-hidden />
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Kpi({ label, waarde, sub }: { label: string; waarde: string; sub?: React.ReactNode }) {
  return (
    <div>
      <p className="text-[13px] text-ink/60">{label}</p>
      <p className="mt-1 font-head text-[26px] font-bold leading-none tracking-tight text-ink tabular-nums">{waarde}</p>
      {sub && <p className="mt-1.5 text-[12.5px] text-ink/60">{sub}</p>}
    </div>
  );
}

/* Compacte kaart voor op de site: een uitsnede van het dashboard. */
export function RapportKaart({ compact = false }: { compact?: boolean }) {
  const m: Maand = laatste;
  const v = vorige;
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-white text-left shadow-[0_24px_50px_-32px_rgba(15,38,69,0.5)]">
      <div className="flex items-center justify-between gap-3 bg-navy-deep px-5 py-3.5 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/12 font-head text-[15px] font-bold">J</span>
          <div className="leading-tight">
            <p className="font-head text-[15px] font-bold">{speler.naam} {speler.achternaam}</p>
            <p className="text-[12px] text-white/65">{speler.leeftijd} jaar · {speler.positie.toLowerCase()}</p>
          </div>
        </div>
        <p className="text-right text-[12px] text-white/65">
          Maandrapport
          <br />
          <span className="text-white">{m.naam} 2026</span>
        </p>
      </div>
      <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
        {[
          ["Aanwezig", `${aanwezig(m)}/${m.sessies.length}`],
          ["Gemiddeld", fmt(gem(m))],
          ["T.o.v. feb", `▲ ${fmt(gem(m) - gem(v))}`],
        ].map(([l, w]) => (
          <div key={l} className="px-4 py-3">
            <p className="text-[12px] text-ink/55">{l}</p>
            <p className="mt-0.5 font-head text-[19px] font-bold tabular-nums text-ink">{w}</p>
          </div>
        ))}
      </div>
      <div className="px-5 py-4">
        {compact ? (
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[12px] text-ink/55">Gemiddeld per maand</p>
              <p className="mt-1 text-[13px] tabular-nums text-ink/75">
                {maanden.map((x) => fmt(gem(x))).join(" → ")}
              </p>
            </div>
            <Sparkline waarden={maanden.map(gem)} className="h-10 w-28" />
          </div>
        ) : (
          <ScoreBalken nu={m.scores} vorig={v.scores} />
        )}
      </div>
    </div>
  );
}
