export const speler = {
  naam: "Jayden",
  leeftijd: 11,
  club: "SV Loosduinen",
  team: "JO13",
  positie: "Aanvaller",
  maand: "maart 2026",
  aanwezig: 4,
  sessies: 4,
};

export const onderdelen = [
  { naam: "Techniek", nu: 7, vorig: 6 },
  { naam: "Snelheid", nu: 6, vorig: 6 },
  { naam: "Mentaliteit", nu: 8, vorig: 7 },
  { naam: "Passing", nu: 5, vorig: 5 },
  { naam: "Afwerking", nu: 7, vorig: 6 },
];

export const verloop = [
  { maand: "jan", cijfer: 5.6 },
  { maand: "feb", cijfer: 6.0 },
  { maand: "mrt", cijfer: 6.6 },
];

export const komma = (n: number) => n.toFixed(1).replace(".", ",");
export const gemiddelde = (k: "nu" | "vorig") =>
  onderdelen.reduce((s, o) => s + o[k], 0) / onderdelen.length;

const NAVY = "#1a3a6b";

function punt(i: number, waarde: number, r: number, c: number) {
  const hoek = (Math.PI * 2 * i) / onderdelen.length - Math.PI / 2;
  const straal = (waarde / 10) * r;
  return [c + straal * Math.cos(hoek), c + straal * Math.sin(hoek)] as const;
}

const veelhoek = (waarden: number[], r: number, c: number) =>
  waarden.map((w, i) => punt(i, w, r, c).map((n) => n.toFixed(1)).join(",")).join(" ");

export function Radar({ labels = true, className = "" }: { labels?: boolean; className?: string }) {
  const size = 320;
  const c = size / 2;
  const r = labels ? 104 : 140;
  const n = onderdelen.length;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label={`Scores van ${speler.naam}: ${onderdelen.map((o) => `${o.naam} ${o.nu}`).join(", ")}`}
    >
      {[2, 4, 6, 8, 10].map((ring) => (
        <polygon
          key={ring}
          points={veelhoek(Array(n).fill(ring), r, c)}
          fill={ring === 10 ? "#f3f5f8" : "none"}
          stroke="#d5dbe4"
          strokeWidth="1"
        />
      ))}
      {onderdelen.map((o, i) => {
        const [x, y] = punt(i, 10, r, c);
        return <line key={o.naam} x1={c} y1={c} x2={x} y2={y} stroke="#d5dbe4" strokeWidth="1" />;
      })}
      <polygon
        points={veelhoek(onderdelen.map((o) => o.vorig), r, c)}
        fill="none"
        stroke="#7b8798"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <polygon
        points={veelhoek(onderdelen.map((o) => o.nu), r, c)}
        fill={NAVY}
        fillOpacity="0.14"
        stroke={NAVY}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {onderdelen.map((o, i) => {
        const [x, y] = punt(i, o.nu, r, c);
        return <circle key={o.naam} cx={x} cy={y} r="4" fill={NAVY} stroke="#fff" strokeWidth="2" />;
      })}
      {labels &&
        onderdelen.map((o, i) => {
          const [x, y] = punt(i, 12.6, r, c);
          return (
            <text key={o.naam} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="13">
              <tspan fill="#14181f" fontWeight="600">{o.naam}</tspan>
              <tspan x={x} dy="16" fill={NAVY} fontWeight="700">{o.nu}</tspan>
            </text>
          );
        })}
    </svg>
  );
}

export function Scores() {
  return (
    <ul className="divide-y divide-line">
      {onderdelen.map((o) => {
        const verschil = o.nu - o.vorig;
        return (
          <li key={o.naam} className="py-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[15px] font-semibold text-ink">{o.naam}</span>
              <span className="text-[15px] text-ink/70">
                {verschil > 0 && <span className="mr-2 font-semibold text-[#17794a]">+{verschil}</span>}
                {verschil === 0 && <span className="mr-2">gelijk</span>}
                <span className="font-head text-[18px] font-bold text-navy">{o.nu}</span>
              </span>
            </div>
            <div className="relative mt-2 h-2 rounded-full bg-mist">
              <div className="h-2 rounded-full bg-navy" style={{ width: `${o.nu * 10}%` }} />
              <span
                className="absolute top-[-3px] h-[14px] w-[2px] bg-ink/45"
                style={{ left: `${o.vorig * 10}%` }}
                aria-hidden
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* Compacte kaart voor op de site: laat zien hoe een rapport eruitziet. */
export function RapportKaart({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_18px_40px_-28px_rgba(20,24,31,0.45)] sm:p-7">
      <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="font-head text-[22px] font-extrabold leading-tight tracking-tight text-ink">
            {speler.naam}
          </p>
          <p className="mt-0.5 text-[14px] text-ink/70">
            {speler.leeftijd} jaar, {speler.positie.toLowerCase()}
          </p>
        </div>
        <p className="text-right text-[14px] text-ink/70">
          Maandrapport
          <br />
          <span className="font-semibold text-navy">{speler.maand}</span>
        </p>
      </div>
      <Radar className="mx-auto mt-2 w-full max-w-[300px]" />
      {!compact && (
        <div className="mt-2 grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
          <Feit getal={`${speler.aanwezig}/${speler.sessies}`} tekst="aanwezig" />
          <Feit getal={komma(gemiddelde("nu"))} tekst="gemiddeld" />
          <Feit getal={`+${komma(gemiddelde("nu") - gemiddelde("vorig"))}`} tekst="t.o.v. februari" />
        </div>
      )}
    </div>
  );
}

export function Feit({ getal, tekst }: { getal: string; tekst: string }) {
  return (
    <div>
      <p className="font-head text-[17px] font-extrabold leading-none tracking-tight text-navy sm:text-[24px]">{getal}</p>
      <p className="mt-1 text-[13px] text-ink/70">{tekst}</p>
    </div>
  );
}
