import type { Metadata } from "next";
import { LegalView } from "@/components/legal-view";

export const metadata: Metadata = {
  title: "Términos y condiciones — Roque J. Rivas",
  description:
    "Condiciones de uso del portafolio y de los servicios de desarrollo de software de Roque J. Rivas: alcance, presupuestos, enlaces y responsabilidad.",
};

export default function TerminosPage() {
  return <LegalView slug="terminos" />;
}
