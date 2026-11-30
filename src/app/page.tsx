"use client";

import { useState, useEffect, type FormEvent, type ReactNode } from "react";

/* ═══════════════════════════════════════════════════════════
   BASIS
   ═══════════════════════════════════════════════════════════ */

const WHATSAPP_URL = "https://wa.me/31600000000"; // TODO: echt nummer van Sam invullen

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${
        dark ? "text-sun" : "text-blue"
      }`}
    >
      <span className={`h-2 w-2 ${dark ? "bg-sun" : "bg-blue"}`} />
      {children}
    </p>
  );
}

function Check({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
        dark ? "bg-sun text-ink" : "bg-blue/10 text-blue"
      }`}
      aria-hidden
    >
      ✓
    </span>
  );
}

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-blue px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-dark";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/15 px-7 py-[14px] text-sm font-bold text-ink transition hover:border-ink";

/* ═══════════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════════ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 10);
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { label: "Over Sam", href: "#over-sam" },
    { label: "Training", href: "#waarom" },
    { label: "Prijzen", href: "#prijzen" },
    { label: "Rapport", href: "/rapport" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? "border-ink/10 bg-paper/90 backdrop-blur-lg" : "border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <a href="#" className="flex items-center gap-2.5" aria-label="Eman Academy — naar boven">
          <span className="flex h-9 w-9 items-center justify-center bg-ink font-display text-xl leading-none text-sun">
            EA
          </span>
          <span className="font-display text-2xl leading-none tracking-wide text-ink">
            Eman Academy
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-ink/70 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a href="#aanmelden" className={`${btnPrimary} px-5 py-2.5`}>
            Boek proeftraining
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-0.5 w-6 bg-ink transition ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink transition ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink transition ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col gap-1 bg-paper px-4 pt-6 md:hidden">
          {[...links, { label: "Aanmelden", href: "#aanmelden" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-ink/10 py-4 font-display text-4xl tracking-wide text-ink"
            >
              {l.label}
            </a>
          ))}
          <a href="#aanmelden" onClick={() => setMenuOpen(false)} className={`${btnPrimary} mt-6`}>
            Boek proeftraining — €14,99
          </a>
        </div>
      )}
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════════ */

function Hero() {
  const stats = [
    { value: "5", label: "spelers max per groep" },
    { value: "60", label: "minuten vol gas" },
    { value: "52", label: "weken per jaar" },
  ];

  return (
    <section className="px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <Eyebrow>Jeugdvoetbal · Den Haag · 7–14 jaar</Eyebrow>
          <h1 className="font-display text-[clamp(3.6rem,11vw,7.5rem)] leading-[0.88] tracking-tight text-ink">
            Echte training
            <br />
            <span className="relative isolate inline-block text-blue">
              voelt zo.
              <span className="absolute bottom-[0.06em] left-0 -z-10 h-[0.16em] w-full bg-sun" aria-hidden />
            </span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-ink/75">
            Kleine groepen, harde trainingen en een coach die het nationale team van Aruba heeft
            gehaald. Voor spelers die écht beter willen worden.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#aanmelden" className={btnPrimary}>
              Boek een proeftraining <span aria-hidden>→</span>
            </a>
            <a href="#prijzen" className={btnGhost}>
              Bekijk prijzen
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 border-t-2 border-ink pt-5">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-5xl leading-none text-ink">{s.value}</dd>
                <dd className="mt-1 text-xs font-medium leading-snug text-ink/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-ink sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              src="/hero-bg.jpg"
              alt="Voetballer neemt de bal mee op het gras"
              loading="eager"
              className="h-full w-full object-cover object-[30%_center]"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl bg-ink p-5 text-white shadow-xl sm:left-auto sm:right-6 sm:w-80">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-sun">Proeftraining</p>
              <p className="mt-1 text-sm text-white/80">Eén sessie, geen verplichtingen</p>
            </div>
            <p className="font-display text-4xl leading-none">€14,99</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   BAND
   ═══════════════════════════════════════════════════════════ */

function Band() {
  const items = ["Nationaal team Aruba", "UEFA C gediplomeerd", "Max 5 spelers", "Jaarrond training", "Den Haag"];
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-10 whitespace-nowrap">
          {t}
          <span className="text-sun" aria-hidden>★</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden bg-ink py-5 font-display text-2xl tracking-wide text-white sm:text-3xl">
      <div className="marquee flex w-max">
        {row}
        <div aria-hidden className="flex">{row}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   OVER SAM
   ═══════════════════════════════════════════════════════════ */

function OverSam() {
  const cv = [
    { label: "Speler", value: "Nationaal team Aruba · SVV Scheveningen · Spartaan ’20" },
    { label: "Coach", value: "JO13-1 SVV Scheveningen (hoofdklasse) · Spartaan ’20" },
    { label: "Diploma’s", value: "UEFA C · UEFA B (verwacht 2026) · Fitness A" },
  ];

  return (
    <section id="over-sam" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <figure className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-3xl bg-ink">
            <img
              src="/sam.jpg"
              alt="Sam Eman (rechts) met de beker na een gewonnen finale"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[70%_center]"
            />
            <div className="absolute left-4 top-4 rounded-full bg-sun px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
              Hoofdtrainer
            </div>
          </div>
          <figcaption className="mt-3 text-sm text-ink/60">
            Sam staat rechts. De ander is ook gezellig, maar jouw kind wil bij Sam trainen.
          </figcaption>
        </figure>

        <div>
          <Eyebrow>Over de coach</Eyebrow>
          <h2 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.92] text-ink">
            Van een stoffig veldje in Aruba naar <span className="text-blue">jouw training.</span>
          </h2>

          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-ink/80">
            <p>
              Een jochie van 6 op een stoffig veldje in Aruba. Geen schoenen, geen trainingsschema,
              geen coach. Gewoon een bal en de straat. Elke dag, tot het donker werd. Dat was het begin
              van Sam Eman.
            </p>
            <p>
              Van die straat groeide hij naar het nationale team van Aruba. Niet omdat iemand hem
              ontdekte, maar omdat hij niet stopte. Die honger om elke dag beter te worden zit in alles
              wat Sam doet.
            </p>
            <p>
              Twee jaar geleden stapte hij op het vliegtuig naar Nederland. Hij nam mee wat hij had:
              de rauwheid van het straatvoetbal, de intensiteit van Zuid-Amerika en de mentaliteit dat
              je doorgaat als je lichaam zegt dat het genoeg is.
            </p>
            <p>
              Waarom hij coacht? Omdat hij ziet wat veel trainers missen: een kind met talent dat
              verdwijnt in een groep van 18. Bij Sam krijg je die ruimte. Maximaal 5 spelers.
              60 minuten. Alles eruit.
            </p>
          </div>

          <blockquote className="mt-10 rounded-2xl bg-blue p-7 text-white sm:p-8">
            <p className="font-display text-3xl leading-tight sm:text-4xl">
              “Na een training bij Sam zijn je benen kapot, je hoofd leeg en je hart vol.”
            </p>
            <footer className="mt-3 text-sm font-semibold text-white/80">Wie terugkomt, wil het écht.</footer>
          </blockquote>

          <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {cv.map((item) => (
              <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                <dt className="text-sm font-bold uppercase tracking-wider text-blue">{item.label}</dt>
                <dd className="text-[15px] text-ink/80">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   WAAROM
   ═══════════════════════════════════════════════════════════ */

function Waarom() {
  const cards = [
    {
      num: "01",
      title: "Kleine groepen",
      body: "Maximaal 5 spelers per sessie. Geen kinderen die verdwijnen in een groep van 15. Elke minuut aandacht.",
    },
    {
      num: "02",
      title: "Zuid-Amerikaanse mentaliteit",
      body: "Rauw, intensief, mentaal. Voetbal is meer dan techniek, en die intensiteit vind je nergens anders in Den Haag.",
    },
    {
      num: "03",
      title: "Jaarrond training",
      body: "Geen losse blokken. Consistent trainen is consistent groeien. 52 weken per jaar.",
    },
    {
      num: "04",
      title: "Pad naar hoger niveau",
      body: "Voor spelers met ambitie. Met een netwerk richting ADO, Sparta en Feyenoord.",
    },
  ];

  return (
    <section id="waarom" className="scroll-mt-16 bg-ink px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow dark>Waarom Eman Academy</Eyebrow>
            <h2 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.92]">
              Geen voetbalschool.
              <br />
              <span className="text-sun">Een ontwikkelings&shy;programma.</span>
            </h2>
          </div>
          <div className="overflow-hidden rounded-3xl">
            <img
              src="/actie.jpg"
              alt="Kopduel tijdens een wedstrijd van SVV Scheveningen"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.num}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-sun/60 sm:p-8"
            >
              <span className="font-display text-5xl leading-none text-sun">{c.num}</span>
              <h3 className="mt-4 font-display text-3xl tracking-wide">{c.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-white/75">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   HOE WERKT HET
   ═══════════════════════════════════════════════════════════ */

function HoeWerktHet() {
  const steps = [
    { title: "Meld je aan", desc: "Vul het formulier in of stuur een WhatsApp. Duurt 30 seconden." },
    { title: "Proeftraining", desc: "Je kind traint één sessie mee voor €14,99. Zonder verplichtingen." },
    { title: "Start met trainen", desc: "Kies een pakket en word elke week een stukje beter." },
  ];

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Hoe werkt het</Eyebrow>
        <h2 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.92] text-ink">
          In 3 stappen op het veld.
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-white p-7 shadow-[0_1px_0_rgba(10,26,51,0.08)]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sun font-display text-2xl text-ink">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-3xl text-ink">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink/70">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PRIJZEN
   ═══════════════════════════════════════════════════════════ */

type Plan = {
  name: string;
  price: string;
  unit: string;
  features: string[];
  cta: string;
  featured?: boolean;
  gear?: boolean;
};

function PlanCard({ plan }: { plan: Plan }) {
  const dark = !!plan.featured;
  return (
    <div
      className={`relative flex flex-col rounded-3xl p-7 sm:p-8 ${
        dark ? "bg-ink text-white shadow-2xl md:-my-4 md:py-12" : "border-2 border-ink/10 bg-white text-ink"
      }`}
    >
      {dark && (
        <span className="absolute -top-3.5 left-7 rounded-full bg-sun px-4 py-1 text-xs font-bold uppercase tracking-wider text-ink">
          Meest gekozen
        </span>
      )}
      <h3 className="font-display text-3xl tracking-wide">{plan.name}</h3>
      <p className="mt-3 flex items-baseline gap-1">
        <span className="font-display text-7xl leading-none">{plan.price}</span>
        <span className={`text-sm font-medium ${dark ? "text-white/70" : "text-ink/60"}`}>{plan.unit}</span>
      </p>
      <ul className="mt-7 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className={`flex gap-3 text-[15px] ${dark ? "text-white/90" : "text-ink/80"}`}>
            <Check dark={dark} />
            {f}
          </li>
        ))}
      </ul>
      {plan.gear && (
        <div className="mt-6 rounded-xl border border-sun/40 bg-sun/10 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-sun">Inclusief gear-pakket</p>
          <p className="mt-1 text-sm text-white/90">Trainingsshirt · Trainingsbroek · Bidon</p>
        </div>
      )}
      <a
        href="#aanmelden"
        className={`mt-8 rounded-full py-4 text-center text-sm font-bold transition ${
          dark ? "bg-sun text-ink hover:bg-white" : "border-2 border-ink text-ink hover:bg-ink hover:text-white"
        }`}
      >
        {plan.cta}
      </a>
    </div>
  );
}

function Prijzen() {
  const plans: Plan[] = [
    {
      name: "Flex",
      price: "€125",
      unit: "/maand",
      features: ["Wekelijkse groepstraining", "Max 5 spelers per groep", "60 minuten per sessie", "Maandelijks opzegbaar"],
      cta: "Start met Flex",
    },
    {
      name: "Jaarplan",
      price: "€99",
      unit: "/maand",
      features: ["Wekelijkse groepstraining", "Max 5 spelers per groep", "60 minuten per sessie"],
      cta: "Start met het jaarplan",
      featured: true,
      gear: true,
    },
    {
      name: "Privé 1-op-1",
      price: "€49",
      unit: "/sessie",
      features: ["Sam helemaal voor jou alleen", "60 minuten, volledig op maat", "Plan wanneer het uitkomt", "Geen abonnement nodig"],
      cta: "Plan een sessie",
    },
  ];

  return (
    <section id="prijzen" className="scroll-mt-16 bg-white px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Aanbod &amp; prijzen</Eyebrow>
            <h2 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.92] text-ink">
              Train met de beste.
              <br />
              <span className="text-blue">Kies hoe.</span>
            </h2>
          </div>
          <a
            href="#aanmelden"
            className="flex items-center justify-between gap-6 rounded-2xl bg-sun px-6 py-5 text-ink transition hover:-translate-y-0.5 md:w-96"
          >
            <span>
              <span className="block text-xs font-bold uppercase tracking-wider">Eerst proberen?</span>
              <span className="mt-0.5 block text-sm font-medium">Proeftraining, zonder verplichtingen</span>
            </span>
            <span className="font-display text-4xl leading-none">€14,99</span>
          </a>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3 md:items-center">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl divide-y divide-ink/10 border-y border-ink/10">
          <details className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink">
              Meer dan 1x per week trainen?
              <span className="text-xl transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
              Abonnees kunnen extra sessies bijboeken voor €25 per sessie, op basis van beschikbaarheid.
            </p>
          </details>
          <details className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink">
              Voorwaarden
              <span className="text-xl transition group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink/70">
              <p>
                <strong className="text-ink">Jaarplan:</strong> 12 maanden contract, maandelijkse betaling.
                Gear wordt uitgereikt na maand 2. Na 12 maanden loopt het abonnement door als Flex (€125/mnd),
                tenzij een nieuw jaarcontract wordt afgesloten.
              </p>
              <p>
                <strong className="text-ink">Flex:</strong> opzeggen vóór de 15e van de maand = stopt einde
                volgende maand. Trainingsshirt verplicht na de eerste maand (€35, apart te bestellen).
              </p>
              <p>
                <strong className="text-ink">Alle trainingen:</strong> onder voorbehoud van beschikbaarheid.
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   TESTIMONIAL
   ═══════════════════════════════════════════════════════════ */

function Testimonial() {
  return (
    <section className="bg-blue px-4 py-20 text-white sm:px-6 sm:py-24">
      <figure className="mx-auto max-w-4xl">
        <span className="font-display text-8xl leading-[0.5] text-sun" aria-hidden>
          “
        </span>
        <blockquote className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02]">
          Mijn zoon kwam thuis en zei: ‘Papa, dít is hoe training moet voelen.’ Sindsdien vraagt hij elke
          week wanneer de volgende sessie is.
        </blockquote>
        <figcaption className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/80">
          Vader van een speler, Den Haag
        </figcaption>
      </figure>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   AANMELDEN
   ═══════════════════════════════════════════════════════════ */

function Aanmelden() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: formulier koppelen (bijv. Brevo, Formspree of e-mail) — nu wordt er nog niets verstuurd
    setSubmitted(true);
  };

  const field =
    "w-full rounded-xl border-2 border-ink/10 bg-paper px-4 py-3.5 text-[16px] text-ink placeholder:text-ink/45 transition focus:border-blue focus:bg-white focus:outline-none";
  const label = "mb-1.5 block text-sm font-semibold text-ink";

  return (
    <section id="aanmelden" className="scroll-mt-16 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>Aanmelden</Eyebrow>
          <h2 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.92] text-ink">
            Klaar om te <span className="text-blue">beginnen?</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
            Vul het formulier in en Sam neemt binnen 24 uur contact op via WhatsApp. Een proeftraining kost
            €14,99.
          </p>
          <div className="mt-8 rounded-2xl bg-ink p-6 text-white">
            <p className="text-sm text-white/75">Liever direct contact?</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 font-display text-3xl text-sun hover:text-white"
            >
              WhatsApp Sam →
            </a>
          </div>
          <p className="mt-6 text-sm font-semibold text-ink/70">Beperkt aantal plekken per groep.</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_-30px_rgba(10,26,51,0.35)] sm:p-10">
          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sun font-display text-3xl text-ink">
                ✓
              </div>
              <p className="mt-6 font-display text-4xl text-ink">Aanmelding ontvangen!</p>
              <p className="mt-2 text-ink/70">Sam neemt binnen 24 uur contact op via WhatsApp.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ouder" className={label}>Naam ouder / verzorger</label>
                  <input id="ouder" type="text" required autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="kind" className={label}>Naam kind</label>
                  <input id="kind" type="text" required className={field} />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="leeftijd" className={label}>Leeftijd kind</label>
                  <input id="leeftijd" type="number" min={5} max={18} required inputMode="numeric" className={field} />
                </div>
                <div>
                  <label htmlFor="club" className={label}>
                    Huidige club <span className="font-normal text-ink/50">(optioneel)</span>
                  </label>
                  <input id="club" type="text" className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="tel" className={label}>WhatsApp-nummer</label>
                <input id="tel" type="tel" required autoComplete="tel" placeholder="06 12345678" className={field} />
              </div>
              <div>
                <label htmlFor="interesse" className={label}>Waar heb je interesse in?</label>
                <select id="interesse" required defaultValue="proeftraining" className={`${field} appearance-none`}>
                  <option value="proeftraining">Proeftraining — €14,99</option>
                  <option value="jaarplan">Jaarplan — €99/maand</option>
                  <option value="flex">Flex — €125/maand</option>
                  <option value="prive">Privé 1-op-1 — €49/sessie</option>
                </select>
              </div>
              <button type="submit" className={`${btnPrimary} w-full py-5 text-base`}>
                Stuur aanmelding →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════ */

function Footer() {
  return (
    <footer className="bg-ink px-4 pb-8 pt-16 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-[clamp(3rem,9vw,6rem)] leading-[0.85]">
              Echte training
              <br />
              <span className="text-sun">voelt zo.</span>
            </p>
          </div>
          <div className="space-y-2 text-sm text-white/75 md:text-right">
            <p className="font-display text-2xl tracking-wide text-white">Eman Academy</p>
            <p>Den Haag, Nederland</p>
            <a
              href="https://instagram.com/emanacademy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-white hover:text-sun"
            >
              Instagram @emanacademy
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <span>© 2026 Eman Academy</span>
          <span>Een Catalina Group onderneming</span>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════ */

export default function Home() {
  return (
    <div className="home min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <Hero />
        <Band />
        <OverSam />
        <Waarom />
        <HoeWerktHet />
        <Prijzen />
        <Testimonial />
        <Aanmelden />
      </main>
      <Footer />
    </div>
  );
}
