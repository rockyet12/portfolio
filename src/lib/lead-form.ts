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

export const leadFieldLimits: Record<LeadField, number> = {
  name: 80,
  business: 120,
  contact: 120,
  message: 1000,
};

export const leadFormCopy = {
  kicker: { es: "Diagnóstico gratuito", en: "Free diagnostic" },
  title: {
    es: "Contame qué necesita tu negocio.",
    en: "Tell me what your business needs.",
  },
  body: {
    es: "Completá los campos y el mensaje se arma solo. Se abre WhatsApp con todo escrito, o lo mandás por email si preferís. La primera conversación es de veinte minutos, sin costo ni compromiso.",
    en: "Fill in the fields and the message builds itself. WhatsApp opens with everything written, or you can send it by email instead. The first conversation takes twenty minutes, at no cost and with no commitment.",
  },
  businessHelp: {
    es: "Opcional. Si es una consulta personal, podés dejarlo vacío.",
    en: "Optional. If this is a personal enquiry, you can leave it blank.",
  },
  labels: {
    name: { es: "Nombre", en: "Name" },
    business: { es: "Negocio o rubro (opcional)", en: "Business or trade (optional)" },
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
    nameLong: {
      es: "El nombre es demasiado largo (máximo 80 caracteres).",
      en: "That name is too long (80 characters max).",
    },
    businessLong: {
      es: "El negocio o rubro es demasiado largo (máximo 120 caracteres).",
      en: "That business or trade is too long (120 characters max).",
    },
    contactLong: {
      es: "El contacto es demasiado largo (máximo 120 caracteres).",
      en: "That contact is too long (120 characters max).",
    },
    messageLong: {
      es: "El mensaje es demasiado largo (máximo 1000 caracteres).",
      en: "That message is too long (1000 characters max).",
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

  const name = values.name.trim();
  if (name.length < 2) {
    errors.name = leadFormCopy.errors.name[lang];
  } else if (name.length > leadFieldLimits.name) {
    errors.name = leadFormCopy.errors.nameLong[lang];
  }

  const business = values.business.trim();
  if (business.length > leadFieldLimits.business) {
    errors.business = leadFormCopy.errors.businessLong[lang];
  }

  const contact = values.contact.trim();
  if (!contact) {
    errors.contact = leadFormCopy.errors.contactEmpty[lang];
  } else if (contact.length > leadFieldLimits.contact) {
    errors.contact = leadFormCopy.errors.contactLong[lang];
  } else {
    const digits = contact.replace(/\D/g, "");
    const isEmail = emailPattern.test(contact);
    const isPhone =
      phonePattern.test(contact) && digits.length >= 8 && digits.length <= 15;

    if (!isEmail && !isPhone) {
      errors.contact = leadFormCopy.errors.contactInvalid[lang];
    }
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = leadFormCopy.errors.message[lang];
  } else if (message.length > leadFieldLimits.message) {
    errors.message = leadFormCopy.errors.messageLong[lang];
  }

  return errors;
}

// Evita saltos de línea o tabs en los campos de una sola línea, que podrían
// inyectar líneas falsas en el mensaje o en el asunto del mailto.
function singleLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
}

function trimmedLead(values: LeadValues): LeadValues {
  return {
    name: singleLine(values.name),
    business: singleLine(values.business),
    contact: singleLine(values.contact),
    message: values.message.replace(/\r\n/g, "\n").trim(),
  };
}

export function buildLeadMessage(values: LeadValues, lang: Lang): string {
  const lead = trimmedLead(values);
  const business = lead.business || (lang === "en" ? "Not specified" : "No especificado");
  const lines =
    lang === "en"
      ? [
          "Hi Roque, I'd like a free diagnostic for my business.",
          "",
          `Name: ${lead.name}`,
          `Business or trade: ${business}`,
          `Contact: ${lead.contact}`,
          `What I need: ${lead.message}`,
        ]
      : [
          "Hola Roque, quiero un diagnóstico gratuito para mi negocio.",
          "",
          `Nombre: ${lead.name}`,
          `Negocio o rubro: ${business}`,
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
  const subjectBusiness = lead.business || lead.name;
  const subject =
    lang === "en"
      ? `Free diagnostic — ${subjectBusiness}`
      : `Diagnóstico gratuito — ${subjectBusiness}`;

  return `mailto:${profile.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(buildLeadMessage(values, lang))}`;
}
