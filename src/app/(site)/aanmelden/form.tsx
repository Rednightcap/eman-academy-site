"use client";

import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { WHATSAPP_NUMBER, btn } from "@/components/site";
import { rooster } from "@/content/site";

const keuzes = [
  { id: "proef", label: "Proeftraining", prijs: "€14,99" },
  { id: "jaarplan", label: "Jaarplan", prijs: "€99 p/m" },
  { id: "flex", label: "Flex", prijs: "€125 p/m" },
  { id: "prive", label: "Privétraining", prijs: "€49" },
];

const dagen = [...new Set(rooster.map((r) => r.dag))];

const field =
  "w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-[16px] text-ink placeholder:text-ink/45 focus:border-navy focus:bg-white focus:outline-none";
const label = "mb-1.5 block text-[15px] font-bold text-ink";

export default function AanmeldForm({ plan }: { plan?: string }) {
  const [sent, setSent] = useState(false);
  const start = keuzes.some((k) => k.id === plan) ? plan! : "proef";
  const [keuze, setKeuze] = useState(start);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const k = keuzes.find((x) => x.id === keuze)!;
    const voorkeur = d.getAll("dag").map(String);
    const regels = [
      "Hoi Sam, ik wil mijn kind aanmelden bij Eman Academy.",
      "",
      `Naam ouder: ${get("ouder")}`,
      `Naam kind: ${get("kind")}`,
      `Leeftijd: ${get("leeftijd")}`,
      get("club") ? `Club: ${get("club")}` : null,
      `Interesse: ${k.label} (${k.prijs})`,
      voorkeur.length ? `Voorkeur dag: ${voorkeur.join(", ")}` : null,
      get("wachtlijst") ? "Groep vol? Zet ons dan op de wachtlijst." : null,
      get("bericht") ? `Opmerking: ${get("bericht")}` : null,
    ].filter((r): r is string => r !== null);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(regels.join("\n"))}`;
    window.open(url, "_blank", "noopener");
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <fieldset>
        <legend className={label}>Waar heb je interesse in?</legend>
        <div className="mt-1 grid grid-cols-2 gap-2.5">
          {keuzes.map((k) => (
            <label
              key={k.id}
              className={`cursor-pointer rounded-xl border-2 px-4 py-3 transition-colors ${
                keuze === k.id ? "border-navy bg-navy text-white" : "border-line bg-cream text-ink hover:border-navy/40"
              }`}
            >
              <input
                type="radio"
                name="interesse"
                value={k.id}
                checked={keuze === k.id}
                onChange={() => setKeuze(k.id)}
                className="sr-only"
              />
              <span className="block text-[15px] font-bold">{k.label}</span>
              <span className={`block text-[14px] ${keuze === k.id ? "text-white/75" : "text-ink/60"}`}>{k.prijs}</span>
            </label>
          ))}
        </div>
      </fieldset>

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
            Club <span className="font-normal text-ink/60">(als die er is)</span>
          </label>
          <input id="club" name="club" type="text" className={field} />
        </div>
      </div>

      {keuze !== "prive" && (
        <fieldset>
          <legend className={label}>
            Voorkeur voor een dag <span className="font-normal text-ink/60">(mag meer dan één)</span>
          </legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {dagen.map((d) => (
              <label key={d} className="cursor-pointer">
                <input type="checkbox" name="dag" value={d} className="peer sr-only" />
                <span className="block rounded-full border-2 border-line bg-cream px-4 py-2 text-[15px] font-semibold text-ink peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                  {d}
                </span>
              </label>
            ))}
          </div>
          <label className="mt-4 flex items-start gap-3 text-[15px] text-ink/85">
            <input type="checkbox" name="wachtlijst" defaultChecked className="mt-1 h-4 w-4 accent-[#163763]" />
            Is de groep vol? Zet ons dan op de wachtlijst.
          </label>
        </fieldset>
      )}

      <div>
        <label htmlFor="bericht" className={label}>
          Opmerking <span className="font-normal text-ink/60">(mag leeg blijven)</span>
        </label>
        <textarea id="bericht" name="bericht" rows={3} className={field} placeholder="Bijvoorbeeld: waar je kind beter in wil worden" />
      </div>
      <button type="submit" className={`${btn} w-full py-4 text-[16px]`}>
        <WhatsAppIcon />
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
