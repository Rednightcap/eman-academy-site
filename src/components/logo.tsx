/*
 * Beeldmerk Eman Academy: een E waarvan de middelste arm een bal aanspeelt.
 */
export function Beeldmerk({ className = "h-9 w-9", light = false }: { className?: string; light?: boolean }) {
  const vlak = light ? "#ffffff" : "#163763";
  const letter = light ? "#163763" : "#ffffff";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill={vlak} />
      <path d="M8 9h16v4.4H12.9v4.4h8.6v4.4h-8.6v4.4H24V31H8z" fill={letter} />
      <circle cx="30.5" cy="20" r="4.2" fill="#f6c425" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Beeldmerk light={light} />
      <span className="leading-none">
        <span className={`block font-head text-[19px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          Eman Academy
        </span>
        <span className={`mt-1 block text-[12px] font-medium ${light ? "text-white/65" : "text-ink/55"}`}>
          Voetbaltraining Den Haag
        </span>
      </span>
    </span>
  );
}
