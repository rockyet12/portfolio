"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/lang-provider";
import { useProfileDialog } from "@/components/profile-dialog";
import { nav, socials, profile } from "@/lib/content";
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

const langs = ["es", "en"] as const;

export function Header() {
  const { lang, setLang, t } = useLang();
  const { open: openProfile } = useProfileDialog();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const measure = () => {
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(top > 16);
      setProgress(max > 0 ? Math.min(1, Math.max(0, top / max)) : 0);

      const marker = top + 140;
      let current = "";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const offset = el.getBoundingClientRect().top + top;
        if (offset <= marker) current = item.id;
      }
      if (max > 0 && top >= max - 4) current = items[items.length - 1].id;
      setActive(current);
    };

    const onScroll = () => {
      if (frame.current !== null) return;
      frame.current = window.requestAnimationFrame(() => {
        frame.current = null;
        measure();
      });
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setMenu(false);
    };
    mq.addEventListener("change", onChange);
    window.addEventListener("keydown", onKey);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <>
      <a
        href="#about"
        className="sr-only rounded-none focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-fg focus:px-4 focus:py-2 focus:font-mono focus:text-[0.72rem] focus:text-ink"
      >
        {t({ es: "Saltar al contenido", en: "Skip to content" })}
      </a>

      <header
        className={`no-print fixed top-0 right-0 left-0 z-50 transition-colors duration-500 ${
          scrolled || menu
            ? "border-b border-line bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[92rem] items-center gap-5 px-5 sm:px-8 lg:h-[4.5rem] lg:gap-8 lg:px-12">
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              openProfile();
            }}
            aria-haspopup="dialog"
            aria-label={`${profile.name} — ${t({ es: "ver perfil", en: "view profile" })}`}
            className="group flex shrink-0 items-center gap-3 text-left"
          >
            <span aria-hidden="true" className="relative flex size-2 items-center justify-center">
              <span className="absolute inline-flex size-2 rounded-full bg-accent/25 transition-transform duration-300 group-hover:scale-150" />
              <span className="relative inline-flex size-1 rounded-full bg-accent" />
            </span>
            <span className="flex items-baseline gap-2">
              <span className="text-[0.94rem] font-medium tracking-[-0.015em] text-fg transition-colors group-hover:text-accent">
                Roque Rivas
              </span>
              <span className="hidden font-mono text-[0.6rem] tracking-[0.14em] text-muted/80 transition-colors group-hover:text-accent/80 sm:inline">
                / dev
              </span>
            </span>
          </button>

          <nav
            className="hidden flex-1 items-center justify-center lg:flex"
            aria-label={t({ es: "Secciones", en: "Sections" })}
          >
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={active === item.id}
                aria-current={active === item.id ? "true" : undefined}
                className="nav-link px-3.5 py-2 font-mono text-[0.73rem] text-muted transition-colors hover:text-fg aria-[current=true]:text-fg lg:px-4"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-4 lg:gap-5">
            <div className="hidden items-center gap-3.5 sm:flex">
              {socials.slice(0, 3).map((social) => {
                const Icon = socialIcon[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="-m-2 grid size-9 place-items-center text-muted transition-colors hover:text-fg"
                  >
                    <Icon width={16} height={16} />
                  </a>
                );
              })}
            </div>

            <span aria-hidden="true" className="hidden h-4 w-px bg-line-2 sm:block" />

            <div
              role="group"
              aria-label={t({ es: "Idioma", en: "Language" })}
              className="flex items-center border border-line p-0.5"
            >
              {langs.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`px-3 py-2 font-mono text-[0.6rem] tracking-[0.1em] transition-colors ${
                    lang === code
                      ? "bg-fg/10 text-fg"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMenu((value) => !value)}
              className="-mr-1.5 grid size-9 place-items-center border border-line text-muted transition-colors hover:border-line-2 hover:text-fg lg:hidden"
              aria-label={
                menu
                  ? t({ es: "Cerrar menú", en: "Close menu" })
                  : t({ es: "Abrir menú", en: "Open menu" })
              }
              aria-expanded={menu}
              aria-controls="mobile-menu"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                {menu ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
          <div
            className="h-full origin-left bg-accent/60"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {menu && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-5 pt-24 pb-10 sm:px-8 lg:hidden"
        >
          <nav className="flex flex-col" aria-label={t({ es: "Secciones", en: "Sections" })}>
            {items.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenu(false)}
                aria-current={active === item.id ? "true" : undefined}
                className="group flex items-baseline justify-between gap-4 border-b border-line py-4"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.6rem] text-muted">
                    0{index + 1}
                  </span>
                  <span className="display text-3xl text-fg transition-colors group-hover:text-accent">
                    {t(item.label)}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px w-5 transition-colors ${
                    active === item.id ? "bg-accent" : "bg-line-2"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map((social) => {
              const Icon = socialIcon[social.key];
              return (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[0.7rem] text-muted"
                >
                  <Icon width={14} height={14} />
                  {social.label}
                </a>
              );
            })}
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="mt-auto pt-8 font-mono text-[0.72rem] text-muted"
          >
            {profile.email}
          </a>
        </div>
      )}
    </>
  );
}
