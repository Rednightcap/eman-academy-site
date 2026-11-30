import Link from "next/link";
import { INSTAGRAM_URL, NAV, WHATSAPP_DISPLAY, WHATSAPP_URL } from "./site";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-head text-[22px] font-extrabold tracking-tight">Eman Academy</p>
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-white/80">
            Voetbaltraining in kleine groepen voor spelers van 7 tot 14 jaar, in Den Haag.
          </p>
        </div>
        <div>
          <p className="text-[15px] font-semibold">Pagina&apos;s</p>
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
          <p className="text-[15px] font-semibold">Contact</p>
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
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-1 px-5 py-5 text-[13px] text-white/70 sm:flex-row sm:px-8">
          <span>© 2026 Eman Academy</span>
          <span>Een Catalina Group onderneming</span>
        </div>
      </div>
    </footer>
  );
}
