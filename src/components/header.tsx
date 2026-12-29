"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { LangToggle } from "@/components/lang-toggle";
import { nav, socials, profile } from "@/lib/content";
import { IconGithub, IconGamepad, IconInstagram, IconLinkedin } from "@/components/icons";

const socialIcon = {
  github: IconGithub,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
  games: IconGamepad,
} as const;

const items = [
  { id: "about", label: nav.about },
  { id: "services", label: nav.services },
  { id: "problems", label: nav.problems },
  { id: "work", label: nav.work },
  { id: "stack", label: nav.stack },
  { id: "lab", label: nav.lab },
  { id: "teaching", label: nav.teaching },
  { id: "contact", label: nav.contact },
];

const labels = {
  sections: { es: "Secciones", en: "Sections" },
  menu: { es: "Menú de navegación", en: "Navigation menu" },
  openMenu: { es: "Abrir menú", en: "Open menu" },
  closeMenu: { es: "Cerrar menú", en: "Close menu" },
  home: { es: "inicio", en: "home" },
  servicesDetail: { es: "Servicios en detalle", en: "Services in detail" },
} as const;

// Reloj aislado para que el header no se vuelva a renderizar cada segundo.
function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("es-AR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="hidden font-mono text-[0.66rem] text-muted tabular-nums sm:inline">
      {time}
    </span>
  );
}

export function Header() {
  const { t } = useLang();
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const hadMenuOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú móvil: bloquea scroll, atrapa el foco, cierra con Escape y
  // devuelve el foco al botón que lo abrió.
  useEffect(() => {
    if (!menu) return;
    hadMenuOpen.current = true;

    const panel = menuRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );

    const focusTimer = window.setTimeout(() => getFocusables()[0]?.focus(), 0);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenu(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = getFocusables();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      const inside = Boolean(panel && active && panel.contains(active));

      if (event.shiftKey && (active === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [menu]);

  useEffect(() => {
    if (menu || !hadMenuOpen.current) return;
    hadMenuOpen.current = false;
    toggleRef.current?.focus();
  }, [menu]);

  return (
    <>
      <div
        className="scroll-bar"
        style={{ width: "100%", transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className="no-print sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-sm">
        <div className="mx-auto flex h-12 w-full max-w-[100rem] items-center gap-4 px-4 sm:px-6">
          <Link
            href="#top"
            className="shrink-0 font-mono text-[0.78rem] font-bold tracking-tight text-fg"
            aria-label={`${profile.name} — ${t(labels.home)}`}
          >
            <span className="text-accent">~/</span>roque
          </Link>

          <nav className="hidden lg:flex lg:items-center" aria-label={t(labels.sections)}>
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border-l border-line px-3 font-mono text-[0.7rem] text-muted transition-colors hover:bg-ink-2 hover:text-accent"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Clock />
            <span className="hidden text-line-2 sm:inline">|</span>
            <div className="hidden items-center gap-2 sm:flex">
              {socials.map((social) => {
                const Icon = socialIcon[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    <Icon width={13} height={13} />
                  </a>
                );
              })}
            </div>
            <LangToggle />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenu((v) => !v)}
              className="grid size-7 place-items-center border border-line-2 text-muted lg:hidden"
              aria-label={t(menu ? labels.closeMenu : labels.openMenu)}
              aria-expanded={menu}
              aria-controls="mobile-menu"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t(labels.menu)}
          className="fixed inset-0 z-40 flex flex-col bg-ink pt-16 pb-6 lg:hidden"
        >
          <nav className="flex flex-col border-t border-line" aria-label={t(labels.sections)}>
            {items.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenu(false)}
                className="flex items-baseline justify-between border-b border-line px-4 py-3.5"
              >
                <span className="font-mono text-lg text-fg">
                  <span className="text-accent">0{index + 1}</span>{" "}
                  {t(item.label)}
                </span>
                <span aria-hidden="true" className="font-mono text-[0.6rem] text-muted">
                  →
                </span>
              </a>
            ))}
          </nav>
          <Link
            href="/servicios"
            onClick={() => setMenu(false)}
            className="flex items-baseline justify-between border-b border-line bg-accent px-4 py-3.5 text-ink"
          >
            <span className="font-mono text-lg font-bold uppercase">
              {t(labels.servicesDetail)}
            </span>
            <span aria-hidden="true" className="font-mono text-[0.6rem]">→</span>
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="mt-auto px-4 font-mono text-[0.7rem] text-muted"
          >
            {profile.email}
          </a>
        </div>
      )}
    </>
  );
}
