"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Clock, Star, Film, Home } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";

export default function MobileBottomBar() {
  const { t } = useLanguage();
  const whatsappMessage = t(
    siteConfig.contact.whatsappDefaultMessage,
    "Hi! I would like to book a table at 22 Frasi (30% WhatsApp discount)."
  );
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#fdfaf5]/95 backdrop-blur-lg border-t border-[#dfcfb9] px-2 py-1.5 shadow-lg safe-area-bottom">
      <div className="flex items-center justify-around gap-1 max-w-md mx-auto">
        {/* Home */}
        <Link
          href="/"
          className="flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl text-[#6d5644] active:bg-[#f2e7d5] transition-colors"
        >
          <Home className="w-4 h-4 text-[#8c1d28] mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">Home</span>
        </Link>

        {/* Menù PDF */}
        <Link
          href="/menu"
          className="flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl text-[#6d5644] active:bg-[#f2e7d5] transition-colors"
        >
          <Clock className="w-4 h-4 text-[#d89d42] mb-0.5" />
          <span className="text-[10px] font-bold text-[#8c1d28]">{t("Menù", "Menu")}</span>
        </Link>

        {/* WhatsApp Prenota (Centrale in Evidenza con badge -30%) */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex-[1.4] flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs active:scale-95 transition-all"
        >
          <span className="absolute -top-2 right-1 px-1.5 py-0.2 rounded-full bg-[#8c1d28] text-white text-[9px] font-black tracking-tight border border-white">
            -30%
          </span>
          <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
          <span className="text-xs">{t("Prenota", "Book")}</span>
        </a>

        {/* Esperienza Foto/Video */}
        <Link
          href="/esperienza"
          className="flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl text-[#6d5644] active:bg-[#f2e7d5] transition-colors"
        >
          <Film className="w-4 h-4 text-[#6d5644] mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">{t("Foto/Video", "Photos/Video")}</span>
        </Link>

        {/* Recensioni */}
        <Link
          href="/recensioni"
          className="flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl text-[#6d5644] active:bg-[#f2e7d5] transition-colors"
        >
          <Star className="w-4 h-4 text-[#00aa6c] mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">{t("Recensioni", "Reviews")}</span>
        </Link>
      </div>
    </div>
  );
}
