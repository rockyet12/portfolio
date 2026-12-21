import type { Metadata } from "next";
import { LegalView } from "@/components/legal-view";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidad — Roque J. Rivas",
  description:
    "Qué datos personales se tratan en el portafolio de Roque J. Rivas, para qué se usan, con quién se comparten y cómo ejercer tus derechos.",
  path: "/privacidad/",
});

export default function PrivacidadPage() {
  return <LegalView slug="privacidad" />;
}
