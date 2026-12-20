import type { Metadata } from "next";
import { LegalView } from "@/components/legal-view";

export const metadata: Metadata = {
  title: "Política de privacidad — Roque J. Rivas",
  description:
    "Qué datos personales se tratan en el portafolio de Roque J. Rivas, para qué se usan, con quién se comparten y cómo ejercer tus derechos.",
};

export default function PrivacidadPage() {
  return <LegalView slug="privacidad" />;
}
