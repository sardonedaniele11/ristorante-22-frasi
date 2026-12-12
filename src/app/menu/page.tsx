import type { Metadata } from "next";
import MenuPageClient from "@/components/MenuPageClient";

export const metadata: Metadata = {
  title: "Menù Ufficiale in PDF | 22 Frasi - Bari",
  description:
    "Scarica e visualizza i menù originali in PDF del bistrò 22 Frasi a Bari: flyer delle formule pranzo e menù completo serale.",
};

export default function MenuPage() {
  return <MenuPageClient />;
}
