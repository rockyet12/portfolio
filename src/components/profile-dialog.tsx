"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/components/lang-provider";
import { useRovingTabs } from "@/components/tabs";
import {
  availability,
  education,
  experience,
  languages,
  otherProjects,
  profile,
  projects,
  skills,
  socials,
  ui,
} from "@/lib/content";
import {
  IconArrowRight,
  IconCheck,
  IconExternal,
  IconGithub,
  IconGamepad,
  IconInstagram,
  IconLinkedin,
  IconMail,
} from "@/components/icons";

const socialIcon = {
  github: IconGithub,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
  games: IconGamepad,
} as const;

const copy = {
  title: { es: "Perfil", en: "Profile" },
  close: { es: "Cerrar", en: "Close" },
  tabs: {
    profile: { es: "Perfil", en: "Profile" },
    stack: { es: "Stack", en: "Stack" },
    track: { es: "Trayectoria", en: "Track record" },
  },
  summary: { es: "Resumen", en: "Summary" },
  focus: { es: "Foco técnico", en: "Technical focus" },
  distribution: { es: "Tecnologías por área", en: "Technologies by area" },
  distributionHint: {
    es: "Tocá una barra para ver las herramientas.",
    en: "Tap a bar to see the tools.",
  },
  trajectory: { es: "Experiencia", en: "Experience" },
  education: { es: "Formación", en: "Education" },
  languages: { es: "Idiomas", en: "Languages" },
  availability: { es: "Disponibilidad", en: "Availability" },
  contact: { es: "Contacto", en: "Contact" },
  projects: { es: "Proyectos", en: "Projects" },
  tests: { es: "Tests en verde", en: "Green tests" },
  materials: { es: "Materiales", en: "Materials" },
  years: { es: "Años trabajando", en: "Years working" },
  technologies: { es: "Tecnologías", en: "Technologies" },
  ongoing: { es: "En curso", en: "Ongoing" },
  copyEmail: { es: "Copiar", en: "Copy" },
  copied: { es: "Copiado", en: "Copied" },
  openProfile: { es: "Ver perfil", en: "View profile" },
} as const;

type ProfileDialogCtx = { open: () => void };

const Ctx = createContext<ProfileDialogCtx | null>(null);

export function useProfileDialog() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProfileDialog must be used inside ProfileDialogProvider");
  return ctx;
}

export function ProfileDialogProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback(() => {
    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIsOpen(true);
  }, []);

  // Al cerrar el diálogo se devuelve el foco al botón que lo abrió.
  const close = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => {
      openerRef.current?.focus();
      openerRef.current = null;
    }, 0);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {isOpen && typeof document !== "undefined" && (
        <ProfileDialog onClose={close} />
      )}
    </Ctx.Provider>
  );
}

function Counter({ value }: { value: string }) {
  const numeric = Number(value.replace(/[^\d]/g, ""));
  const suffix = value.replace(/[\d]/g, "");
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!numeric) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setDisplay(numeric));
      return () => cancelAnimationFrame(raf);
    }
    const duration = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(numeric * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [numeric]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
}

function StackChart() {
  const { t } = useLang();
  const [active, setActive] = useState<string | null>(null);
  const max = Math.max(...skills.map((group) => group.items.length));

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="mono-xs">{t(copy.distribution)}</p>
        <p className="hidden font-mono text-[0.58rem] text-muted/85 sm:block">
          {t(copy.distributionHint)}
        </p>
      </div>

      <ul className="mt-4 space-y-1.5">
        {skills.map((group, index) => {
          const count = group.items.length;
          const pct = Math.max(8, Math.round((count / max) * 100));
          const isActive = active === group.title.es;
          return (
            <li key={group.title.es}>
              <button
                type="button"
                onClick={() =>
                  setActive((prev) => (prev === group.title.es ? null : group.title.es))
                }
                onMouseEnter={() => setActive(group.title.es)}
                onFocus={() => setActive(group.title.es)}
                aria-expanded={isActive}
                className="group/bar block w-full text-left"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={`text-[0.8rem] transition-colors ${
                      isActive ? "text-fg" : "text-muted"
                    }`}
                  >
                    {t(group.title)}
                  </span>
                  <span
                    className={`font-mono text-[0.62rem] transition-colors ${
                      isActive ? "text-fig" : "text-muted/85"
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden bg-line">
                  <div
                    className={`bar-grow h-full transition-colors duration-300 ${
                      isActive ? "bg-fig" : "bg-fig/35 group-hover/bar:bg-fig/60"
                    }`}
                    style={{ width: `${pct}%`, animationDelay: `${index * 70}ms` }}
                  />
                </div>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-2 font-mono text-[0.6rem] leading-relaxed text-muted">
                      {group.items.join(" · ")}
                    </p>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Timeline() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <ul className="space-y-0 border-t border-line">
      {experience.map((job, index) => {
        const isOpen = openIndex === index;
        return (
          <li key={job.role.es} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === index ? -1 : index))}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-4 py-4 text-left"
            >
              <span className="flex items-start gap-3">
                <span className="mt-1.5 flex size-2 shrink-0 items-center justify-center">
                  <span
                    className={`size-1.5  transition-colors ${
                      job.current ? "bg-fig" : "bg-line-2"
                    }`}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.9rem] text-fg">{t(job.role)}</span>
                  <span className="mt-0.5 block font-mono text-[0.62rem] text-muted">
                    {t(job.org)}
                  </span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-[0.58rem] text-muted">
                  {t(job.period)}
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  className={`text-muted transition-transform duration-400 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <ul className="space-y-1.5 pb-4 pl-5">
                  {job.bullets.map((bullet) => (
                    <li
                      key={bullet.es}
                      className="flex gap-2 text-[0.78rem] leading-relaxed text-muted"
                    >
                      <span aria-hidden="true" className="text-fig">
                        —
                      </span>
                      <span>{t(bullet)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const profileTabs = ["profile", "stack", "track"] as const;
type ProfileTab = (typeof profileTabs)[number];

function ProfileDialog({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [tab, setTab] = useState<ProfileTab>("profile");
  const [copied, setCopied] = useState(false);
  const { getTabProps, getPanelProps } = useRovingTabs<ProfileTab>({
    ids: profileTabs,
    activeId: tab,
    onChange: setTab,
    idPrefix: "profile-dialog",
    singlePanel: false,
  });

  const uniqueTech = useMemo(
    () => new Set(skills.flatMap((group) => group.items)).size,
    []
  );
  const totalProjects = projects.length + otherProjects.length;

  const stats = useMemo(
    () => [
      { value: String(totalProjects), label: copy.projects },
      { value: "840", label: copy.tests },
      { value: "120+", label: copy.materials },
      { value: "6+", label: copy.years },
      { value: String(uniqueTech), label: copy.technologies },
    ],
    [totalProjects, uniqueTech]
  );

  const initials = useMemo(
    () =>
      profile.name
        .split(" ")
        .filter((part) => /^[A-Za-zÁÉÍÓÚÑ]/.test(part))
        .slice(0, 2)
        .map((part) => part[0])
        .join(""),
    []
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const tabs = [
    { id: "profile" as const, label: copy.tabs.profile },
    { id: "stack" as const, label: copy.tabs.stack },
    { id: "track" as const, label: copy.tabs.track },
  ];
  return createPortal(
    <div
      className="overlay-in fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-ink/80 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-dialog-title"
        className="dialog-in relative flex max-h-[calc(100dvh-2rem)] w-full max-w-3xl flex-col overflow-hidden border border-line-2 bg-ink-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:max-h-[calc(100dvh-3rem)]"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="grid size-12 shrink-0 place-items-center border border-line-2 bg-ink font-mono text-[0.9rem] tracking-wide text-accent sm:size-14 sm:text-[0.95rem]">
              {initials}
            </span>
            <div className="min-w-0">
              <h2 id="profile-dialog-title" className="truncate text-[1.1rem] font-medium text-fg sm:text-[1.3rem]">
                {profile.name}
              </h2>
              <p className="mt-0.5 font-mono text-[0.64rem] text-muted sm:text-[0.68rem]">
                {t(profile.role)}
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.58rem] text-fig sm:text-[0.6rem]">
                <span aria-hidden="true" className="size-1.5  bg-fig" />
                {t(ui.available)}
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t(copy.close)}
            className="grid size-9 shrink-0 place-items-center border border-line text-muted transition-colors hover:border-line-2 hover:text-fg"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-5">
          {stats.map((stat, index) => (
            <div
              key={stat.value + stat.label.es}
              className={`bg-ink-2 px-4 py-4 ${
                index === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div className="display text-[1.7rem] leading-none text-fg">
                <Counter value={stat.value} />
              </div>
              <div className="mt-1.5 font-mono text-[0.54rem] tracking-[0.08em] text-muted uppercase">
                {t(stat.label)}
              </div>
            </div>
          ))}
        </div>

        <div
          role="tablist"
          aria-label={t(copy.title)}
          className="flex items-center gap-1 border-b border-line px-5 sm:px-7"
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              {...getTabProps(item.id)}
              className={`relative px-3.5 py-3 font-mono text-[0.68rem] tracking-[0.04em] transition-colors ${
                tab === item.id ? "text-fg" : "text-muted hover:text-fg/80"
              }`}
            >
              {t(item.label)}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 -bottom-px h-px transition-colors ${
                  tab === item.id ? "bg-fig" : "bg-transparent"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
          <div {...getPanelProps("profile")} className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mono-xs">{t(copy.summary)}</p>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-fg/85">
                  {t(profile.role)} · {t(profile.location)}
                </p>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">
                  {t({
                    es: "Desarrollador full stack y docente técnico. Backend con C# y .NET sobre Clean Architecture, frontend con React, Next.js y TypeScript, con pruebas automatizadas y despliegues en contenedores.",
                    en: "Full stack developer and technical teacher. Backend with C# and .NET on Clean Architecture, frontend with React, Next.js and TypeScript, with automated tests and containerised deployments.",
                  })}
                </p>

                <p className="mono-xs mt-6">{t(copy.languages)}</p>
                <ul className="mt-3 space-y-2">
                  {languages.map((item) => (
                    <li
                      key={item.name.es}
                      className="flex items-baseline justify-between gap-3 text-[0.8rem]"
                    >
                      <span className="text-fg">{t(item.name)}</span>
                      <span className="max-w-[60%] text-right font-mono text-[0.6rem] text-muted">
                        {t(item.level)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mono-xs">{t(copy.availability)}</p>
                <dl className="mt-3 space-y-2.5">
                  {availability.items.map((item) => (
                    <div key={item.label.es}>
                      <dt className="font-mono text-[0.54rem] tracking-[0.1em] text-muted uppercase">
                        {t(item.label)}
                      </dt>
                      <dd className="mt-0.5 text-[0.8rem] text-fg">{t(item.value)}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mono-xs mt-6">{t(copy.education)}</p>
                <ul className="mt-3 space-y-2.5">
                  {education.map((item) => (
                    <li key={item.title.es}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[0.8rem] text-fg">{t(item.title)}</span>
                        {item.status === "ongoing" && (
                          <span className="shrink-0 border border-accent/40 px-1.5 py-0.5 font-mono text-[0.48rem] tracking-[0.08em] text-accent uppercase">
                            {t(copy.ongoing)}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-[0.58rem] text-muted">
                        {t(item.org)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
          </div>

          <div {...getPanelProps("stack")}>
            <StackChart />
          </div>

          <div {...getPanelProps("track")}>
            <p className="mono-xs mb-3">{t(copy.trajectory)}</p>
            <Timeline />
          </div>
        </div>

        <div className="shrink-0 border-t border-line px-5 py-3.5 sm:px-7 sm:py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(profile.email);
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1600);
                  } catch {
                    setCopied(false);
                  }
                }}
                className="group inline-flex items-center gap-2 text-[0.82rem] text-fg transition-colors hover:text-accent"
              >
                {copied ? (
                  <IconCheck width={14} height={14} className="text-fig" />
                ) : (
                  <IconMail width={14} height={14} className="text-muted" />
                )}
                <span className="break-all">{profile.email}</span>
                <span className="font-mono text-[0.56rem] tracking-[0.06em] text-muted/85 uppercase">
                  {t(copied ? copy.copied : copy.copyEmail)}
                </span>
              </button>
              <a
                href={`tel:${profile.phoneHref}`}
                className="link-underline font-mono text-[0.72rem] text-muted transition-colors hover:text-fg"
              >
                {profile.phone}
              </a>
            </div>
            <div className="flex items-center gap-4">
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
                    <Icon width={15} height={15} />
                  </a>
                );
              })}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-line-2 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.04em] text-fg transition-colors hover:border-fig hover:text-fig"
              >
                {t({ es: "Repositorios", en: "Repositories" })}
                <IconExternal width={11} height={11} />
                <IconArrowRight width={11} height={11} className="sr-only" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
