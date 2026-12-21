"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/components/lang-provider";
import { ProjectArt } from "@/components/illustrations";
import { IconArrowRight, IconExternal, IconGithub, IconMail } from "@/components/icons";
import { profile, type L, type Project } from "@/lib/content";

const copy = {
  open: { es: "Ver detalle", en: "View detail" } as L,
  openCard: { es: "Abrir detalle del proyecto", en: "Open project details" } as L,
  close: { es: "Cerrar", en: "Close" } as L,
  repo: { es: "Ir al repositorio", en: "Go to repository" } as L,
  demo: { es: "Abrir demo", en: "Open live demo" } as L,
  private: { es: "Pedir el código", en: "Request the code" } as L,
  built: { es: "Qué hice", en: "What I built" } as L,
  tech: { es: "Stack", en: "Stack" } as L,
  overview: { es: "Resumen", en: "Overview" } as L,
  links: { es: "Enlaces", en: "Links" } as L,
};

const toneDot = {
  active: "bg-fig shadow-[0_0_12px_2px_color-mix(in_oklab,var(--color-fig)_45%,transparent)]",
  done: "bg-muted",
  learning: "bg-warm",
} as const;

const toneText = {
  active: "text-fig",
  done: "text-muted",
  learning: "text-warm",
} as const;

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const titleId = `project-dialog-title-${project.slug}`;

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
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
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <article className="group relative border border-line bg-ink-2/40 transition-colors duration-500 hover:border-line-2">
        <div className="grid grid-cols-12">
          <div className="relative col-span-12 sm:col-span-5 lg:col-span-4">
            <div className="relative h-full overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 [&>div]:h-full [&>div]:rounded-none [&>div]:border-0 group-hover:[&_[data-draw]]:text-fig"
              >
                <ProjectArt slug={project.slug} />
              </div>
              <span className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-1.5 border border-line-2 bg-ink/80 px-2 py-1 font-mono text-[0.56rem] tracking-[0.12em] text-muted backdrop-blur-sm">
                0{index + 1}
              </span>
            </div>
          </div>

          <div className="col-span-12 flex min-w-0 flex-col border-line p-5 sm:col-span-7 sm:border-l sm:p-7 lg:col-span-8">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="display text-[1.7rem] leading-none sm:text-[2.1rem]">
                  {project.name}
                </h3>
                <div className="mt-3 flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`size-1.5  ${toneDot[project.statusTone]}`}
                  />
                  <span className={`font-mono text-[0.64rem] ${toneText[project.statusTone]}`}>
                    {t(project.status)}
                  </span>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center border border-line text-muted transition-colors group-hover:border-fig/60 group-hover:text-fig"
              >
                <IconArrowRight
                  width={14}
                  height={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-[0.88rem] leading-relaxed text-muted">
              {t(project.tagline)}
            </p>

            {project.metrics && project.metrics.length > 0 && (
              <dl className="mt-5 flex flex-wrap items-baseline gap-x-7 gap-y-3">
                {project.metrics.map((metric) => (
                  <div key={metric.value + metric.label.es} className="flex items-baseline gap-1.5">
                    <dd className="display text-[1.5rem] leading-none text-fg">
                      {metric.value}
                    </dd>
                    <dt className="font-mono text-[0.58rem] tracking-[0.06em] text-muted uppercase">
                      {t(metric.label)}
                    </dt>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
              {project.stack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="border border-line px-2 py-1 font-mono text-[0.6rem] text-muted"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 6 && (
                <span className="font-mono text-[0.6rem] text-muted/50">
                  +{project.stack.length - 6}
                </span>
              )}

              <span className="ml-auto inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.04em] text-muted transition-colors group-hover:text-fig">
                <span className="h-px w-4 bg-current transition-all group-hover:w-6" aria-hidden="true" />
                {t(copy.open)}
              </span>
            </div>
          </div>
        </div>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`${t(copy.openCard)}: ${project.name}`}
          className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fig"
        />
      </article>

      {open && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-ink/80 p-3 backdrop-blur-md sm:p-6"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-4xl flex-col overflow-hidden border border-line-2 bg-ink-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:max-h-[calc(100dvh-3rem)]"
          >
            <div className="relative z-10 flex min-h-0 flex-1 flex-col">
              <div className="relative shrink-0 overflow-hidden border-b border-line/80">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden opacity-[0.32] sm:block"
                >
                  <div className="h-full [&>div]:h-full [&>div]:rounded-none [&>div]:border-0">
                    <ProjectArt slug={project.slug} />
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/92 to-ink-2/70" />
                <div className="relative flex items-start justify-between gap-4 px-5 pt-16 pb-4 sm:px-7 sm:pt-20">
                  <div className="min-w-0">
                    <span className="font-mono text-[0.58rem] tracking-[0.16em] text-muted uppercase">
                      0{index + 1} · {t(project.status)}
                    </span>
                    <h2
                      id={titleId}
                      className="mt-1.5 display text-[1.9rem] leading-none sm:text-[2.4rem]"
                    >
                      {project.name}
                    </h2>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={t(copy.close)}
                    className="grid size-8 shrink-0 place-items-center border border-line bg-ink/60 text-muted backdrop-blur-sm transition-colors hover:border-line-2 hover:text-fg"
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
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
                <p className="max-w-2xl text-[0.95rem] leading-relaxed text-fg/90">
                  {t(project.tagline)}
                </p>

                {project.metrics && project.metrics.length > 0 && (
                  <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-line/80 py-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.value + metric.label.es} className="flex items-baseline gap-2">
                        <dd className="display text-[1.8rem] leading-none text-fig">
                          {metric.value}
                        </dd>
                        <dt className="font-mono text-[0.6rem] tracking-[0.06em] text-muted uppercase">
                          {t(metric.label)}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}

                <p className="mono-xs mt-6">{t(copy.overview)}</p>
                <p className="mt-2 max-w-2xl border-l border-fig/40 pl-4 text-[0.88rem] leading-relaxed text-fg/85">
                  {t(project.summary)}
                </p>

                <p className="mono-xs mt-6">{t(copy.built)}</p>
                <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item.es}
                      className="flex gap-2 text-[0.82rem] leading-relaxed text-muted"
                    >
                      <span aria-hidden="true" className="text-fig">
                        —
                      </span>
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>

                <p className="mono-xs mt-6">{t(copy.tech)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-line px-2 py-1 font-mono text-[0.62rem] text-fg/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-fg px-4 py-2.5 font-mono text-[0.68rem] tracking-[0.04em] text-ink transition-opacity hover:opacity-85"
                    >
                      <IconGithub width={13} height={13} />
                      {t(copy.repo)}
                      <IconArrowRight width={12} height={12} />
                    </a>
                  ) : (
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(
                        project.name
                      )}`}
                      className="inline-flex items-center gap-2 bg-fg px-4 py-2.5 font-mono text-[0.68rem] tracking-[0.04em] text-ink transition-opacity hover:opacity-85"
                    >
                      <IconMail width={13} height={13} />
                      {t(copy.private)}
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-line-2 px-4 py-2.5 font-mono text-[0.68rem] tracking-[0.04em] text-fg transition-colors hover:border-fig hover:text-fig"
                    >
                      <IconExternal width={13} height={13} />
                      {t(copy.demo)}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
