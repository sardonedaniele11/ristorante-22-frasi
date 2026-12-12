import type { Metadata } from "next";
import ImmacolataPageClient from "@/components/ImmacolataPageClient";

export const metadata: Metadata = {
  title: "Menù Pranzo 8 Dicembre | Festa dell'Immacolata - 22 Frasi Bari",
  description:
    "Speciale Pranzo dell'8 Dicembre a Bari da 22 Frasi: menù completo di mare a 25€ a persona (acqua e coperto inclusi, bevande al costo). Si richiede la prenotazione.",
};

export default function ImmacolataPage() {
  return <ImmacolataPageClient />;
}
