import Link from "next/link";
import { btnLight } from "./site";

export default function Cta() {
  return (
    <section className="bg-navy">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
        <div className="text-white">
          <h2 className="font-head text-[28px] font-bold leading-tight tracking-tight sm:text-[32px]">
            Kom een keer meetrainen
          </h2>
          <p className="mt-2 text-[17px] text-white/85">
            Een proeftraining kost €14,99. Daarna beslis je of je verder wilt.
          </p>
        </div>
        <Link href="/aanmelden" className={btnLight}>
          Proeftraining boeken
        </Link>
      </div>
    </section>
  );
}
