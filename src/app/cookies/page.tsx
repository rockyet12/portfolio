import type { Metadata } from "next";
import { LegalView } from "@/components/legal-view";

export const metadata: Metadata = {
  title: "Política de cookies — Roque J. Rivas",
  description:
    "El portafolio de Roque J. Rivas no usa cookies ni analítica: solo guarda la preferencia de idioma en el navegador. Qué se guarda y cómo borrarlo.",
};

export default function CookiesPage() {
  return <LegalView slug="cookies" />;
}
