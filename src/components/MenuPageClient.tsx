"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileBottomBar from "@/components/MobileBottomBar";
import { siteConfig } from "@/config/site";
import { FileText, Download, Clock, ArrowRight, ShieldAlert, Info } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function MenuPageClient() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    t(
      "Ciao! Vorrei prenotare un tavolo da 22 Frasi a Bari.",
      "Hi! I would like to book a table at 22 Frasi in Bari (30% WhatsApp discount)."
    )
  )}`;

  return (
    <div className="min-h-screen bg-[#fbf8f2] text-[#26170d] flex flex-col font-sans selection:bg-[#d89d42] selection:text-white">
      <Navbar />

      <main className="flex-1 pb-16 lg:pb-0">
        {/* Intestazione Pagina Menù */}
        <section className="py-10 sm:py-16 bg-gradient-to-b from-[#fbf8f2] via-[#f7f1e5] to-[#f4ecdf] border-b border-[#dfcfb9] text-center px-4">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f2e7d5] border border-[#d6be9f] text-[#8c1d28] text-[10px] sm:text-xs uppercase tracking-widest font-bold mb-3 shadow-xs">
              <FileText className="w-3.5 h-3.5 text-[#8c1d28]" />
              <span>{t("Documenti Ufficiali 22 Frasi", "Official 22 Frasi Documents")}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#26170d] tracking-tight mb-3">
              {t(
                <>
                  I Nostri <span className="text-[#8c1d28] italic">Menù in PDF</span>
                </>,
                <>
                  Our <span className="text-[#8c1d28] italic">PDF Menus</span>
                </>
              )}
            </h1>

            <p className="text-xs sm:text-sm text-[#6d5644] max-w-xl mx-auto font-light leading-relaxed mb-4">
              {t(
                "Visualizza o scarica comodamente i due documenti completi del bistrò: il flyer della pausa pranzo e la tovaglietta con tutte le specialità della cena.",
                "Conveniently view or download both complete bistro documents: our lunch break flyer and our full evening dining menu."
              )}
            </p>

            <Link
              href="/#formule-pranzo"
              className="inline-flex items-center gap-1.5 text-xs text-[#8c1d28] hover:text-[#5a1017] font-semibold underline underline-offset-4"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{t("Vedi le Formule Pranzo veloci nella Home", "See quick Lunch Deals on the Home page")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* 2 Big PDF Cards */}
        <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-10">
              {/* Card 1: Flyer Pranzo & Specialità */}
              <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#dfcfb9] hover:border-[#8c1d28] transition-all shadow-sm flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#8c1d28]/10 border border-[#8c1d28]/25 flex items-center justify-center text-[#8c1d28] mb-4 group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6 text-[#8c1d28]" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#8c1d28] font-bold block mb-1">
                    {t("Pranzo • Flyer", "Lunch • Flyer")}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-serif font-bold text-[#26170d] mb-2">
                    {t("Flyer Ufficiale 22 Frasi", "Official 22 Frasi Flyer")}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6d5644] font-light leading-relaxed mb-6">
                    {t(
                      "Tutte le formule pranzo da 7€ a 13€, piatti caldi espressi, opzioni asporto e le offerte dedicate alla pausa lavoro.",
                      "All lunch deals from €7 to €16, freshly cooked hot dishes, takeaway options, and lunch-break specials."
                    )}
                  </p>
                </div>

                <a
                  href="/docs/22-FRASI-Flyer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#8c1d28] hover:bg-[#a12330] text-white font-bold text-xs sm:text-sm shadow-sm transition-all text-center"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{t("Apri / Scarica Flyer PDF", "Open / Download Flyer PDF")}</span>
                </a>
              </div>

              {/* Card 2: Menù Tovaglietta Sera */}
              <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#dfcfb9] hover:border-[#d89d42] transition-all shadow-sm flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#d89d42]/15 border border-[#d89d42]/30 flex items-center justify-center text-[#a0742d] mb-4 group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6 text-[#a0742d]" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#a0742d] font-bold block mb-1">
                    {t("Cena • Tovaglietta", "Dinner • Full Menu")}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-serif font-bold text-[#26170d] mb-2">
                    {t("Menù Completo Sera", "Full Evening Menu")}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6d5644] font-light leading-relaxed mb-6">
                    {t(
                      "Antipasti pugliesi, gran taglieri Bedogni, burrate fresche, primi alla barese, bombette e carni alla brace, cantina e dolci.",
                      "Apulian starters, Bedogni charcuterie boards, fresh burrata, traditional Bari pasta, grilled bombette & meats, wines and desserts."
                    )}
                  </p>
                </div>

                <a
                  href="/docs/22-Frasi-Menu-Sera.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#d89d42] hover:bg-[#e6ab4e] text-[#26170d] font-bold text-xs sm:text-sm shadow-sm transition-all text-center"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{t("Apri / Scarica Menù Sera PDF", "Open / Download Evening Menu PDF")}</span>
                </a>
              </div>
            </div>

            {/* Box Legale Allergeni & Sicurezza Alimentare (Reg. UE 1169/2011) */}
            <div className="mb-10 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#faf6ee] border border-[#dfcfb9] text-xs text-[#4a3424] space-y-3">
              <div className="flex items-center gap-2 text-[#8c1d28] font-serif font-bold text-sm sm:text-base">
                <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>
                  {t(
                    "Informativa su Allergeni e Sicurezza Alimentare (Reg. UE 1169/2011)",
                    "Allergen & Food Safety Notice (EU Reg. 1169/2011)"
                  )}
                </span>
              </div>

              <p className="leading-relaxed">
                {t(
                  <>
                    Gentile cliente, la tua salute e sicurezza sono per noi al primo posto. Se hai <strong>allergie, intolleranze alimentari o celiachia</strong>, ti preghiamo di comunicarlo tempestivamente al nostro personale di sala prima di ordinare o al momento della prenotazione.
                  </>,
                  <>
                    Dear guest, your health and safety are our top priority. If you have any <strong>food allergies, intolerances, or celiac disease</strong>, please inform our staff before ordering or when making your reservation.
                  </>
                )}
              </p>

              <div className="p-3 rounded-xl bg-white/80 border border-[#ebdcc8] space-y-1.5 text-[11px] sm:text-xs">
                <p className="font-semibold text-[#26170d] flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#8c1d28] shrink-0" />
                  <span>
                    {t(
                      "I 14 Allergeni di Legge (All. II Reg. UE 1169/2011):",
                      "The 14 Statutory Allergens (Annex II EU Reg. 1169/2011):"
                    )}
                  </span>
                </p>
                <p className="text-[#6d5644] leading-relaxed">
                  {t(
                    "1. Cereali contenenti glutine • 2. Crostacei • 3. Uova • 4. Pesce • 5. Arachidi • 6. Soia • 7. Latte e derivati • 8. Frutta a guscio • 9. Sedano • 10. Senape • 11. Semi di sesamo • 12. Anidride solforosa e solfiti (>10 mg/kg) • 13. Lupini • 14. Molluschi.",
                    "1. Cereals containing gluten • 2. Crustaceans • 3. Eggs • 4. Fish • 5. Peanuts • 6. Soybeans • 7. Milk & dairy • 8. Tree nuts • 9. Celery • 10. Mustard • 11. Sesame seeds • 12. Sulphur dioxide & sulphites (>10 mg/kg) • 13. Lupin • 14. Molluscs."
                  )}
                </p>
                <p className="text-[#6d5644] pt-1">
                  {t(
                    <>
                      Il nostro personale è a tua completa disposizione per consultare il <em>Registro Cartaceo degli Allergeni</em> con la composizione dettagliata di ogni pietanza.
                    </>,
                    <>
                      Our staff is at your complete disposal to consult the <em>Allergen Register</em> with the detailed composition of every dish.
                    </>
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#6d5644] pt-1">
                <p>
                  {t(
                    <>
                      * <strong>Prodotti ittici crudi:</strong> Il pesce destinato a essere consumato crudo o praticamente crudo è stato sottoposto a trattamento di bonifica preventiva mediante abbattimento a -20°C per almeno 24 ore, in conformità al Regolamento CE 853/2004.
                    </>,
                    <>
                      * <strong>Raw seafood:</strong> Fish served raw or almost raw has undergone preventive blast-chilling treatment at -20°C for at least 24 hours, in compliance with EC Regulation 853/2004.
                    </>
                  )}
                </p>
                <p>
                  {t(
                    <>
                      * <strong>Prodotti surgelati all&apos;origine:</strong> Alcune materie prime o specialità possono essere surgelate o congelate all&apos;origine dal produttore o abbattute in loco per garantire la massima freschezza e sicurezza igienica.
                    </>,
                    <>
                      * <strong>Frozen ingredients:</strong> Some ingredients or specialties may be frozen at origin by the producer or blast-chilled on site to ensure maximum freshness and food safety.
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Prenotazione Tavolo con Sconto 30% */}
            <div className="text-center p-6 sm:p-8 rounded-2xl bg-white border-2 border-emerald-500/40 shadow-sm max-w-xl mx-auto">
              <span className="inline-block px-3 py-1 rounded-full bg-[#8c1d28] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2">
                {t("🔥 Promo Esclusiva WhatsApp", "🔥 Exclusive WhatsApp Promo")}
              </span>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#26170d] mb-1.5">
                {t("Prenota via WhatsApp con il 30% di Sconto!", "Book via WhatsApp and get 30% OFF!")}
              </h3>
              <p className="text-xs text-[#6d5644] mb-4">
                {t(
                  "Prenotazione rapida senza intermediari e sconto immediato al tavolo.",
                  "Fast direct booking with no middlemen and instant discount at your table."
                )}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all hover:scale-105"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>{t("Prenota su WhatsApp (-30%)", "Book on WhatsApp (-30%)")}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
