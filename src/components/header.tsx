"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { nav, ui, socials, profile } from "@/lib/content";
import { IconGithub, IconInstagram, IconLinkedin } from "@/components/icons";

const socialIcon = {
  github: IconGithub,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
} as const;

const items = [
  { id: "about", label: nav.about },
  { id: "work", label: nav.work },
  { id: "stack", label: nav.stack },
  { id: "lab", label: nav.lab },
  { id: "teaching", label: nav.teaching },
  { id: "contact", label: nav.contact },
];

export function Header() {
  const { lang, toggle, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <>
      <header
        className={`no-print fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-ink/90 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 w-full max-w-[92rem] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="#top"
            className="text-[0.86rem] font-medium tracking-tight text-fg"
            aria-label={`${profile.name} — inicio`}
          >
            Roque Rivas
            <span className="text-muted"> / dev</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Secciones">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-mono text-[0.72rem] text-muted transition-colors hover:text-fg"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2.5 sm:flex">
              {socials.slice(0, 3).map((social) => {
                const Icon = socialIcon[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted transition-colors hover:text-fg"
                  >
                    <Icon width={15} height={15} />
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={t(ui.langToggleLabel)}
              className="border border-line px-2 py-1 font-mono text-[0.66rem] tracking-wider text-muted transition-colors hover:border-line-2 hover:text-fg"
            >
              {lang === "es" ? "ES" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              className="grid size-8 place-items-center text-muted md:hidden"
              aria-label={menu ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-40 flex flex-col bg-ink px-5 pt-20 pb-8 md:hidden">
          <nav className="flex flex-col" aria-label="Secciones">
            {items.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenu(false)}
                className="flex items-baseline justify-between border-b border-line py-4"
              >
                <span className="display text-3xl text-fg">{t(item.label)}</span>
                <span className="font-mono text-[0.62rem] text-muted">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${profile.email}`}
            className="mt-auto font-mono text-[0.72rem] text-muted"
          >
            {profile.email}
          </a>
        </div>
      )}
    </>
  );
}
