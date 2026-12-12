"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BookOpen, Sparkles, Utensils } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/context/LanguageContext";

export default function ManifestoSection() {
  const { t } = useLanguage();
  const whatsappMessage = t(
    siteConfig.contact.whatsappDefaultMessage,
    "Hi! I would like to book a table at 22 Frasi (30% WhatsApp discount)."
  );
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section id="chi-siamo" className="py-8 sm:py-14 bg-gradient-to-b from-[#fbf8f2] via-[#f5ede1] to-[#fbf8f2] text-[#26170d] relative overflow-hidden">
      {/* Background soft ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#d89d42]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f2e7d5] border border-[#d6be9f] text-[#8c1d28] text-xs uppercase tracking-widest font-semibold shadow-xs">
            <BookOpen className="w-3.5 h-3.5 text-[#8c1d28]" />
            <span>{t("Il Manifesto Autentico", "The Authentic Manifesto")}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#26170d] tracking-tight mt-3 mb-2">
            {t(
              <>
                Perché Ci Chiamiamo <span className="text-[#8c1d28] italic">22 Frasi</span>
              </>,
              <>
                Why We Are Called <span className="text-[#8c1d28] italic">22 Frasi</span>
              </>
            )}
          </h1>
          <p className="text-xs sm:text-sm text-[#6d5644] font-serif uppercase tracking-wider">
            {t(siteConfig.subtitle, "Traditional Apulian Cuisine")} • Via Putignani 144, Bari Centro
          </p>
        </div>

        {/* IL MANIFESTO BEIGE - Realizzato in testo tipografico vivo */}
        <div className="relative mx-auto max-w-2xl bg-[#eddcc7] text-[#221308] rounded-2xl sm:rounded-3xl border-2 border-[#d8be9f] shadow-2xl p-6 sm:p-12 transition-all">
          {/* Cornice decorativa interna stile pergamena */}
          <div className="absolute inset-2 sm:inset-3 border border-[#cfb290]/60 rounded-xl sm:rounded-2xl pointer-events-none" />

          {/* Testata Manifesto: Logo e Insegna */}
          <div className="relative z-10 text-center pb-6 sm:pb-8 border-b border-[#cfb290]/70">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto relative mb-2 filter drop-shadow-xs">
              <Image
                src="/images/logo-clean.png"
                alt="22 Frasi - Logo Ufficiale"
                fill
                className="object-contain"
                priority
              />
            </div>

            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-[0.25em] text-[#1f1006] uppercase mt-1">
              FRASI
            </h2>
            <p className="text-[10px] sm:text-xs font-sans tracking-[0.2em] uppercase text-[#6d4d31] font-bold mt-1">
              {t("Specialità Gastronomiche Pugliesi", "Apulian Gastronomic Specialties")}
            </p>
          </div>

          {/* Corpo del Manifesto: Le Frasi Tipografiche */}
          <div className="relative z-10 py-6 sm:py-8 space-y-5 sm:space-y-6 text-center select-text">
            {/* Blocco 1 */}
            <div className="space-y-1 sm:space-y-1.5">
              <p className="text-xs sm:text-sm font-sans tracking-[0.15em] uppercase text-[#4d331e] font-medium">
                {t("LE FRASI SONO FORMATE DA PAROLE...", "SENTENCES ARE MADE OF WORDS...")}
              </p>
              <p className="text-2xl sm:text-3xl font-serif italic text-[#8c1d28] font-bold tracking-tight">
                {t("le parole sono magiche...", "words are magical...")}
              </p>
              <p className="text-xs sm:text-sm font-sans tracking-[0.18em] uppercase text-[#4d331e] font-semibold pt-1">
                {t("HANNO UN POTERE STRABILIANTE", "THEY HAVE AN ASTONISHING POWER")}
              </p>
              <p className="text-xs sm:text-sm font-sans tracking-[0.18em] uppercase text-[#4d331e] font-semibold">
                {t("PER IL CUORE E PER LA MENTE...", "FOR THE HEART AND FOR THE MIND...")}
              </p>
            </div>

            {/* Blocco 2 - Conversare */}
            <div className="py-2 space-y-1 border-y border-[#d8be9f]/60">
              <p className="text-sm sm:text-base font-serif font-extrabold tracking-wider uppercase text-[#1f1006]">
                {t("CONVERSARE, SCAMBIARSI PAROLE", "CONVERSING, EXCHANGING WORDS")}
              </p>
              <p className="text-sm sm:text-base font-serif font-extrabold tracking-wider uppercase text-[#1f1006]">
                {t("SIGNIFICA DEDICARSI TEMPO...", "MEANS DEDICATING TIME TO EACH OTHER...")}
              </p>
              <p className="text-base sm:text-lg font-serif italic text-[#8c1d28] font-medium pt-0.5">
                {t("tra amici... tra innamorati... in famiglia...", "among friends... among lovers... with family...")}
              </p>
            </div>

            {/* Blocco 3 - Sedersi a Tavola */}
            <div className="space-y-1.5 pt-1">
              <p className="text-xs sm:text-sm font-sans tracking-[0.16em] uppercase text-[#3e2716] font-bold">
                {t("SEDERSI AD UN TAVOLO PER MANGIARE", "SITTING AT A TABLE TO EAT")}
              </p>
              <p className="text-base sm:text-lg font-serif italic text-[#6d4d31]">
                {t("è amicizia... è famiglia...", "is friendship... is family...")}
              </p>
              <p className="text-lg sm:text-2xl font-serif font-extrabold tracking-widest uppercase text-[#8c1d28] py-0.5">
                {t("È CONDIVISIONE... È AMORE...", "IT IS SHARING... IT IS LOVE...")}
              </p>
              <p className="text-xs sm:text-sm font-sans tracking-[0.14em] uppercase text-[#4d331e] font-semibold">
                {t("È RINGRAZIAMENTO... È SPIRITUALITÀ...", "IT IS GRATITUDE... IT IS SPIRITUALITY...")}
              </p>
              <p className="text-base sm:text-xl font-serif font-bold text-[#1f1006]">
                {t("È TRADIZIONE... È CALORE... ", "IT IS TRADITION... IT IS WARMTH... ")}
                <span className="italic text-[#8c1d28] font-extrabold">{t("e casa..!", "and home..!")}</span>
              </p>
            </div>

            {/* Separatore decorativo centrale */}
            <div className="flex items-center justify-center gap-3 py-2 text-[#b8956f]">
              <span className="h-px w-16 bg-[#d8be9f]" />
              <Sparkles className="w-4 h-4 text-[#8c1d28]" />
              <span className="h-px w-16 bg-[#d8be9f]" />
            </div>

            {/* Blocco 4 - Nello Spazio di una Conversazione */}
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-sans tracking-[0.15em] uppercase text-[#4d331e] font-medium">
                {t("NELLO SPAZIO DI UNA CONVERSAZIONE", "IN THE SPACE OF A CONVERSATION")}
              </p>
              <p className="text-xs sm:text-sm font-sans tracking-[0.15em] uppercase text-[#4d331e] font-medium">
                {t("INIZIANO A FLUTTUARE PAROLE.. FRASI..", "WORDS.. SENTENCES.. BEGIN TO FLOAT")}
              </p>
              <p className="text-xl sm:text-2xl font-serif italic text-[#8c1d28] font-semibold pt-1">
                {t("e a me piace un sacco", "and I truly love")}
              </p>
              <p className="text-base sm:text-xl font-serif font-extrabold tracking-wider uppercase text-[#1f1006]">
                {t("SEDERMI A TAVOLA", "SITTING AT THE TABLE")}
              </p>
              <p className="text-sm sm:text-lg font-serif font-extrabold tracking-wider uppercase text-[#1f1006]">
                {t("A MANGIARE, BERE, CHIACCHIERARE", "EATING, DRINKING, CHATTING")}
              </p>
              <p className="text-xs sm:text-sm font-sans tracking-[0.16em] uppercase text-[#4d331e] font-semibold">
                {t("CON PERSONE A CUI VOGLIO BENE...", "WITH PEOPLE I LOVE...")}
              </p>
            </div>

            {/* Blocco 5 - Condivisione */}
            <div className="pt-2 space-y-1">
              <p className="text-sm sm:text-base font-serif italic text-[#5a3a22]">
                {t("Vorrei che la pausa nel mio locale fosse", "I would like a break in my bistro to be")}
              </p>
              <p className="text-2xl sm:text-4xl font-serif font-black tracking-widest uppercase text-[#8c1d28] py-1">
                {t("CONDIVISIONE...", "SHARING...")}
              </p>
              <p className="text-[11px] sm:text-xs font-sans tracking-[0.18em] uppercase text-[#4d331e] font-semibold">
                {t("LAVORATIVA, FAMILIARE, AMICHEVOLE, SENTIMENTALE,", "WORK, FAMILY, FRIENDLY, ROMANTIC,")}
              </p>
              <p className="text-xl sm:text-2xl font-serif italic text-[#1f1006] font-bold">
                {t("divertente, piacevole...", "fun, pleasant...")}
              </p>
            </div>

            {/* Finale - E QUINDI... 22 FRASI */}
            <div className="pt-4 border-t border-[#cfb290]/80 space-y-1">
              <p className="text-xs sm:text-sm font-sans tracking-[0.2em] uppercase text-[#6d4d31] font-bold">
                {t("E QUINDI...", "AND SO...")}
              </p>
              <p className="text-3xl sm:text-5xl font-serif font-black tracking-wider text-[#8c1d28] uppercase drop-shadow-xs">
                22 FRASI
              </p>
            </div>
          </div>
        </div>

        {/* Pulsanti Rapidi Azione */}
        <div className="pt-8 sm:pt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white" />
            <span>{t("Prenota un Tavolo a Bari", "Book a Table in Bari")}</span>
          </a>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#faf5ec] text-[#8c1d28] border border-[#dfcfb9] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-xs transition-all"
          >
            <Utensils className="w-4 h-4 text-[#8c1d28]" />
            <span>{t("Scopri il Nostro Menù", "Explore Our Menu")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
