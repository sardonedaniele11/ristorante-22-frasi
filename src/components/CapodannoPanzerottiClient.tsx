"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import { siteConfig } from "@/config/site";
import { Sparkles, Calendar, MapPin, Phone, Download, Utensils, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";

export default function CapodannoPanzerottiClient() {
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState<string>("6");
  const [mode, setMode] = useState<"asporto" | "tavolo">("asporto");
  const [timeSlot, setTimeSlot] = useState<string>("20:00");

  const bookingMessage = t(
    `Ciao! Vorrei prenotare ${quantity} panzerotti per la cena del 31 Dicembre (Vigilia di Capodanno) da 22 Frasi.\nModalità: ${
      mode === "asporto" ? "Ritiro d'asporto" : "Cena al tavolo"
    }\nOrario indicato: ${timeSlot}`,
    `Hi! I would like to book ${quantity} panzerotti for New Year's Eve dinner on December 31st at 22 Frasi.\nOption: ${
      mode === "asporto" ? "Takeaway pickup" : "Dine-in table"
    }\nPreferred time: ${timeSlot}`
  );

  const whatsappBookingUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    bookingMessage
  )}`;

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
                  "Giovedì 31 Dicembre 2026 • Cena della Vigilia",
                  "Thursday December 31, 2026 • New Year's Eve Dinner"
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
                {t("Prenotazione Panzerotti Vigilia di Capodanno", "New Year's Eve Panzerotti Reservation")}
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

              {/* Configuratore rapido prenotazione tramite sito */}
              <div className="p-5 rounded-2xl bg-[#fffaf3] border border-[#c69238]/60 shadow-xs text-left space-y-4">
                <div className="flex items-center gap-2 text-[#8c1d28] font-serif font-bold text-sm sm:text-base justify-center">
                  <Utensils className="w-4 h-4" />
                  <span>{t("Prenota i Tuoi Panzerotti dal Sito", "Book Your Panzerotti Online")}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6d4d31] mb-1">
                      {t("Quantità", "Quantity")}
                    </label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full rounded-xl border border-[#dfcfb9] bg-white px-3 py-2 text-sm font-semibold text-[#26170d] focus:outline-none focus:border-[#8c1d28]"
                    >
                      <option value="2">2 {t("panzerotti", "panzerotti")}</option>
                      <option value="4">4 {t("panzerotti", "panzerotti")}</option>
                      <option value="6">6 {t("panzerotti", "panzerotti")}</option>
                      <option value="8">8 {t("panzerotti", "panzerotti")}</option>
                      <option value="10">10 {t("panzerotti", "panzerotti")}</option>
                      <option value="12">12 {t("panzerotti", "panzerotti")}</option>
                      <option value="15+">15+ {t("(da concordare)", "(custom)")}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6d4d31] mb-1">
                      {t("Modalità", "Option")}
                    </label>
                    <select
                      value={mode}
                      onChange={(e) => setMode(e.target.value as "asporto" | "tavolo")}
                      className="w-full rounded-xl border border-[#dfcfb9] bg-white px-3 py-2 text-sm font-semibold text-[#26170d] focus:outline-none focus:border-[#8c1d28]"
                    >
                      <option value="asporto">{t("Ritiro d'Asporto", "Takeaway Pickup")}</option>
                      <option value="tavolo">{t("Cena al Tavolo", "Dine-in Table")}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6d4d31] mb-1 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#8c1d28]" />
                      <span>{t("Orario", "Time")}</span>
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full rounded-xl border border-[#dfcfb9] bg-white px-3 py-2 text-sm font-semibold text-[#26170d] focus:outline-none focus:border-[#8c1d28]"
                    >
                      <option value="19:30">19:30</option>
                      <option value="20:00">20:00</option>
                      <option value="20:30">20:30</option>
                      <option value="21:00">21:00</option>
                      <option value="21:30">21:30</option>
                      <option value="22:00">22:00</option>
                    </select>
                  </div>
                </div>

                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:scale-[1.01] transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-white" />
                  <span>{t("Conferma Prenotazione Panzerotti", "Confirm Panzerotti Reservation")}</span>
                </a>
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
