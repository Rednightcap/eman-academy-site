"use client";

import { useState, type FormEvent } from "react";
import { WHATSAPP_NUMBER, btn } from "@/components/site";

const keuzes = [
  "Proeftraining (€14,99)",
  "Jaarplan (€99 per maand)",
  "Flex (€125 per maand)",
  "Privétraining (€49 per sessie)",
];

const field =
  "w-full rounded-md border border-[#c3cad5] bg-white px-4 py-3 text-[16px] text-ink placeholder:text-ink/45 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";
const label = "mb-1.5 block text-[15px] font-semibold text-ink";

export default function AanmeldForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const regels = [
      "Hoi Sam, ik wil mijn kind aanmelden bij Eman Academy.",
      "",
      `Naam ouder: ${get("ouder")}`,
      `Naam kind: ${get("kind")}`,
      `Leeftijd: ${get("leeftijd")}`,
      get("club") ? `Club: ${get("club")}` : null,
      `Interesse: ${get("interesse")}`,
      get("bericht") ? `Opmerking: ${get("bericht")}` : null,
    ].filter((r): r is string => r !== null);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(regels.join("\n"))}`;
    window.open(url, "_blank", "noopener");
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ouder" className={label}>Naam ouder of verzorger</label>
          <input id="ouder" name="ouder" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="kind" className={label}>Naam kind</label>
          <input id="kind" name="kind" type="text" required className={field} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="leeftijd" className={label}>Leeftijd kind</label>
          <input id="leeftijd" name="leeftijd" type="number" min={5} max={18} required inputMode="numeric" className={field} />
        </div>
        <div>
          <label htmlFor="club" className={label}>
            Huidige club <span className="font-normal text-ink/60">(als die er is)</span>
          </label>
          <input id="club" name="club" type="text" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="interesse" className={label}>Waar heb je interesse in?</label>
        <select id="interesse" name="interesse" required defaultValue={keuzes[0]} className={field}>
          {keuzes.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="bericht" className={label}>
          Opmerking <span className="font-normal text-ink/60">(mag leeg blijven)</span>
        </label>
        <textarea id="bericht" name="bericht" rows={3} className={field} />
      </div>
      <button type="submit" className={`${btn} w-full`}>
        Verstuur via WhatsApp
      </button>
      <p className="text-[14px] leading-relaxed text-ink/70" role="status">
        {sent
          ? "WhatsApp is geopend met je bericht. Druk daar op verzenden. Opent er niets? Stuur Sam dan zelf een bericht."
          : "WhatsApp opent met je ingevulde bericht. Je hoeft daar alleen nog op verzenden te drukken."}
      </p>
    </form>
  );
}
