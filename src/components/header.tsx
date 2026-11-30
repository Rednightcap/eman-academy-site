"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { WhatsAppIcon } from "./icons";
import { NAV, WHATSAPP_DISPLAY, WHATSAPP_URL, btn, wrap } from "./site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`grid h-9 w-9 place-items-center rounded-full font-display text-[22px] leading-none ${
          light ? "bg-sun text-navy" : "bg-navy text-sun"
        }`}
        aria-hidden
      >
        E
      </span>
      <span className={`font-head text-[20px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
        Eman Academy
      </span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-navy-deep text-[13px] text-white/85 sm:text-[14px]">
        <div className={`${wrap} flex h-9 items-center justify-between gap-4`}>
          <p className="truncate">
            <span className="font-semibold text-sun">Proeftraining €14,99</span>
            <span className="hidden sm:inline"> · niet goed, geld terug</span>
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 font-semibold text-white hover:text-sun"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/95 backdrop-blur">
        <div className={`${wrap} flex h-16 items-center justify-between sm:h-[76px]`}>
          <Link href="/" onClick={() => setOpen(false)} aria-label="Eman Academy, naar de homepage">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Hoofdmenu">
            {NAV.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-[15px] font-semibold transition-colors ${
                    active ? "text-navy" : "text-ink/70 hover:text-navy"
                  }`}
                >
                  {l.label}
                  {active && <span className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-sun" />}
                </Link>
              );
            })}
            <Link href="/aanmelden" className={`${btn} px-5 py-2.5`}>
              Proeftraining boeken
            </Link>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            aria-expanded={open}
          >
            <span className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-ink ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>

        {open && (
          <nav className="border-t border-line bg-paper px-5 pb-6 lg:hidden" aria-label="Hoofdmenu">
            {[{ label: "Home", href: "/" }, ...NAV].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 text-[18px] font-semibold text-ink"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/aanmelden" onClick={() => setOpen(false)} className={`${btn} mt-5 w-full`}>
              Proeftraining boeken
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
