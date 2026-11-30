import Link from "next/link";
import { faq, plannen } from "@/content/site";
import { Arrow, Check } from "./icons";
import { btn, btnGhost, h1, lead, wrap } from "./site";

/* Kop van een binnenpagina */
export function PageHead({
  titel,
  intro,
  children,
}: {
  titel: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="pb-10 pt-12 sm:pb-14 sm:pt-16">
      <div className={wrap}>
        <h1 className={`${h1} max-w-4xl text-navy`}>{titel}</h1>
        {intro && <p className={`${lead} mt-6 max-w-2xl text-ink/80`}>{intro}</p>}
        {children}
      </div>
    </section>
  );
}

/* Prijskaarten, gebruikt op home en prijzen */
export function PrijsKaarten({ kort = false }: { kort?: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {plannen.map((p) => {
        const pop = p.populair;
        return (
          <div
            key={p.id}
            className={`relative flex flex-col rounded-[24px] p-7 sm:p-8 ${
              pop ? "bg-navy text-white lg:-my-4 lg:py-12" : "bg-white text-ink"
            }`}
          >
            {pop && (
              <span className="absolute -top-3.5 left-7 rounded-full bg-sun px-3.5 py-1.5 text-[13px] font-bold text-ink lg:top-5 lg:left-auto lg:right-6">
                Meest gekozen
              </span>
            )}
            <h3 className={`font-head text-[24px] font-extrabold tracking-tight ${pop ? "text-white" : "text-navy"}`}>
              {p.naam}
            </h3>
            <p className={`mt-1 text-[15px] ${pop ? "text-white/75" : "text-ink/70"}`}>{p.kort}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className={`font-display text-[72px] leading-[0.85] ${pop ? "text-sun" : "text-navy"}`}>{p.prijs}</span>
              <span className={`text-[16px] font-semibold ${pop ? "text-white/80" : "text-ink/70"}`}>{p.eenheid}</span>
            </p>
            <p className={`mt-2 text-[14px] font-semibold ${pop ? "text-white/70" : "text-ink/60"}`}>
              {p.perTraining} · {p.looptijd}
            </p>
            {!kort && (
              <ul className={`mt-7 flex-1 space-y-3 border-t pt-6 text-[16px] ${pop ? "border-white/15" : "border-line"}`}>
                {p.inbegrepen.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${pop ? "bg-sun text-navy" : "bg-navy text-white"}`}>
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            )}
            <Link
              href={`/aanmelden?plan=${p.id}`}
              className={`mt-8 ${pop ? "inline-flex items-center justify-center rounded-full bg-sun px-6 py-3.5 text-[15px] font-bold text-ink hover:bg-[#ffd648]" : btnGhost}`}
            >
              {p.id === "prive" ? "Privétraining aanvragen" : "Begin met een proeftraining"}
            </Link>
          </div>
        );
      })}
    </div>
  );
}

/* Garantie-blok */
export function Garantie({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-6 rounded-[24px] border-2 border-dashed border-navy/30 p-7 sm:flex-row sm:items-center sm:p-9 ${className}`}>
      <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full bg-sun text-center font-display text-[22px] leading-[0.95] text-navy">
        GELD
        <br />
        TERUG
      </div>
      <div className="flex-1">
        <p className="font-head text-[24px] font-extrabold tracking-tight text-navy sm:text-[28px]">
          Proeftraining niet goed? Dan krijg je je geld terug.
        </p>
        <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-ink/80">
          Je betaalt €14,99 voor een uur training. Vond je kind het niets, of jij niet, dan stuur je Sam
          een bericht en krijg je het hele bedrag terug. Zonder uitleg.
        </p>
      </div>
      <Link href="/aanmelden" className={`${btn} shrink-0`}>
        Proeftraining boeken
      </Link>
    </div>
  );
}

/* Uitklapbare vragen */
export function Vragen({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((v) => (
        <details key={v.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-bold text-ink sm:text-[18px]">
            {v.q}
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-[20px] font-normal leading-none text-navy transition-transform group-open:rotate-45"
              aria-hidden
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-10 text-[16px] leading-relaxed text-ink/80 sm:text-[17px]">{v.a}</p>
        </details>
      ))}
    </div>
  );
}

export const vragenVan = (cat: string) => faq.find((f) => f.cat === cat)?.vragen ?? [];

export function MeerLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[16px] font-bold ${light ? "text-white" : "text-navy"}`}
    >
      <span className="underline decoration-sun decoration-2 underline-offset-[6px]">{children}</span>
      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
