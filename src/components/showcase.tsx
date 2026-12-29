"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { GsapReveal } from "@/components/gsap-reveal";
import { Phone } from "@/components/phone";
import { IconArrowRight } from "@/components/icons";
import type { L } from "@/lib/content";

const steps: { src: string; height: number; title: L; body: L; alt: L }[] = [
  {
    src: "/turnero/servicio.webp",
    height: 1476,
    title: { es: "El cliente elige", en: "The client picks" },
    body: {
      es: "Entra a un link y ve los servicios, con precio y duración. Sin app ni cuenta.",
      en: "They open a link and see the services, with price and duration. No app, no account.",
    },
    alt: {
      es: "Pantalla de reserva con los servicios de la barbería y sus precios",
      en: "Booking screen with the barbershop's services and prices",
    },
  },
  {
    src: "/turnero/codigo.webp",
    height: 1284,
    title: { es: "Le queda un código", en: "They get a code" },
    body: {
      es: "El pedido entra como pendiente. Con el código puede consultar o cambiar el turno.",
      en: "The request comes in as pending. The code lets them check or change the booking.",
    },
    alt: {
      es: "Solicitud de turno recibida, con su código",
      en: "Booking request received, with its code",
    },
  },
  {
    src: "/turnero/panel.webp",
    height: 1284,
    title: { es: "El local confirma", en: "The shop confirms" },
    body: {
      es: "El dueño ve el día completo en el celular: turnos, pendientes e ingreso estimado.",
      en: "The owner sees the whole day on their phone: bookings, pending ones and estimated income.",
    },
    alt: {
      es: "Panel del local con los turnos del día y el ingreso estimado",
      en: "Shop panel with the day's bookings and estimated income",
    },
  },
];

export function Showcase() {
  const { t } = useLang();

  return (
    <section id="turnero" className="border-b border-line bg-ink-2">
      <div className="mx-auto w-full max-w-[92rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-2xl">
            <h2 className="display text-[2.1rem] leading-[0.95] sm:text-[3.4rem]">
              {t({ es: "Turnos sin mensajes de ida y vuelta", en: "Bookings without the back and forth" })}
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted">
              {t({
                es: "Un turnero para barberías y peluquerías. Lo diseñé y lo programé de punta a punta. Estas son pantallas reales, con datos de ejemplo.",
                en: "A booking system for barbershops and salons. I designed and built it end to end. These are real screens, with sample data.",
              })}
            </p>
          </div>
          <Link href="/servicios/barberias" className="btn-comic">
            {t({ es: "Lo quiero para mi local", en: "I want it for my shop" })}
            <IconArrowRight width={14} height={14} />
          </Link>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-14 sm:mt-16 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.src}>
              <GsapReveal delay={index * 0.08}>
                <div className="h-[25rem] overflow-hidden border-b border-line-2 lg:h-[30rem]">
                  <Phone
                    src={step.src}
                    alt={t(step.alt)}
                    width={720}
                    height={step.height}
                    className="mx-auto w-[16rem] lg:w-[19rem]"
                  />
                </div>
                <h3 className="mt-6 text-[1.25rem] font-semibold text-fg">{t(step.title)}</h3>
                <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-muted">
                  {t(step.body)}
                </p>
              </GsapReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
