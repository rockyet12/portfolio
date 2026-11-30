"use client";

import { useState } from "react";
import { useLang } from "@/components/lang-provider";
import { ProjectArt } from "@/components/illustrations";
import { IconArrowRight, IconExternal, IconGithub, IconMail } from "@/components/icons";
import { profile, type L, type Project } from "@/lib/content";

const copy = {
  toggleOpen: { es: "Ver descripción completa", en: "Read the full description" } as L,
  toggleClose: { es: "Cerrar descripción", en: "Collapse description" } as L,
  open: { es: "Ver detalle", en: "View detail" } as L,
  close: { es: "Cerrar", en: "Collapse" } as L,
  repo: { es: "Ir al repositorio", en: "Go to repository" } as L,
  demo: { es: "Abrir demo", en: "Open live demo" } as L,
  private: { es: "Pedir el código", en: "Request the code" } as L,
  built: { es: "Qué hice", en: "What I built" } as L,
  tech: { es: "Stack", en: "Stack" } as L,
};

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const panelId = `project-panel-${project.slug}`;
  const buttonId = `project-toggle-${project.slug}`;

  return (
    <article
      className={`group border-b border-line transition-colors ${
        open ? "bg-ink-2/40" : ""
      }`}
    >
      <div className="grid grid-cols-12 items-start gap-x-4 gap-y-5 py-7 sm:gap-x-6 sm:py-9">
        <span className="col-span-12 font-mono text-[0.64rem] text-muted lg:col-span-1 lg:pt-1">
          0{index + 1}
        </span>

        <div className="col-span-12 sm:col-span-5 lg:col-span-3">
          <ProjectArt slug={project.slug} />
        </div>

        <div className="col-span-12 min-w-0 sm:col-span-7 lg:col-span-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="display text-[1.7rem] leading-none sm:text-[2.1rem]">
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls={panelId}
                className="text-left transition-colors hover:text-accent"
              >
                {project.name}
              </button>
            </h3>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={t(open ? copy.toggleClose : copy.toggleOpen)}
              tabIndex={-1}
              className="mt-1 grid size-8 shrink-0 place-items-center border border-line text-muted transition-colors hover:border-line-2 hover:text-accent"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className={`transition-transform duration-500 ${open ? "rotate-45" : ""}`}
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>

          <p className="mt-2 font-mono text-[0.64rem] text-muted">
            {t(project.status)}
          </p>

          <p className="mt-4 max-w-2xl text-[0.88rem] leading-relaxed text-muted">
            {t(project.tagline)}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            {project.stack.slice(0, 6).map((tech) => (
              <span key={tech} className="font-mono text-[0.62rem] text-muted/70">
                {tech}
              </span>
            ))}
            {project.stack.length > 6 && (
              <span className="font-mono text-[0.62rem] text-muted/40">
                +{project.stack.length - 6}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            tabIndex={-1}
            className="mt-4 inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.04em] text-muted transition-colors hover:text-accent"
          >
            <span className="h-px w-4 bg-current" aria-hidden="true" />
            {t(open ? copy.close : copy.open)}
          </button>

          <div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div
                className={`pt-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "translate-y-0" : "-translate-y-2"
                }`}
                {...(open ? {} : { inert: true })}
              >
                <p className="max-w-2xl border-l border-accent/40 pl-4 text-[0.86rem] leading-relaxed text-fg/85">
                  {t(project.summary)}
                </p>

                {project.metrics && project.metrics.length > 0 && (
                  <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.value}>
                        <dt className="sr-only">{t(metric.label)}</dt>
                        <dd className="display text-2xl leading-none text-fg">
                          {metric.value}
                          <span className="ml-2 font-mono text-[0.6rem] tracking-normal text-muted">
                            {t(metric.label)}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <p className="mt-6 font-mono text-[0.58rem] tracking-[0.12em] text-muted/70 uppercase">
                  {t(copy.built)}
                </p>
                <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item.es}
                      className="flex gap-2 text-[0.8rem] leading-relaxed text-muted"
                    >
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-mono text-[0.58rem] tracking-[0.12em] text-muted/70 uppercase">
                  {t(copy.tech)}
                </p>
                <p className="mt-2 font-mono text-[0.66rem] leading-relaxed text-fg/70">
                  {project.stack.join(" · ")}
                </p>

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
                      className="inline-flex items-center gap-2 border border-line-2 px-4 py-2.5 font-mono text-[0.68rem] tracking-[0.04em] text-fg transition-colors hover:border-accent hover:text-accent"
                    >
                      <IconExternal width={13} height={13} />
                      {t(copy.demo)}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
