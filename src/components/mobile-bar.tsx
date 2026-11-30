import Link from "next/link";
import { WhatsAppIcon } from "./icons";
import { WA_PROEF } from "./site";

/* Vaste balk onderin op mobiel, zodat aanmelden altijd één tik is. */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 print:hidden border-t border-line bg-paper/95 p-3 backdrop-blur lg:hidden">
      <div className="flex gap-2">
        <a
          href={WA_PROEF}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="App Sam via WhatsApp"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1f9d55] text-white"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
        <Link
          href="/aanmelden"
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-navy text-[15px] font-bold text-white"
        >
          Proeftraining boeken · €14,99
        </Link>
      </div>
    </div>
  );
}
