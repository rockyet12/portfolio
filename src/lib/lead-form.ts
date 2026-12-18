import { profile, type Lang } from "@/lib/content";

export type LeadField = "name" | "business" | "contact" | "message";

export type LeadValues = Record<LeadField, string>;

export const leadFieldOrder: LeadField[] = ["name", "business", "contact", "message"];

export const emptyLeadValues: LeadValues = {
  name: "",
  business: "",
  contact: "",
  message: "",
};

export const leadFormCopy = {
  kicker: { es: "Diagnóstico gratuito", en: "Free diagnostic" },
  title: {
    es: "Contame qué necesita tu negocio.",
    en: "Tell me what your business needs.",
  },
  body: {
    es: "Completá los cuatro campos y el mensaje se arma solo. Se abre WhatsApp con todo escrito, o lo mandás por email si preferís. La primera conversación es de veinte minutos, sin costo ni compromiso.",
    en: "Fill in the four fields and the message builds itself. WhatsApp opens with everything written, or you can send it by email instead. The first conversation takes twenty minutes, at no cost and with no commitment.",
  },
  labels: {
    name: { es: "Nombre", en: "Name" },
    business: { es: "Negocio o rubro", en: "Business or trade" },
    contact: { es: "WhatsApp o email", en: "WhatsApp or email" },
    message: { es: "Contanos qué necesitás", en: "Tell me what you need" },
  },
  placeholders: {
    name: { es: "Tu nombre", en: "Your name" },
    business: {
      es: "Barbería, consultorio o hamburguesería",
      en: "Barbershop, clinic or burger shop",
    },
    contact: { es: "11 5555-5555 o nombre@mail.com", en: "Phone number or name@mail.com" },
    message: {
      es: "Qué hacés hoy a mano y qué te gustaría resolver",
      en: "What you do by hand today and what you'd like to fix",
    },
  },
  errors: {
    name: { es: "Escribí tu nombre.", en: "Enter your name." },
    business: {
      es: "Contanos el nombre del negocio o el rubro.",
      en: "Tell me the business name or trade.",
    },
    contactEmpty: {
      es: "Dejá un WhatsApp o un email para responderte.",
      en: "Leave a WhatsApp number or an email so I can reply.",
    },
    contactInvalid: {
      es: "No parece un WhatsApp ni un email válido. Revisalo.",
      en: "That doesn't look like a valid phone number or email. Please check it.",
    },
    message: {
      es: "Contanos brevemente qué necesitás.",
      en: "Tell me briefly what you need.",
    },
  },
  submitWhatsapp: {
    es: "Abrir WhatsApp con el mensaje",
    en: "Open WhatsApp with the message",
  },
  submitEmail: { es: "Enviar por email", en: "Send by email" },
  whatsappOpened: {
    es: "Se abrió WhatsApp con tu mensaje listo para enviar.",
    en: "WhatsApp opened with your message ready to send.",
  },
  emailOpened: {
    es: "Se abrió tu correo con el mensaje listo para enviar.",
    en: "Your email app opened with the message ready to send.",
  },
  fixErrors: {
    es: "Revisá los campos marcados para continuar.",
    en: "Check the highlighted fields to continue.",
  },
  privacyNote: {
    es: "Esta página no guarda datos: el mensaje se arma en tu dispositivo y lo enviás vos.",
    en: "This page stores nothing: the message is built on your device and you send it yourself.",
  },
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[\d\s+().-]+$/;

export function validateLead(
  values: LeadValues,
  lang: Lang
): Partial<Record<LeadField, string>> {
  const errors: Partial<Record<LeadField, string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = leadFormCopy.errors.name[lang];
  }

  if (!values.business.trim()) {
    errors.business = leadFormCopy.errors.business[lang];
  }

  const contact = values.contact.trim();
  if (!contact) {
    errors.contact = leadFormCopy.errors.contactEmpty[lang];
  } else {
    const digits = contact.replace(/\D/g, "");
    const isEmail = emailPattern.test(contact);
    const isPhone =
      phonePattern.test(contact) && digits.length >= 8 && digits.length <= 15;

    if (!isEmail && !isPhone) {
      errors.contact = leadFormCopy.errors.contactInvalid[lang];
    }
  }

  if (!values.message.trim()) {
    errors.message = leadFormCopy.errors.message[lang];
  }

  return errors;
}

function trimmedLead(values: LeadValues): LeadValues {
  return {
    name: values.name.trim(),
    business: values.business.trim(),
    contact: values.contact.trim(),
    message: values.message.trim(),
  };
}

export function buildLeadMessage(values: LeadValues, lang: Lang): string {
  const lead = trimmedLead(values);
  const lines =
    lang === "en"
      ? [
          "Hi Roque, I'd like a free diagnostic for my business.",
          "",
          `Name: ${lead.name}`,
          `Business or trade: ${lead.business}`,
          `Contact: ${lead.contact}`,
          `What I need: ${lead.message}`,
        ]
      : [
          "Hola Roque, quiero un diagnóstico gratuito para mi negocio.",
          "",
          `Nombre: ${lead.name}`,
          `Negocio o rubro: ${lead.business}`,
          `Contacto: ${lead.contact}`,
          `Qué necesito: ${lead.message}`,
        ];

  return lines.join("\n");
}

const whatsappNumber = profile.phoneHref.replace(/\D/g, "");

export function buildLeadWhatsAppUrl(values: LeadValues, lang: Lang): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    buildLeadMessage(values, lang)
  )}`;
}

export function buildLeadMailtoUrl(values: LeadValues, lang: Lang): string {
  const lead = trimmedLead(values);
  const subject =
    lang === "en"
      ? `Free diagnostic — ${lead.business}`
      : `Diagnóstico gratuito — ${lead.business}`;

  return `mailto:${profile.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(buildLeadMessage(values, lang))}`;
}
