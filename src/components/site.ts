export const WHATSAPP_NUMBER = "31645358132";
export const WHATSAPP_DISPLAY = "06 45 35 81 32";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const waMet = (tekst: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(tekst)}`;
export const WA_PROEF = waMet("Hoi Sam, ik wil graag een proeftraining boeken voor mijn kind.");
export const INSTAGRAM_URL = "https://instagram.com/emanacademy";

export const NAV = [
  { label: "Over Sam", href: "/over-sam" },
  { label: "Training", href: "/training" },
  { label: "Prijzen", href: "/prijzen" },
  { label: "Maandrapport", href: "/rapport" },
  { label: "Vragen", href: "/vragen" },
];

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold transition-colors";
export const btn = `${base} bg-navy text-white hover:bg-navy-light`;
export const btnLight = `${base} bg-cream text-navy hover:bg-white`;
export const btnSun = `${base} bg-sun text-ink hover:bg-[#ffd648]`;
export const btnGhost = `${base} border-2 border-navy/25 text-navy hover:border-navy`;
export const btnGhostLight = `${base} border-2 border-white/35 text-white hover:border-white`;
export const textLink =
  "font-semibold text-navy underline decoration-navy/30 decoration-2 underline-offset-4 hover:decoration-navy";

export const wrap = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12";
export const h1 = "font-head text-[40px] font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-[56px] lg:text-[68px]";
export const h2 = "font-head text-[32px] font-extrabold leading-[1.06] tracking-[-0.02em] sm:text-[42px] lg:text-[48px]";
export const h3 = "font-head text-[21px] font-bold leading-tight tracking-tight";
export const lead = "text-[18px] leading-relaxed sm:text-[20px]";
