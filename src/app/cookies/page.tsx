import type { Metadata } from "next";
import { LegalView } from "@/components/legal-view";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Política de cookies — Roque J. Rivas",
  description:
    "El portafolio de Roque J. Rivas no usa cookies ni analítica: solo guarda la preferencia de idioma en el navegador. Qué se guarda y cómo borrarlo.",
  path: "/cookies/",
});

export default function CookiesPage() {
  return <LegalView slug="cookies" />;
}
