import type { L } from "@/lib/content";
import { offers, type Offer } from "@/lib/offers";

export const nicheSlugs = ["barberias", "consultorios", "hamburgueserias"] as const;

export type NicheSlug = (typeof nicheSlugs)[number];

export type Niche = {
  slug: NicheSlug;
  label: L;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  kicker: L;
  titleA: L;
  titleB: L;
  pain: L;
  offerId: "turnos" | "pedidos";
  whatsappMessage: L;
  defaultBusiness: L;
  proofSlug?: string;
};

export const niches: Record<NicheSlug, Niche> = {
  barberias: {
    slug: "barberias",
    label: { es: "Barberías y peluquerías", en: "Barbershops and salons" },
    metaTitle: "Turnos online para barberías en Buenos Aires | Roque J. Rivas",
    metaDescription:
      "Turnos online para barberías y peluquerías en Buenos Aires: el cliente reserva solo desde el celular, cada profesional ve su día y cada turno nuevo genera un aviso. Instalación en 7 días.",
    keywords: [
      "turnos online para barberías",
      "sistema de turnos para barbería",
      "agenda online peluquería",
      "turnos por WhatsApp barbería",
      "software para barberías Buenos Aires",
    ],
    kicker: {
      es: "Barberías y peluquerías · Buenos Aires",
      en: "Barbershops and salons · Buenos Aires",
    },
    titleA: { es: "Turnos online para", en: "Online booking for" },
    titleB: { es: "barberías.", en: "barbershops." },
    pain: {
      es: "Cuando los turnos se piden por WhatsApp, por mensaje privado o de palabra, la agenda se arma coordinando uno por uno. Cada consulta que entra mientras alguien está trabajando queda esperando respuesta.",
      en: "When bookings arrive through WhatsApp, DMs or word of mouth, the schedule gets built one message at a time. Every enquiry that lands while someone is working sits there waiting for an answer.",
    },
    offerId: "turnos",
    whatsappMessage: {
      es: "Hola Roque, tengo una barbería y quiero ver cómo funcionaría un sistema de turnos online.",
      en: "Hi Roque, I run a barbershop and I'd like to see how an online booking system would work.",
    },
    defaultBusiness: { es: "Barbería", en: "Barbershop" },
  },
  consultorios: {
    slug: "consultorios",
    label: { es: "Consultorios", en: "Clinics" },
    metaTitle: "Software para consultorios: turnos online en Buenos Aires | Roque J. Rivas",
    metaDescription:
      "Software para consultorios en Buenos Aires: turnos online para que el paciente reserve solo desde el celular, agenda por profesional y aviso de cada turno nuevo. Instalación en 7 días.",
    keywords: [
      "software para consultorios",
      "turnos online consultorio",
      "sistema de turnos para consultorios",
      "agenda online consultorio Buenos Aires",
      "turnos por WhatsApp consultorio",
    ],
    kicker: { es: "Consultorios · Buenos Aires", en: "Clinics · Buenos Aires" },
    titleA: { es: "Turnos online para", en: "Online booking for" },
    titleB: { es: "consultorios.", en: "clinics." },
    pain: {
      es: "Si los turnos se piden por teléfono o por WhatsApp, la agenda depende de que alguien conteste y anote. Cuando el profesional está atendiendo, esa coordinación se corta.",
      en: "If appointments come in by phone or WhatsApp, the schedule depends on someone answering and writing it down. While the professional is with a patient, that coordination stops.",
    },
    offerId: "turnos",
    whatsappMessage: {
      es: "Hola Roque, tengo un consultorio y quiero ver cómo funcionaría un sistema de turnos online.",
      en: "Hi Roque, I run a clinic and I'd like to see how an online booking system would work.",
    },
    defaultBusiness: { es: "Consultorio", en: "Clinic" },
  },
  hamburgueserias: {
    slug: "hamburgueserias",
    label: {
      es: "Hamburgueserías y comercios de comida",
      en: "Burger shops and food businesses",
    },
    metaTitle: "Sistema de pedidos para hamburgueserías en Buenos Aires | Roque J. Rivas",
    metaDescription:
      "Sistema de pedidos para hamburgueserías: menú online, carrito, checkout y pantalla de pedidos con estados. Pagos con Mercado Pago o efectivo y cierre de caja automático. Instalación en 10 a 14 días.",
    keywords: [
      "sistema de pedidos para hamburgueserías",
      "menú online hamburguesería",
      "pedidos online restaurante Buenos Aires",
      "pantalla de pedidos para mostrador",
      "software para hamburgueserías",
    ],
    kicker: {
      es: "Hamburgueserías y comercios de comida · Buenos Aires",
      en: "Burger shops and food businesses · Buenos Aires",
    },
    titleA: { es: "Sistema de pedidos para", en: "Ordering system for" },
    titleB: { es: "hamburgueserías.", en: "burger shops." },
    pain: {
      es: "Si los pedidos entran por WhatsApp, por teléfono o en una libreta, cada uno hay que anotarlo, pasarlo a la cocina y volver a sumar todo al cierre. El mostrador y la caja dependen de que nadie se equivoque.",
      en: "If orders come in over WhatsApp, by phone or on a notepad, each one has to be written down, passed to the kitchen and added up again at closing time. The counter and the till depend on nobody making a mistake.",
    },
    offerId: "pedidos",
    whatsappMessage: {
      es: "Hola Roque, tengo una hamburguesería y quiero ver cómo funcionaría un sistema de pedidos online.",
      en: "Hi Roque, I run a burger shop and I'd like to see how an online ordering system would work.",
    },
    defaultBusiness: { es: "Hamburguesería", en: "Burger shop" },
    proofSlug: "gius-crew",
  },
};

export const nicheList: Niche[] = nicheSlugs.map((slug) => niches[slug]);

export function getNicheOffer(niche: Niche): Offer {
  return offers.find((offer) => offer.id === niche.offerId) ?? offers[0];
}
