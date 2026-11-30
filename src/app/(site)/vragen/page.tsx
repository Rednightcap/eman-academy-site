import type { Metadata } from "next";
import { Vragen } from "@/components/blocks";
import Cta from "@/components/cta";
import { WhatsAppIcon } from "@/components/icons";
import { WHATSAPP_DISPLAY, WHATSAPP_URL, btnGhost, lead, wrap } from "@/components/site";
import { faq } from "@/content/site";

export const metadata: Metadata = {
  title: "Veelgestelde vragen",
  description: "Antwoorden op vragen van ouders over de training, prijzen, het maandrapport en aanmelden bij Eman Academy.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export default function VragenPagina() {
  return (
    <>
      <section className="pb-6 pt-10 sm:pt-14">
        <div className={wrap}>
          <h1 className="font-head text-[44px] font-extrabold leading-[1] tracking-[-0.03em] text-navy sm:text-[62px]">
            Vragen van ouders
          </h1>
          <p className={`${lead} mt-6 max-w-2xl text-ink/80`}>
            Staat je vraag er niet bij? App Sam, hij reageert binnen 24 uur.
          </p>
        </div>
      </section>

      <section className="pb-10 pt-6">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16`}>
          <nav className="lg:sticky lg:top-28 lg:self-start" aria-label="Onderwerpen">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 lg:flex-col">
              {faq.map((c) => (
                <li key={c.cat}>
                  <a
                    href={`#${slug(c.cat)}`}
                    className="block py-1 text-[16px] font-semibold text-navy underline decoration-navy/25 underline-offset-4 hover:decoration-navy"
                  >
                    {c.cat}
                  </a>
                </li>
              ))}
            </ul>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${btnGhost} mt-8 hidden lg:inline-flex`}>
              <WhatsAppIcon />
              {WHATSAPP_DISPLAY}
            </a>
          </nav>
          <div className="space-y-14">
            {faq.map((c) => (
              <div key={c.cat} id={slug(c.cat)} className="scroll-mt-32">
                <h2 className="font-head text-[26px] font-extrabold tracking-tight text-navy sm:text-[30px]">{c.cat}</h2>
                <div className="mt-4">
                  <Vragen items={c.vragen} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
