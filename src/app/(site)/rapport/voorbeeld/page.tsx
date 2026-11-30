import type { Metadata } from "next";
import Link from "next/link";
import Dashboard from "@/components/dashboard";
import { btn } from "@/components/site";

export const metadata: Metadata = {
  title: "Voorbeeldrapport",
  description:
    "Zo ziet een maandrapport van Eman Academy eruit: een dashboard met cijfers, metingen en doelen, voor ouders, speler en trainer.",
};

export default function Voorbeeldrapport() {
  return (
    <div className="bg-sand px-3 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-1 print:hidden">
          <Link href="/rapport" className="text-[15px] font-semibold text-navy hover:underline">
            ← Terug naar maandrapport
          </Link>
          <p className="text-[14px] text-ink/65">Voorbeeld. Naam, cijfers en teksten zijn verzonnen.</p>
        </div>

        <Dashboard />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-1 print:hidden">
          <p className="max-w-xl text-[15px] leading-relaxed text-ink/75">
            Je krijgt dit rapport elke maand als pdf via WhatsApp. Wissel hierboven van maand of weergave om te zien
            hoe het werkt.
          </p>
          <Link href="/aanmelden" className={btn}>
            Proeftraining boeken
          </Link>
        </div>
      </div>
    </div>
  );
}
