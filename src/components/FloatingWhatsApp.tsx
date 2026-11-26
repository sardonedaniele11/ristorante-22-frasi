"use client";

import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/SocialIcons";

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    siteConfig.contact.whatsappDefaultMessage
  )}`;

  return (
    <aside aria-label="Contatto rapido WhatsApp" className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3">
      {/* Tooltip hint on hover */}
      <span className="hidden sm:inline-block bg-[#8c1d28] text-white text-xs px-3.5 py-1.5 rounded-full border border-[#d89d42]/70 shadow-xl font-bold">
        Prenota su WhatsApp • Sconto -30%!
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contattaci su WhatsApp per prenotare con il 30% di sconto"
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full shadow-2xl shadow-emerald-500/40 transition-all duration-300 transform hover:scale-110 active:scale-95"
      >
        {/* Badge -30% */}
        <span className="absolute -top-1.5 -right-1.5 bg-[#8c1d28] text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border-2 border-white shadow-xs z-20">
          -30%
        </span>
        {/* Subtle pulsing rings */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping opacity-75" />
        <WhatsAppIcon className="w-7 h-7 fill-white relative z-10" />
      </a>
    </aside>
  );
}
