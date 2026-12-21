import type { Metadata } from "next";
import { ServicesView } from "@/components/services-view";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Servicios — Sistemas para negocios chicos | Roque J. Rivas",
  description:
    "Turnos online, pedidos y caja, sitios web y mantenimiento de sistemas existentes. Diseño, instalación y soporte para barberías, consultorios, hamburgueserías y comercios.",
  path: "/servicios/",
  keywords: [
    "turnos online barbería",
    "sistema de pedidos para restaurantes",
    "página web para negocios",
    "desarrollador freelance Buenos Aires",
    "sistema de gestión para comercios",
  ],
});

export default function ServiciosPage() {
  return <ServicesView />;
}
