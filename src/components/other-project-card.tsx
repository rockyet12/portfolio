"use client";

import { useState } from "react";
import { useLang } from "@/components/lang-provider";
import { OtherProjectArt } from "@/components/illustrations";
import { IconArrowRight, IconExternal, IconGithub, IconInstagram, IconMail } from "@/components/icons";
import { profile, type OtherProject } from "@/lib/content";

const copy = {
  open: { es: "Ver detalle", en: "View detail" },
  close: { es: "Cerrar", en: "Collapse" },
  repo: { es: "Ir al repositorio", en: "Go to repository" },
  demo: { es: "Abrir demo", en: "Open live demo" },
  private: { es: "Pedir el código", en: "Request the code" },
  noRepo: { es: "Sin repositorio público", en: "No public repository" },
};

export function OtherProjectCard({ project }: { project: OtherProject }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const panelId = `other-panel-${project.name.replace(/\s+/g, "-")}`;
  const buttonId = `other-toggle-${project.name.replace(/\s+/g, "-")}`;

  return (
    <div className="group/item border-t border-line pt-3">
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="text-[0.92rem] text-fg">
          <button
            id={buttonId}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className="-my-1 py-1 text-left transition-colors hover:text-accent"
          >
            {project.name}
          </button>
        </h4>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={t(open ? copy.close : copy.open)}
          tabIndex={-1}
          className="-mr-2 grid size-9 place-items-center text-muted transition-colors hover:text-accent"
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className={`transition-transform duration-500 ${open ? "rotate-45" : ""}`}
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        tabIndex={-1}
        aria-label={t(open ? copy.close : copy.open)}
        className="mt-3 block w-full cursor-pointer text-left"
      >
        <span aria-hidden="true" className="block">
          <OtherProjectArt name={project.name} />
        </span>
      </button>

      <p
        className={`mt-3 text-[0.8rem] leading-relaxed text-muted ${
          open ? "" : "line-clamp-2"
        }`}
      >
        {t(project.description)}
      </p>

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
            className={`pt-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              open ? "translate-y-0" : "-translate-y-2"
            }`}
            {...(open ? {} : { inert: true })}
          >
            <p className="font-mono text-[0.6rem] leading-relaxed text-muted/85">
              {project.stack.join(" · ")}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {project.private ? (
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    project.name
                  )}`}
                  className="inline-flex items-center gap-1.5 bg-fg px-3 py-2 font-mono text-[0.64rem] tracking-[0.04em] text-ink transition-opacity hover:opacity-85"
                >
                  <IconMail width={12} height={12} />
                  {t(copy.private)}
                </a>
              ) : project.repo ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-fg px-3 py-2 font-mono text-[0.64rem] tracking-[0.04em] text-ink transition-opacity hover:opacity-85"
                >
                  <IconGithub width={12} height={12} />
                  {t(copy.repo)}
                  <IconArrowRight width={11} height={11} />
                </a>
              ) : (
                <span className="font-mono text-[0.62rem] text-muted/60">
                  {t(copy.noRepo)}
                </span>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-line-2 px-3 py-2 font-mono text-[0.64rem] tracking-[0.04em] text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <IconExternal width={12} height={12} />
                  {t(copy.demo)}
                </a>
              )}
              {project.instagram && (
                <a
                  href={project.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-line-2 px-3 py-2 font-mono text-[0.64rem] tracking-[0.04em] text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <IconInstagram width={12} height={12} />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
