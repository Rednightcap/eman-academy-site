import Link from "next/link";
import { btn } from "./site";

export default function Cta() {
  return (
    <section className="px-5 pb-16 pt-4 sm:px-8 sm:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-sun px-7 py-10 sm:px-12 sm:py-12 md:flex-row md:items-center">
        <div>
          <h2 className="font-head text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[36px]">
            Kom een keer meetrainen
          </h2>
          <p className="mt-2 text-[17px] text-ink/85">
            Een proeftraining kost €14,99. Daarna beslis je of je verder wilt.
          </p>
        </div>
        <Link href="/aanmelden" className={btn}>
          Proeftraining boeken
        </Link>
      </div>
    </section>
  );
}
