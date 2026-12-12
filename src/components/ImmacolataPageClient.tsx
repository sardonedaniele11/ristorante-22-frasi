"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import { siteConfig } from "@/config/site";
import { Sparkles, Calendar, MapPin, Phone, Download } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";

export default function ImmacolataPageClient() {
  const { t } = useLanguage();
  const whatsappEventUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    t(
      "Ciao! Vorrei prenotare un tavolo per il Pranzo dell'8 Dicembre (Festa dell'Immacolata) da 22 Frasi a Bari.",
      "Hi! I would like to book a table for the December 8th Lunch at 22 Frasi in Bari."
    )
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
              <span>{t("Speciale Festa dell'Immacolata", "Immaculate Conception Special")}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#201208] tracking-tight mt-3 mb-2">
              {t(
                <>
                  Pranzo dell&apos;<span className="text-[#8c1d28] italic">8 Dicembre</span>
                </>,
                <>
                  <span className="text-[#8c1d28] italic">December 8th</span> Lunch
                </>
              )}
            </h1>
            <p className="text-sm sm:text-base text-[#6d4d31] font-serif flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4 text-[#8c1d28]" />
              <span>{t("Lunedì 8 Dicembre 2026 • Solo a Pranzo", "Monday December 8, 2026 • Lunch Only")}</span>
            </p>
          </div>

          {/* LA LOCANDINA ELEGANTE DEL MENU */}
          <div className="relative mx-auto max-w-2xl bg-gradient-to-b from-[#fdfbf7] via-[#f7f1e5] to-[#f2e7d3] rounded-3xl border-2 border-[#c69238] shadow-2xl p-6 sm:p-10 overflow-hidden">
            {/* Cornice interna */}
            <div className="absolute inset-2 sm:inset-3 border border-[#8c1d28]/30 rounded-2xl pointer-events-none" />

            {/* Testata */}
            <div className="relative z-10 text-center pb-5 mb-5 border-b border-[#c69238]/40">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8c1d28] font-bold block mb-1">
                {t("22 Frasi • Cucina Caratteristica Pugliese", "22 Frasi • Traditional Apulian Cuisine")}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1f1208]">
                {t("Menù Degustazione di Mare", "Seafood Tasting Menu")}
              </h2>
            </div>

            {/* Portate */}
            <div className="relative z-10 space-y-4 text-center">
              {/* Antipasto */}
              <div className="p-4 rounded-2xl bg-white/80 border border-[#dfcfb9] shadow-xs">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8c1d28] font-bold block mb-1">
                  {t("L'Antipasto", "Starter")}
                </span>
                <p className="font-serif font-bold text-lg sm:text-xl text-[#1f1209]">
                  {t("Insalata di Mazzancolle al Profumo di Agrumi", "Citrus-Scented King Prawn Salad")}
                </p>
                <p className="text-xs sm:text-sm text-[#553e2d] mt-1">
                  {t(
                    <>
                      accompagnata da <strong>Polenta fritta</strong> e <strong>Gnocco fritto</strong>
                    </>,
                    <>
                      served with <strong>Fried Polenta</strong> and <strong>Gnocco Fritto</strong>
                    </>
                  )}
                </p>
              </div>

              {/* Primo */}
              <div className="p-4 rounded-2xl bg-white/80 border border-[#dfcfb9] shadow-xs">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8c1d28] font-bold block mb-1">
                  {t("Il Primo Piatto", "First Course")}
                </span>
                <p className="font-serif font-bold text-lg sm:text-xl text-[#1f1209]">
                  {t(
                    <>
                      Risotto <span className="text-[#8c1d28] italic">al Profumo di Mare</span>
                    </>,
                    <>
                      Seafood <span className="text-[#8c1d28] italic">Risotto</span>
                    </>
                  )}
                </p>
                <p className="text-xs sm:text-sm text-[#6d503b] italic mt-1">
                  {t(
                    "Mantecato ad arte con il pescato fresco della tradizione",
                    "Creamy risotto prepared with fresh local catch"
                  )}
                </p>
              </div>

              {/* Secondo & Contorno */}
              <div className="p-4 rounded-2xl bg-white/80 border border-[#dfcfb9] shadow-xs">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8c1d28] font-bold block mb-1">
                  {t("Il Secondo con Contorno", "Main Course & Side")}
                </span>
                <p className="font-serif font-bold text-lg sm:text-xl text-[#1f1209]">
                  {t(
                    <>
                      Filetto di Orata <span className="text-[#8c1d28] italic">in Crosta di Patate</span>
                    </>,
                    <>
                      Potato-Crusted <span className="text-[#8c1d28] italic">Sea Bream Fillet</span>
                    </>
                  )}
                </p>
                <p className="text-xs sm:text-sm text-[#553e2d] mt-1">
                  {t(
                    <>
                      servito con fresca <strong>insalatina di finocchi all&apos;arancia</strong>
                    </>,
                    <>
                      served with fresh <strong>fennel &amp; orange salad</strong>
                    </>
                  )}
                </p>
              </div>

              {/* Dessert */}
              <div className="p-4 rounded-2xl bg-[#fffaf3] border border-[#8c1d28]/35 shadow-xs">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#7c1520] font-bold block mb-1">
                  {t("Il Dolce dello Chef", "Chef's Dessert")}
                </span>
                <p className="font-serif font-bold text-lg sm:text-xl text-[#1f1209]">
                  {t("Tortino di Panna Cotta", "Panna Cotta Tartlet")}
                </p>
                <p className="text-xs sm:text-sm text-[#553e2d] mt-1">
                  {t(
                    <>
                      in vari gusti proposti dallo <strong>Chef</strong>
                    </>,
                    <>
                      in assorted flavors selected by our <strong>Chef</strong>
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Box Prezzo */}
            <div className="relative z-10 mt-6 p-4 rounded-2xl bg-gradient-to-r from-[#24130a] to-[#170b05] text-white border-2 border-[#c69238] flex items-center justify-between shadow-lg">
              <div>
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#e5b364] block">
                  {t("Prezzo Promozionale", "Special Menu Price")}
                </span>
                <p className="text-sm sm:text-base font-bold text-white">
                  {t(
                    <>
                      <span className="text-[#d89d42]">Acqua</span> e <span className="text-[#d89d42]">Coperto</span> inclusi • <span className="text-[#d89d42]">Bevande al costo</span>
                    </>,
                    <>
                      <span className="text-[#d89d42]">Water</span> &amp; <span className="text-[#d89d42]">Cover</span> included • <span className="text-[#d89d42]">Drinks at cost</span>
                    </>
                  )}
                </p>
              </div>
              <div className="text-right">
                <span className="font-serif text-3xl sm:text-4xl font-black text-[#e8b86d]">
                  25,00 €
                </span>
                <span className="text-xs text-[#dfcfb9] block font-mono">
                  {t("a persona", "per person")}
                </span>
              </div>
            </div>

            {/* Prenotazione Obbligatoria */}
            <div className="relative z-10 mt-4 p-3 rounded-xl bg-[#f2e7d5]/90 border border-[#dfcfb9] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
              <span className="text-xs font-serif font-bold text-[#8c1d28] uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#8c1d28] animate-ping" />
                {t("Si richiede la prenotazione", "Reservation required")}
              </span>
              <span className="text-xs text-[#553e2d] font-semibold">
                {t("Posti limitati per garantire il miglior servizio", "Limited seats to guarantee the best service")}
              </span>
            </div>
          </div>

          {/* BOTTONI PRENOTAZIONE & LOCANDINA STAMPABILE */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={whatsappEventUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg hover:scale-105 transition-all"
            >
              <WhatsAppIcon className="w-5 h-5 fill-white" />
              <span>{t("Prenota Subito su WhatsApp", "Book Now on WhatsApp")}</span>
            </a>

            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-[#faf5ec] text-[#26170d] border border-[#dfcfb9] font-semibold text-sm shadow-xs transition-all"
            >
              <Phone className="w-4 h-4 text-[#8c1d28]" />
              <span>{t("Chiama:", "Call:")} {siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href="/locandine/menu-8-dicembre.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#d89d42] hover:bg-[#e6ab4e] text-[#201208] font-bold text-sm shadow-xs transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{t("Apri Locandina Grafica HD", "Open HD Graphic Flyer")}</span>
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
