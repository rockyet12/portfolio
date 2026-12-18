import type { Metadata } from "next";
import { ServicesView } from "@/components/services-view";

export const metadata: Metadata = {
  title: "Servicios — Sistemas para negocios chicos | Roque J. Rivas",
  description:
    "Turnos online, pedidos y caja, sitios web y mantenimiento de sistemas existentes. Diseño, instalación y soporte para barberías, consultorios, hamburgueserías y comercios.",
  keywords: [
    "turnos online barbería",
    "sistema de pedidos para restaurantes",
    "página web para negocios",
    "desarrollador freelance Buenos Aires",
    "sistema de gestión para comercios",
  ],
  openGraph: {
    type: "website",
    title: "Servicios — Sistemas para negocios chicos",
    description:
      "Turnos online, pedidos y caja, sitios web y mantenimiento. El alcance y el presupuesto se acuerdan antes de empezar.",
    locale: "es_AR",
  },
};

export default function ServiciosPage() {
  return <ServicesView />;
}
