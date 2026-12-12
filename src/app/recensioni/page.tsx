import type { Metadata } from "next";
import RecensioniPageClient from "@/components/RecensioniPageClient";

export const metadata: Metadata = {
  title: "Recensioni TripAdvisor & Foto | 22 Frasi - Cucina Caratteristica Pugliese (Bari)",
  description:
    "Scopri cosa dicono di noi i clienti su TripAdvisor (5.0/5) e guarda tutte le foto dei piatti tipici e del nostro locale a Bari in Via Putignani.",
};

export default function RecensioniPage() {
  return <RecensioniPageClient />;
}
