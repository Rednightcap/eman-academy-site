import type { Metadata } from "next";
import { WhatsAppIcon } from "@/components/icons";
import { WA_PROEF, WHATSAPP_DISPLAY, wrap } from "@/components/site";
import AanmeldForm from "./form";

export const metadata: Metadata = {
  title: "Aanmelden",
  description: "Boek een proeftraining van €14,99 of vraag een abonnement aan bij Eman Academy. Niet goed, geld terug.",
};

const stappen = [
  ["Formulier invullen", "WhatsApp opent met je bericht klaar. Jij drukt op verzenden."],
  ["Sam reageert binnen 24 uur", "Hij stelt een groep en een dag voor."],
  ["Proeftraining", "Je kind traint een uur mee. Niet goed? Geld terug."],
  ["Kies een plan", "Pas na de proeftraining. Sam geeft advies, jij beslist."],
];

export default async function Aanmelden({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  return (
    <section className="pb-16 pt-10 sm:pb-24 sm:pt-14">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
        <div>
          <h1 className="font-head text-[44px] font-extrabold leading-[1] tracking-[-0.03em] text-navy sm:text-[62px]">
            Aanmelden
          </h1>
          <p className="mt-6 text-[19px] leading-relaxed text-ink/80">
            De meeste spelers beginnen met een proeftraining van <strong className="text-ink">€14,99</strong>. Je
            kunt ook meteen een abonnement of privétraining aanvragen.
          </p>

          <ol className="mt-10 space-y-5">
            {stappen.map(([t, u], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy font-display text-[20px] text-sun">
                  {i + 1}
                </span>
                <div>
                  <p className="font-head text-[18px] font-bold text-ink">{t}</p>
                  <p className="text-[16px] text-ink/75">{u}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-[22px] bg-cream p-6">
            <p className="font-head text-[18px] font-bold text-ink">Liever direct appen?</p>
            <a
              href={WA_PROEF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1f9d55] px-5 py-3 text-[15px] font-bold text-white hover:bg-[#178a49]"
            >
              <WhatsAppIcon />
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        <div className="self-start rounded-[28px] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,38,69,0.5)] sm:p-10">
          <AanmeldForm plan={plan} />
        </div>
      </div>
    </section>
  );
}
