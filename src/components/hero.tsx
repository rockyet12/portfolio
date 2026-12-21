"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useLang } from "@/components/lang-provider";
import { profile, ui, socials, projects, otherProjects, type L } from "@/lib/content";
import { cvPdfHref } from "@/lib/site";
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

const boot: L[] = [
  { es: "roque@dev ~ % ./init_portfolio.sh", en: "roque@dev ~ % ./init_portfolio.sh" },
  { es: "cargando perfil ....... ok", en: "loading profile ....... ok" },
  { es: "cargando proyectos .... ok", en: "loading projects .... ok" },
  { es: "cargando tests ........ 840 verdes", en: "loading tests ........ 840 green" },
  { es: "listo.", en: "ready." },
];

export function Hero() {
  const { t, lang } = useLang();
  const root = useRef<HTMLDivElement | null>(null);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setLines(boot.length), 0);
      return () => window.clearTimeout(id);
    }
    const timers: number[] = [];
    boot.forEach((_, i) => {
      timers.push(window.setTimeout(() => setLines(i + 1), 120 + i * 170));
    });
    return () => timers.forEach(clearTimeout);
  }, [lang]);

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
    }, el);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section id="top" className="relative border-b border-line">
      <div className="mx-auto w-full max-w-[100rem] px-4 sm:px-6">
        {/* Barra superior tipo ventana de terminal */}
        <div className="flex items-center justify-between gap-3 border-b border-line py-2.5">
          <span className="mono-xs">
            <span className="text-accent">●</span> {t(profile.location)}
          </span>
          <span className="mono-xs hidden sm:inline">
            {t(ui.heroKicker)}
          </span>
          <span className="mono-xs tabular-nums">[ 01 / 08 ]</span>
        </div>

        <div ref={root} className="grid grid-cols-1 gap-0 sm:grid-cols-[minmax(0,1fr)_min(340px,38%)] sm:gap-6">
          {/* Columna izquierda: titular */}
          <div className="border-line py-8 sm:border-r sm:pr-6 sm:py-10 lg:py-14 lg:pr-10">
            <h1 className="display text-[13vw] leading-[0.86] sm:text-[7vw] md:text-[7.4vw] lg:text-[min(7.4vw,6.5rem)]">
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

          {/* Columna derecha: consola de arranque */}
          <div className="py-8 sm:py-10 lg:py-14 lg:pl-10">
            <div className="box p-4">
              <div className="mb-3 flex items-center gap-1.5 border-b border-line pb-2.5" aria-hidden="true">
                <span className="size-2 border border-line-2" />
                <span className="size-2 border border-line-2" />
                <span className="size-2 border border-accent bg-accent" />
                <span className="ml-auto font-mono text-[0.6rem] text-muted">
                  zsh — 80x24
                </span>
              </div>

              <div className="space-y-1 font-mono text-[0.72rem] leading-relaxed">
                {boot.slice(0, lines).map((line, i) => (
                  <p
                    key={i}
                    className={
                      i === boot.length - 1
                        ? "text-accent"
                        : i === 0
                          ? "text-fg"
                          : "text-muted"
                    }
                  >
                    {t(line)}
                  </p>
                ))}
                {lines >= boot.length && (
                  <p className="flex items-center gap-1.5 text-fg">
                    <span className="text-accent">$</span>
                    <span className="caret" aria-hidden="true" />
                  </p>
                )}
              </div>
            </div>

            <p
              data-fade
              className="mt-5 border-l-2 border-accent pl-3 font-mono text-[0.78rem] leading-relaxed text-muted"
            >
              {t(ui.heroSub)}
            </p>

            <div
              data-fade
              className="mt-5 grid grid-cols-3 border border-line"
            >
              {[
                { v: "840", l: { es: "tests", en: "tests" } },
                {
                  v: String(projects.length + otherProjects.length),
                  l: { es: "proyectos", en: "projects" },
                },
                { v: "6+", l: { es: "años", en: "years" } },
              ].map((stat, i) => (
                <div
                  key={stat.v}
                  className={`px-3 py-2.5 ${i < 2 ? "border-r border-line" : ""}`}
                >
                  <div className="font-mono text-[1.1rem] leading-none font-bold text-accent tabular-nums">
                    {stat.v}
                  </div>
                  <div className="mt-1 font-mono text-[0.56rem] tracking-[0.1em] text-muted uppercase">
                    {t(stat.l)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
