import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "./icons";
import { WA_PROEF, btn, btnGhost, wrap } from "./site";

export default function Cta({
  titel = "Kom een keer meetrainen",
  tekst = "Een uur meedoen in een groep van maximaal vijf. Kost €14,99. Bevalt het niet, dan krijg je je geld terug.",
}: {
  titel?: string;
  tekst?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className={wrap}>
        <div className="relative grid overflow-hidden rounded-[28px] bg-sun md:grid-cols-[1.4fr_1fr]">
          <div className="relative z-10 px-7 py-10 sm:px-12 sm:py-14">
            <h2 className="font-head text-[34px] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink sm:text-[48px]">
              {titel}
            </h2>
            <p className="mt-4 max-w-xl text-[18px] leading-relaxed text-ink/85">{tekst}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/aanmelden" className={btn}>
                Proeftraining boeken
              </Link>
              <a href={WA_PROEF} target="_blank" rel="noopener noreferrer" className={`${btnGhost} border-ink/25 text-ink hover:border-ink`}>
                <WhatsAppIcon />
                App Sam direct
              </a>
            </div>
          </div>
          <div className="relative hidden min-h-[300px] md:block">
            <Image src="/hero-bg.jpg" alt="" fill sizes="40vw" className="object-cover object-[30%_center]" />
          </div>
        </div>
      </div>
    </section>
  );
}
