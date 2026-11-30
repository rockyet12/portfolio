"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useLang } from "@/components/lang-provider";
import { profile, ui, socials } from "@/lib/content";
import {
  IconArrowRight,
  IconGithub,
  IconInstagram,
  IconLinkedin,
} from "@/components/icons";

const socialIcon = {
  github: IconGithub,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
} as const;

export function Hero() {
  const { t, lang } = useLang();
  const root = useRef<HTMLDivElement | null>(null);
  const glow = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.from("[data-hero-meta]", { opacity: 0, y: 12, duration: 0.9 })
        .from(
          "[data-hero-line] > span",
          { yPercent: 115, duration: 1.25, stagger: 0.085 },
          "-=0.55"
        )
        .from(
          "[data-hero-fade]",
          { opacity: 0, y: 18, duration: 1, stagger: 0.1 },
          "-=0.75"
        )
        .from(
          "[data-hero-rule]",
          { scaleX: 0, transformOrigin: "left center", duration: 1.4 },
          "-=0.9"
        );
    }, el);

    return () => ctx.revert();
  }, [lang]);

  useEffect(() => {
    const el = glow.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(el, {
        x: x * 34,
        y: y * 22,
        duration: 1.4,
        ease: "power3.out",
        overwrite: true,
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          ref={glow}
          className="absolute top-[-24%] right-[-10%] h-[34rem] w-[34rem] rounded-full opacity-[0.055] blur-[190px]"
          style={{ background: "var(--color-accent)" }}
        />
      </div>

      <div ref={root} className="mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-b border-line py-4">
          <span data-hero-meta className="mono-xs">
            {t(profile.location)}
          </span>
          <span data-hero-meta className="mono-xs hidden sm:inline">
            {t(ui.heroKicker)}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-4 pt-10 pb-6 sm:pt-16">
          <div className="col-span-12 lg:col-span-9">
            <h1 className="display text-[15vw] leading-[0.86] sm:text-[11vw] lg:text-[8.6vw]">
              <span data-hero-line className="block overflow-hidden pb-[0.04em]">
                <span className="block will-change-transform">
                  {t({ es: "Diseño sistemas", en: "I design systems" })}
                </span>
              </span>
              <span data-hero-line className="block overflow-hidden pb-[0.04em]">
                <span
                  className="block italic will-change-transform"
                  style={{
                    color: "var(--color-neon)",
                    textShadow: "0 0 42px color-mix(in oklab, var(--color-neon) 32%, transparent)",
                  }}
                >
                  {t({ es: "que aguantan", en: "that hold up" })}
                </span>
              </span>
              <span data-hero-line className="block overflow-hidden pb-[0.04em]">
                <span className="block will-change-transform">
                  {t({ es: "el uso real.", en: "under real use." })}
                </span>
              </span>
            </h1>
          </div>

          <div className="col-span-12 flex flex-col justify-end gap-5 lg:col-span-3 lg:pb-4">
            <div data-hero-rule className="hidden h-px w-full bg-line-2 lg:block" />
            <p data-hero-fade className="max-w-sm text-[0.95rem] leading-relaxed text-muted">
              {t(ui.heroSub)}
            </p>
            <div data-hero-fade className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#services" className="group -my-2 inline-flex items-center gap-2 py-2 text-[0.92rem] text-fg">
                <span className="link-underline">{t(ui.ctaServices)}</span>
                <IconArrowRight
                  width={15}
                  height={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a href="#work" className="link-underline -my-2 py-2 text-[0.92rem] text-muted transition-colors hover:text-fg">
                {t(ui.ctaWork)}
              </a>
              <Link
                href="/cv"
                className="link-underline -my-2 py-2 text-[0.92rem] text-muted transition-colors hover:text-fg"
              >
                {t(ui.ctaCv)}
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line py-4">
          {socials.map((social) => {
            const Icon = socialIcon[social.key];
            return (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="-my-2 inline-flex items-center gap-1.5 py-2 font-mono text-[0.7rem] text-muted transition-colors hover:text-fg"
              >
                <Icon width={13} height={13} />
                {social.handle ?? social.label}
              </a>
            );
          })}
          <span className="ml-auto hidden font-mono text-[0.68rem] text-muted sm:inline">
            {t({ es: "Bajá para ver", en: "Scroll to explore" })}
          </span>
        </div>
      </div>
    </section>
  );
}
