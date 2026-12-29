"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useLang } from "@/components/lang-provider";
import { ui, socials } from "@/lib/content";
import { cvPdfHref } from "@/lib/site";
import { Phone } from "@/components/phone";
import {
  IconArrowRight,
  IconGithub,
  IconGamepad,
  IconInstagram,
  IconLinkedin,
} from "@/components/icons";

const socialIcon = {
  github: IconGithub,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
  games: IconGamepad,
} as const;

export function Hero() {
  const { t, lang } = useLang();
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-title-line]", {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.07,
        ease: "expo.out",
        delay: 0.15,
      });
      gsap.from("[data-fade]", {
        opacity: 0,
        y: 14,
        duration: 0.7,
        stagger: 0.06,
        ease: "expo.out",
        delay: 0.5,
      });
      gsap.from("[data-phone]", {
        opacity: 0,
        y: 90,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        delay: 0.25,
      });
    }, el);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div ref={root} className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
          <div className="pt-10 pb-10 sm:pt-16 lg:self-center lg:py-20">
            <h1 className="display text-[11.2vw] leading-[0.88] sm:text-[10vw] lg:text-[min(5.3vw,5.3rem)]">
              <span className="block overflow-hidden pb-[0.03em]">
                <span data-title-line className="block will-change-transform">
                  {t({ es: "Construyo", en: "I build" })}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.03em]">
                <span
                  data-title-line
                  className="block will-change-transform"
                  style={{ color: "var(--color-accent)" }}
                >
                  {t({ es: "sistemas", en: "systems" })}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.03em]">
                <span data-title-line className="block will-change-transform">
                  {t({ es: "que aguantan.", en: "that hold up." })}
                </span>
              </span>
            </h1>

            <p
              data-fade
              className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-muted sm:text-[1.15rem]"
            >
              {t(ui.heroSub)}
            </p>

            <div
              data-fade
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <Link href="/servicios" className="btn-comic">
                {t({ es: "Ver servicios", en: "See services" })}
                <IconArrowRight width={14} height={14} />
              </Link>
              <a href="#work" className="btn-comic-ghost">
                {t(ui.ctaWork)}
              </a>
              <a href={cvPdfHref} download className="btn-comic-ghost">
                {t(ui.ctaCv)}
              </a>
            </div>

            <div
              data-fade
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {socials.map((social) => {
                const Icon = socialIcon[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-muted transition-colors hover:text-accent"
                  >
                    <Icon width={12} height={12} />
                    {social.handle ?? social.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Turnero real: lo que ve el cliente y lo que ve el local */}
          <div className="hero-stage">
            <div data-phone className="hero-phone-back">
              <Phone
                src="/turnero/panel.webp"
                alt={t({
                  es: "Panel de una barbería con los turnos del día",
                  en: "Barbershop panel with the day's bookings",
                })}
                width={720}
                height={1284}
                priority
              />
            </div>
            <div data-phone className="hero-phone-front">
              <Phone
                src="/turnero/horario.webp"
                alt={t({
                  es: "Pantalla para elegir el horario del turno",
                  en: "Screen to pick a booking time",
                })}
                width={720}
                height={1476}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
