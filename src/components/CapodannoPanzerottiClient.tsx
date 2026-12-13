"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import { siteConfig } from "@/config/site";
import { Sparkles, Calendar, MapPin, Phone, Download, Utensils, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CapodannoPanzerottiClient() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#fbf8f2] text-[#26170d] flex flex-col font-sans selection:bg-[#d89d42] selection:text-white">
      <Navbar />

      <main className="flex-1 py-8 sm:py-14 px-3 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Badge Evento */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#8c1d28] text-white text-xs uppercase tracking-widest font-bold shadow-md border border-[#d89d42]/60 animate-bounce">
              <Sparkles className="w-3.5 h-3.5 text-[#e5b364]" />
              <span>{t("Speciale Vigilia di Capodanno", "New Year's Eve Special")}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#201208] tracking-tight mt-3 mb-2">
              {t(
                <>
                  Panzerotti del <span className="text-[#8c1d28] italic">31 Dicembre</span>
                </>,
                <>
                  <span className="text-[#8c1d28] italic">December 31st</span> Panzerotti
                </>
              )}
            </h1>
            <p className="text-sm sm:text-base text-[#6d4d31] font-serif flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4 text-[#8c1d28]" />
              <span>
                {t(
                  "Giovedì 31 Dicembre 2026 • Solo Ritiro d'Asporto",
                  "Thursday December 31, 2026 • Takeaway Pickup Only"
                )}
              </span>
            </p>
          </div>

          {/* LA LOCANDINA ELEGANTE */}
          <div className="relative mx-auto max-w-2xl bg-gradient-to-b from-[#fdfbf7] via-[#f7f1e5] to-[#f2e7d3] rounded-3xl border-2 border-[#c69238] shadow-2xl p-6 sm:p-10 overflow-hidden">
            {/* Cornice interna */}
            <div className="absolute inset-2 sm:inset-3 border border-[#8c1d28]/30 rounded-2xl pointer-events-none" />

            {/* Testata */}
            <div className="relative z-10 text-center pb-5 mb-5 border-b border-[#c69238]/40">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8c1d28] font-bold block mb-1">
                {t("22 Frasi • Cucina Caratteristica Pugliese", "22 Frasi • Traditional Apulian Cuisine")}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1f1208]">
                {t("Prenotazione Panzerotti d'Asporto • Vigilia di Capodanno", "New Year's Eve Takeaway Panzerotti Reservation")}
              </h2>
            </div>

            {/* Dettagli */}
            <div className="relative z-10 space-y-4 text-center">
              <div className="p-4 rounded-2xl bg-white/80 border border-[#dfcfb9] shadow-xs">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8c1d28] font-bold block mb-1">
                  {t("La Tradizione della Vigilia", "New Year's Eve Tradition")}
                </span>
                <p className="font-serif font-bold text-lg sm:text-xl text-[#1f1209]">
                  {t("Panzerotti Artigianali Fatti a Mano", "Handmade Artisanal Panzerotti")}
                </p>
                <p className="text-xs sm:text-sm text-[#553e2d] mt-1">
                  {t(
                    "Fritti espressi al momento, dorati e filanti secondo la ricetta barese.",
                    "Freshly fried to order, golden and melty according to authentic Bari tradition."
                  )}
                </p>
              </div>

              {/* Stato prenotazione: non ancora attiva */}
              <div className="p-5 rounded-2xl bg-[#fffaf3] border border-[#c69238]/60 shadow-xs text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f2e7d5] border border-[#d6be9f] text-[#8c1d28] text-xs font-bold uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t("Prenotazioni non ancora attive", "Reservations not open yet")}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#553e2d] max-w-md mx-auto leading-relaxed">
                  {t(
                    "Le prenotazioni online per i panzerotti d'asporto del 31 Dicembre verranno attivate a breve su questa pagina.",
                    "Online reservations for December 31st takeaway panzerotti will open soon on this page."
                  )}
                </p>

                <button
                  type="button"
                  disabled
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#d6c9b8] text-[#6d5644] font-bold text-sm cursor-not-allowed opacity-85"
                >
                  <Utensils className="w-4 h-4" />
                  <span>{t("Prenotazione Disponibile a Breve", "Booking Opening Soon")}</span>
                </button>
              </div>
            </div>

            {/* Prenotazione Obbligatoria */}
            <div className="relative z-10 mt-5 p-3 rounded-xl bg-[#f2e7d5]/90 border border-[#dfcfb9] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
              <span className="text-xs font-serif font-bold text-[#8c1d28] uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#8c1d28] animate-ping" />
                {t("Si richiede la prenotazione", "Reservation required")}
              </span>
              <span className="text-xs text-[#553e2d] font-semibold">
                {t("Impasto fresco su ordinazione • Posti limitati", "Fresh dough made to order • Limited availability")}
              </span>
            </div>
          </div>

          {/* BOTTONI SECONDARI & LOCANDINA HD */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-[#faf5ec] text-[#26170d] border border-[#dfcfb9] font-semibold text-sm shadow-xs transition-all"
            >
              <Phone className="w-4 h-4 text-[#8c1d28]" />
              <span>{t("Chiama:", "Call:")} {siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href="/locandine/Locandina-Panzerotti-31-Dicembre-22Frasi.jpg"
              download="Locandina-Panzerotti-31-Dicembre-22Frasi.jpg"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#d89d42] hover:bg-[#e6ab4e] text-[#201208] font-bold text-sm shadow-xs transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{t("Scarica Locandina HD (JPG)", "Download HD Flyer (JPG)")}</span>
            </a>
          </div>

          {/* Dettagli Indirizzo */}
          <div className="mt-8 text-center text-xs text-[#6d4d31]">
            <p className="flex items-center justify-center gap-1.5 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#8c1d28]" />
              <span>{siteConfig.contact.address}</span>
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
