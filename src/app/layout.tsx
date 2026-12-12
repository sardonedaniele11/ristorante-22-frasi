import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import { LanguageProvider } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#fbf8f2",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "22 Frasi | Specialità Gastronomiche Pugliesi - Bari Centro",
    template: "%s | 22 Frasi - Bari",
  },
  description:
    "22 Frasi - Bistrò di cucina tipica pugliese in Via Putignani 144 a Bari Centro. Primi caldi espressi, formule pranzo da 7€, carni alla brace, dehor interno e specialità baresi. Prenota su WhatsApp.",
  keywords: [
    "22 Frasi",
    "22 Frasi Bari",
    "Ristorante 22 Frasi",
    "Bistrò Bari Centro",
    "Cucina Caratteristica Pugliese",
    "Specialità Gastronomiche Pugliesi",
    "Formule Pranzo Bari",
    "Riso patate e cozze Bari",
    "Orecchiette cime di rapa Bari",
    "Carni alla brace Bari",
    "Via Putignani 144 Bari",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.legal.ragioneSociale,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "22 Frasi | Cucina Caratteristica Pugliese - Bari Centro",
    description:
      "Bistrò tipico barese in Via Putignani, 144. Tradizione pugliese, giardino dehor, formule pranzo e carni alla brace.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "/images/manifesto-grafica-ufficiale.jpg",
        width: 1400,
        height: 2000,
        alt: "22 Frasi - Specialità Gastronomiche Pugliesi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "22 Frasi | Bistrò di Cucina Pugliese a Bari",
    description:
      "Formule pranzo da 7€, primi caldi della tradizione barese e carni alla brace in Via Putignani 144.",
    images: ["/images/manifesto-grafica-ufficiale.jpg"],
  },
  icons: {
    icon: "/images/logo-icon.svg",
    shortcut: "/favicon.ico",
    apple: "/images/logo-icon.svg",
  },
  other: {
    "color-scheme": "light only",
    "supported-color-schemes": "light",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Dati Strutturati Schema.org JSON-LD per Google (Google Search & Maps Rich Snippets)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteConfig.url}/#restaurant`,
    name: "22 Frasi",
    alternateName: ["Ventiduefrasi", "22 FraSì", "Ventiduefrasi S.r.l.s."],
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo-clean.png`,
    image: [
      `${siteConfig.url}/images/manifesto-grafica-ufficiale.jpg`,
      `${siteConfig.url}/images/food/degustazione-barese-casa.jpg`,
      `${siteConfig.url}/images/food/orecchiette-cime-di-rapa.jpg`,
    ],
    description: siteConfig.description,
    servesCuisine: [
      "Pugliese",
      "Italiana",
      "Bistrò",
      "Cucina Barese",
      "Carne alla brace",
    ],
    priceRange: "€",
    telephone: siteConfig.contact.phone,
    menu: `${siteConfig.url}/menu`,
    acceptsReservations: "True",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via Nicolò Putignani, 144/A/B",
      addressLocality: "Bari",
      postalCode: "70121",
      addressRegion: "BA",
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.1235,
      longitude: 16.8687,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "11:30",
        closes: "15:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "19:30",
        closes: "23:30",
      },
    ],
    sameAs: [
      siteConfig.contact.instagram,
      siteConfig.contact.facebook,
      siteConfig.contact.tripadvisor,
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "240",
    },
  };

  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#fbf8f2] text-[#26170d]"
        style={{ colorScheme: "light" }}
      >
        <LanguageProvider>
          {children}
          <CookieBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}
