/*
 * Clubwapen van Eman Academy: een schild met de middenlijn en middencirkel van een
 * voetbalveld, met daarop de E. Alleen navy en wit.
 */
const SCHILD = "M3 5.5C3 3.6 4.6 2 6.5 2h27C35.4 2 37 3.6 37 5.5V24c0 9.6-7.2 16.4-17 20C10.2 40.4 3 33.6 3 24z";
const RAND = "M6 6.2c0-.7.5-1.2 1.2-1.2h25.6c.7 0 1.2.5 1.2 1.2V24c0 8-5.8 13.9-14 17-8.2-3.1-14-9-14-17z";
const E = "M14.6 15.5h10.8v3.3h-6.9v2.6h5.8v3.1h-5.8v2.6h6.9v3.3H14.6z";

export function Wapen({ className = "h-11 w-auto", light = false }: { className?: string; light?: boolean }) {
  const vlak = light ? "#ffffff" : "#163763";
  const lijn = light ? "#163763" : "#ffffff";
  return (
    <svg viewBox="0 0 40 46" className={className} aria-hidden>
      <path d={SCHILD} fill={vlak} />
      <g fill="none" stroke={lijn} strokeOpacity="0.4" strokeWidth="1">
        <path d={RAND} />
        <line x1="6" y1="23" x2="34" y2="23" />
        <circle cx="20" cy="23" r="9.5" />
      </g>
      <path d={E} fill={lijn} />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Wapen light={light} />
      <span className="leading-none">
        <span className={`block font-display text-[27px] tracking-[0.04em] ${light ? "text-white" : "text-navy"}`}>
          Eman Academy
        </span>
        <span className={`mt-0.5 block text-[11.5px] font-medium tracking-[0.02em] ${light ? "text-white/60" : "text-ink/55"}`}>
          Voetbaltraining Den Haag
        </span>
      </span>
    </span>
  );
}
