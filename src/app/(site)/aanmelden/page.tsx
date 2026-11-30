import type { Metadata } from "next";
import { WHATSAPP_DISPLAY, WHATSAPP_URL, textLink } from "@/components/site";
import AanmeldForm from "./form";

export const metadata: Metadata = {
  title: "Aanmelden",
  description: "Meld je kind aan voor een proeftraining of een abonnement bij Eman Academy.",
};

const stappen = [
  "Je vult het formulier in en verstuurt het via WhatsApp.",
  "Sam reageert binnen een dag en plant een proeftraining in.",
  "Na de proeftraining kies je of je verder wilt en met welk abonnement.",
];

export default function Aanmelden() {
  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h1 className="font-head text-[36px] font-extrabold leading-[1.08] tracking-tight text-navy sm:text-[46px]">
            Aanmelden
          </h1>
          <p className="mt-5 text-[18px] leading-relaxed text-ink/80">
            De meeste spelers beginnen met een proeftraining van €14,99. Je kunt ook meteen een
            abonnement of privétraining aanvragen.
          </p>

          <h2 className="mt-10 font-head text-[20px] font-bold text-navy">Zo gaat het</h2>
          <ol className="mt-4 space-y-3 text-[16px] leading-relaxed text-ink/85">
            {stappen.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="font-semibold text-navy">{i + 1}.</span>
                {s}
              </li>
            ))}
          </ol>

          <p className="mt-10 text-[16px] leading-relaxed text-ink/85">
            Liever gewoon een bericht sturen? Dat kan ook:{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 sm:p-9">
          <AanmeldForm />
        </div>
      </div>
    </section>
  );
}
