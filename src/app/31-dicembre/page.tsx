import type { Metadata } from "next";
import CapodannoPanzerottiClient from "@/components/CapodannoPanzerottiClient";

export const metadata: Metadata = {
  title: "Panzerotti 31 Dicembre Vigilia di Capodanno | 22 Frasi Bari",
  description:
    "Prenota i panzerotti artigianali baresi per la cena del 31 Dicembre (Vigilia di Capodanno) da 22 Frasi a Bari. Prenotazione obbligatoria tramite sito o WhatsApp.",
};

export default function CapodannoPanzerottiPage() {
  return <CapodannoPanzerottiClient />;
}
