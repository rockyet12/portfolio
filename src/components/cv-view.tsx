"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import {
  profile,
  about,
  skills,
  projects,
  experience,
  education,
  languages,
  softSkills,
  ui,
} from "@/lib/content";
import { cvPdfHref } from "@/lib/site";
import { IconArrowRight, IconGithub, IconMail } from "@/components/icons";
import { LegalLinks } from "@/components/legal-links";

const cv = {
  summary: { es: "Perfil", en: "Profile" },
  experience: { es: "Experiencia", en: "Experience" },
  projects: { es: "Proyectos destacados", en: "Selected projects" },
  skills: { es: "Habilidades técnicas", en: "Technical skills" },
  education: { es: "Educación y formación", en: "Education" },
  languages: { es: "Idiomas", en: "Languages" },
  soft: { es: "Habilidades blandas", en: "Soft skills" },
  present: { es: "Actualidad", en: "Present" },
  looking: {
    es: "Buscando: primer rol como desarrollador full stack, backend .NET o frontend React.",
    en: "Seeking: first role as a full stack, .NET backend or React frontend developer.",
  },
  ongoing: { es: "En curso", en: "Ongoing" },
};

export function CvView() {
  const { t, lang, toggle } = useLang();

  const mainProjects = projects.filter((p) =>
    ["repolens", "gius-crew", "gunter-bar", "blazor-jwt", "agua-vida"].includes(p.slug)
  );

  return (
    <main id="main-content" className="print-page mx-auto w-full max-w-3xl px-6 py-10 sm:py-14">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] text-muted transition-colors hover:text-accent"
        >
          <IconArrowRight width={13} height={13} className="rotate-180" />
          {lang === "es" ? "Portafolio" : "Portfolio"}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-line px-2.5 py-1.5 font-mono text-[0.7rem] text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            {lang === "es" ? "ES / EN" : "EN / ES"}
          </button>
          <a
            href={cvPdfHref}
            download
            className="btn-comic-ghost !px-4 !py-2 !text-[0.72rem]"
          >
            {t(ui.ctaCv)}
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-comic !px-4 !py-2 !text-[0.72rem]"
          >
            {lang === "es" ? "Guardar como PDF" : "Save as PDF"}
          </button>
        </div>
      </div>

      <header className="print-keep border-b border-line pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          {profile.name}
        </h1>
        <p className="mt-1 font-mono text-[0.8rem] text-accent">{t(profile.role)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.72rem] text-muted">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
          >
            <IconMail width={12} height={12} />
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phoneHref}`}
            className="transition-colors hover:text-fg"
          >
            {profile.phone}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
          >
            <IconGithub width={12} height={12} />
            {profile.githubHandle}
          </a>
          <span>{profile.location[lang]}</span>
        </div>
      </header>

      <section className="mt-6">
        <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
          {t(cv.summary)}
        </h2>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-fg/85">
          {t(about.lead)}
        </p>
        <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
          {t(cv.looking)}
        </p>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
          {t(cv.experience)}
        </h2>
        <div className="mt-3 space-y-4">
          {experience.map((job) => (
            <div key={job.role.es}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[0.92rem] font-medium text-fg">{t(job.role)}</h3>
                <span className="font-mono text-[0.68rem] text-muted">
                  {t(job.period)}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[0.7rem] text-muted">{t(job.org)}</p>
              <ul className="mt-1.5 space-y-1">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet.es}
                    className="flex gap-2 text-[0.83rem] leading-relaxed text-muted"
                  >
                    <span aria-hidden="true" className="mt-[0.34rem] size-1 shrink-0 rounded-full bg-accent/70" />
                    <span>{t(bullet)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
          {t(cv.projects)}
        </h2>
        <div className="mt-3 space-y-3">
          {mainProjects.map((project) => (
            <div key={project.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[0.9rem] font-medium text-fg">{project.name}</h3>
                <span className="font-mono text-[0.66rem] text-muted">
                  {project.stack.slice(0, 4).join(" · ")}
                </span>
              </div>
              <p className="mt-0.5 text-[0.82rem] leading-relaxed text-muted">
                {t(project.tagline)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
          {t(cv.skills)}
        </h2>
        <div className="mt-3 space-y-1">
          {skills.map((group) => (
            <div key={group.title.es} className="text-[0.82rem] leading-relaxed">
              <span className="font-medium text-fg">{t(group.title)}: </span>
              <span className="text-muted">{group.items.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
          {t(cv.education)}
        </h2>
        <div className="mt-3 space-y-3">
          {education.map((ed) => (
            <div key={ed.title.es}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[0.9rem] font-medium text-fg">
                  {t(ed.title)}
                  {ed.status === "ongoing" && (
                    <span className="ml-2 rounded-full border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-[0.56rem] align-middle text-accent">
                      {t(cv.ongoing)}
                    </span>
                  )}
                </h3>
                <span className="font-mono text-[0.66rem] text-muted">{t(ed.period)}</span>
              </div>
              <p className="mt-0.5 font-mono text-[0.7rem] text-muted">{t(ed.org)}</p>
              {ed.detail && (
                <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
                  {t(ed.detail)}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
            {t(cv.languages)}
          </h2>
          <ul className="mt-2 space-y-1">
            {languages.map((item) => (
              <li key={item.name.es} className="text-[0.82rem] text-muted">
                <span className="text-fg">{t(item.name)}:</span> {t(item.level)}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
            {t(cv.soft)}
          </h2>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
            {softSkills.map((s) => t(s)).join(" · ")}
          </p>
        </div>
      </section>

      <div className="no-print mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6">
        <Link href="/" className="btn-comic-ghost">
          {lang === "es" ? "Volver al portafolio" : "Back to portfolio"}
        </Link>
        <LegalLinks className="flex flex-wrap items-center gap-x-4 gap-y-2" />
      </div>
    </main>
  );
}
