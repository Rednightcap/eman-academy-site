import Link from "next/link";
import { Logo } from "./header";
import { INSTAGRAM_URL, NAV, WHATSAPP_DISPLAY, WHATSAPP_URL, wrap } from "./site";

export default function Footer() {
  return (
    <footer className="bg-navy-deep pb-20 text-white lg:pb-0">
      <div className={`${wrap} grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]`}>
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/75">
            Voetbaltraining in groepjes van maximaal vijf, voor kinderen van 7 tot 14 jaar in Den Haag.
          </p>
        </div>
        <div>
          <p className="text-[14px] font-bold uppercase tracking-wider text-sun">Pagina&apos;s</p>
          <ul className="mt-3 space-y-2 text-[15px] text-white/80">
            {[...NAV, { label: "Aanmelden", href: "/aanmelden" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[14px] font-bold uppercase tracking-wider text-sun">Contact</p>
          <ul className="mt-3 space-y-2 text-[15px] text-white/80">
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                Instagram @emanacademy
              </a>
            </li>
            <li>Den Haag</li>
          </ul>
        </div>
        <div>
          <p className="text-[14px] font-bold uppercase tracking-wider text-sun">Training</p>
          <ul className="mt-3 space-y-2 text-[15px] text-white/80">
            <li>7 tot 14 jaar</li>
            <li>Maximaal 5 per groep</li>
            <li>Het hele jaar door</li>
            <li>Proeftraining €14,99</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className={`${wrap} flex flex-col justify-between gap-1 py-5 text-[13px] text-white/60 sm:flex-row`}>
          <span>© 2026 Eman Academy</span>
          <span>Een Catalina Group onderneming</span>
        </div>
      </div>
    </footer>
  );
}
