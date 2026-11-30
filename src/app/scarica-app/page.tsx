import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Apple, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Scarica l'App Ufficiale | 22 Frasi Bari",
  description:
    "Scarica l'applicazione ufficiale di 22 Frasi per iOS e Android. Prenota, scopri il menù del giorno e approfitta dei vantaggi esclusivi.",
};

const IOS_URL = "https://apps.apple.com/it/app/22-frasi/id6839159539";
const ANDROID_URL = "https://play.google.com/store/apps/details?id=com.frasi.frasi_app";

export default function ScaricaAppPage() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8">
      {/* Script client di redirect immediato se rilevato mobile */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
              window.location.replace("${IOS_URL}");
            } else if (/Android/i.test(navigator.userAgent)) {
              window.location.replace("${ANDROID_URL}");
            }
          `,
        }}
      />

      <div className="max-w-md mx-auto w-full text-center flex-1 flex flex-col justify-center items-center">
        {/* Logo */}
        <div className="relative w-36 h-36 mx-auto mb-6 bg-stone-900 border border-stone-800 rounded-3xl p-4 shadow-2xl flex items-center justify-center">
          <Image
            src="/images/logo-clean.png"
            alt="22 Frasi Logo"
            width={120}
            height={120}
            className="object-contain"
            priority
          />
        </div>

        <span className="text-xs font-semibold tracking-widest uppercase text-amber-500 mb-2">
          Applicazione Ufficiale
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-50 mb-3">
          22 Frasi
        </h1>
        <p className="text-stone-400 text-sm sm:text-base mb-8 max-w-sm">
          Cucina Caratteristica Pugliese a Bari Centro. Scarica l&apos;app per consultare il menù, prenotare e ricevere promozioni speciali.
        </p>

        {/* Pulsanti Store */}
        <div className="w-full space-y-4">
          <a
            href={IOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-white text-black font-semibold text-base shadow-lg hover:bg-stone-200 transition-all active:scale-[0.98]"
          >
            <Apple className="w-6 h-6 fill-current" />
            <div className="text-left leading-tight">
              <div className="text-[10px] uppercase tracking-wider font-medium text-stone-600">
                Scarica su
              </div>
              <div className="text-base font-bold">App Store</div>
            </div>
          </a>

          <a
            href={ANDROID_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-stone-900 border border-stone-800 text-white font-semibold text-base shadow-lg hover:bg-stone-800 transition-all active:scale-[0.98]"
          >
            <Smartphone className="w-6 h-6 text-emerald-400" />
            <div className="text-left leading-tight">
              <div className="text-[10px] uppercase tracking-wider font-medium text-stone-400">
                Disponibile su
              </div>
              <div className="text-base font-bold">Google Play</div>
            </div>
          </a>
        </div>

        <div className="mt-8 text-xs text-stone-500">
          Scansionando il QR code da smartphone verrai reindirizzato direttamente allo store corretto per il tuo dispositivo.
        </div>
      </div>

      <div className="text-center pt-8 border-t border-stone-900">
        <Link
          href="/"
          className="text-xs text-stone-500 hover:text-amber-500 transition-colors"
        >
          ← Torna al sito web www.22frasi.it
        </Link>
      </div>
    </div>
  );
}
