"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, btn } from "./site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="font-head text-[22px] font-extrabold tracking-tight text-navy">
          Eman Academy
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Hoofdmenu">
          {NAV.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-1 text-[15px] font-medium transition-colors ${
                  active ? "border-navy text-navy" : "border-transparent text-ink/75 hover:text-navy"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href="/aanmelden" className={`${btn} px-5 py-2.5`}>
            Aanmelden
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[5px] md:hidden"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          aria-expanded={open}
        >
          <span className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-paper px-5 pb-6 md:hidden" aria-label="Hoofdmenu">
          {[{ label: "Home", href: "/" }, ...NAV].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 text-[17px] font-medium text-ink"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/aanmelden" onClick={() => setOpen(false)} className={`${btn} mt-5 w-full`}>
            Aanmelden
          </Link>
        </nav>
      )}
    </header>
  );
}
