"use client";

import { useLang } from "@/components/lang-provider";
import {
  about,
  projects,
  skills,
  otherProjects,
  teaching,
  ui,
  experience,
  profile,
  socials,
  availability,
} from "@/lib/content";
import { GsapReveal } from "@/components/gsap-reveal";
import {
  iconMap,
  IconArrowUp,
  IconExternal,
  IconGithub,
  IconInstagram,
  IconLinkedin,
} from "@/components/icons";

const socialIcon = {
  github: IconGithub,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
} as const;

function SectionHead({
  number,
  title,
  note,
}: {
  number: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-baseline sm:justify-between">
      <div className="flex items-baseline gap-5">
        <span className="font-mono text-[0.68rem] text-muted">{number}</span>
        <h2 className="display text-[2.2rem] sm:text-[3.1rem]">{title}</h2>
      </div>
      {note && (
        <p className="max-w-xs text-[0.86rem] leading-relaxed text-muted sm:text-right">
          {note}
        </p>
      )}
    </div>
  );
}

export function Marquee() {
  const { t } = useLang();
  const words = [
    "C#",
    ".NET 10",
    "ASP.NET Core",
    "EF Core",
    "PostgreSQL",
    "React 19",
    "Next.js",
    "TypeScript",
    "Clean Architecture",
    "DDD",
    "xUnit",
    "Docker",
    "Blazor",
    "GraphQL",
  ];
  const strip = (
    <div className="flex shrink-0 items-center">
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="display px-5 text-[1.6rem] whitespace-nowrap text-fg/80 sm:text-[2rem]">
            {word}
          </span>
          <span className="size-1 rounded-full bg-accent" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee overflow-hidden border-y border-line py-5">
      <div className="marquee-track" aria-hidden="true">
        {strip}
        {strip}
      </div>
      <span className="sr-only">{t({ es: "Tecnologías", en: "Technologies" })}</span>
    </div>
  );
}

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="mx-auto w-full max-w-[92rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <SectionHead number="01" title={t(ui.aboutLabel)} />

      <div className="grid grid-cols-12 gap-x-4 gap-y-10">
        <GsapReveal className="col-span-12 lg:col-span-7">
          <p className="display max-w-3xl text-[1.6rem] leading-[1.24] text-fg sm:text-[2.1rem]">
            {t(about.lead)}
          </p>
          <p className="mt-7 max-w-xl text-[0.92rem] leading-relaxed text-muted">
            {t(about.body)}
          </p>
        </GsapReveal>

        <GsapReveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.08}>
          <ul className="border-t border-line">
            {about.values.map((value, index) => (
              <li key={value.title.es} className="border-b border-line py-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.62rem] text-muted">
                    0{index + 1}
                  </span>
                  <h3 className="text-[0.95rem] font-medium text-fg">
                    {t(value.title)}
                  </h3>
                </div>
                <p className="mt-1.5 pl-8 text-[0.83rem] leading-relaxed text-muted">
                  {t(value.body)}
                </p>
              </li>
            ))}
          </ul>
        </GsapReveal>
      </div>

      <div className="mt-16 border-t border-line">
        {experience.map((job, index) => (
          <GsapReveal key={job.role.es} delay={index * 0.04}>
            <div className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-1 border-b border-line py-5 transition-colors hover:bg-ink-2/60">
              <span className="col-span-12 font-mono text-[0.66rem] text-muted sm:col-span-2">
                {t(job.period)}
              </span>
              <h3 className="col-span-12 text-[0.98rem] text-fg sm:col-span-6">
                {t(job.role)}
              </h3>
              <span className="col-span-12 font-mono text-[0.7rem] text-muted sm:col-span-4 sm:text-right">
                {t(job.org)}
              </span>
            </div>
          </GsapReveal>
        ))}
      </div>
    </section>
  );
}

export function Work() {
  const { t } = useLang();

  return (
    <section id="work" className="mx-auto w-full max-w-[92rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <SectionHead number="02" title={t(ui.workLabel)} note={t(ui.workIntro)} />

      <div className="border-t border-line">
        {projects.map((project, index) => (
          <GsapReveal key={project.slug} delay={index * 0.03}>
            <article className="group border-b border-line py-7 sm:py-9">
              <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-3">
                <span className="col-span-2 font-mono text-[0.64rem] text-muted sm:col-span-1">
                  0{index + 1}
                </span>

                <div className="col-span-10 sm:col-span-4">
                  <h3 className="display text-[1.7rem] leading-none transition-colors group-hover:text-accent sm:text-[2.1rem]">
                    {project.name}
                  </h3>
                  <p className="mt-2 font-mono text-[0.64rem] text-muted">
                    {t(project.status)}
                  </p>
                </div>

                <p className="col-span-12 max-w-2xl text-[0.88rem] leading-relaxed text-muted sm:col-span-5">
                  {t(project.tagline)}
                </p>

                <div className="col-span-12 flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-2 sm:justify-end">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-muted transition-colors hover:text-fg"
                    >
                      <IconGithub width={12} height={12} />
                      {t(ui.viewRepo)}
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-muted transition-colors hover:text-fg"
                    >
                      <IconExternal width={12} height={12} />
                      {t(ui.viewDemo)}
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 pl-0 sm:pl-[8.33%]">
                {project.stack.map((tech) => (
                  <span key={tech} className="font-mono text-[0.62rem] text-muted/70">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 hidden gap-x-8 pl-0 sm:pl-[8.33%] lg:grid lg:grid-cols-2">
                {project.highlights.slice(0, 4).map((item) => (
                  <p
                    key={item.es}
                    className="flex gap-2 text-[0.78rem] leading-relaxed text-muted/90"
                  >
                    <span aria-hidden="true" className="text-accent">
                      —
                    </span>
                    {t(item)}
                  </p>
                ))}
              </div>
            </article>
          </GsapReveal>
        ))}
      </div>

      <div className="mt-14">
        <p className="mono-xs mb-5">{t(ui.otherLabel)}</p>
        <div className="grid grid-cols-12 gap-x-4 gap-y-6">
          {otherProjects.map((project, index) => (
            <GsapReveal
              key={project.name}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
              delay={index * 0.04}
            >
              <div className="border-t border-line pt-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-[0.92rem] text-fg">{project.name}</h4>
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} en GitHub`}
                      className="text-muted transition-colors hover:text-accent"
                    >
                      <IconGithub width={13} height={13} />
                    </a>
                  )}
                </div>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">
                  {t(project.description)}
                </p>
                <p className="mt-2 font-mono text-[0.6rem] text-muted/60">
                  {project.stack.join(" · ")}
                </p>
              </div>
            </GsapReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  const { t } = useLang();
  return (
    <section id="stack" className="mx-auto w-full max-w-[92rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <SectionHead number="03" title={t(ui.stackLabel)} note={t(ui.stackIntro)} />

      <div className="border-t border-line">
        {skills.map((group, index) => {
          const Icon = iconMap[group.icon as keyof typeof iconMap] ?? iconMap.server;
          const isLearning = "learning" in group && group.learning;
          return (
            <GsapReveal key={group.title.es} delay={index * 0.04}>
              <div className="grid grid-cols-12 items-start gap-x-4 gap-y-3 border-b border-line py-6">
                <div className="col-span-12 flex items-center gap-2.5 sm:col-span-3">
                  <Icon width={14} height={14} className="text-muted" />
                  <h3 className="text-[0.92rem] text-fg">{t(group.title)}</h3>
                  {isLearning && (
                    <span className="font-mono text-[0.56rem] text-warm">
                      {t({ es: "en formación", en: "learning" })}
                    </span>
                  )}
                </div>
                <div className="col-span-12 sm:col-span-6">
                  <p className="text-[0.82rem] leading-relaxed text-muted">
                    {t(group.note)}
                  </p>
                </div>
                <div className="col-span-12 sm:col-span-3">
                  <p className="font-mono text-[0.65rem] leading-relaxed text-fg/70 sm:text-right">
                    {group.items.join(" · ")}
                  </p>
                </div>
              </div>
            </GsapReveal>
          );
        })}
      </div>
    </section>
  );
}

export function Teaching() {
  const { t } = useLang();
  return (
    <section id="teaching" className="mx-auto w-full max-w-[92rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <SectionHead number="05" title={t(ui.teachingLabel)} />

      <div className="grid grid-cols-12 gap-x-4 gap-y-12">
        <GsapReveal className="col-span-12 lg:col-span-5">
          <h3 className="display max-w-md text-[1.8rem] leading-[1.12] sm:text-[2.3rem]">
            {t(teaching.role)}
          </h3>
          <p className="mt-3 font-mono text-[0.68rem] text-accent">
            {t(teaching.place)}
          </p>
          <p className="mt-6 max-w-md text-[0.9rem] leading-relaxed text-muted">
            {t(teaching.intro)}
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {teaching.stats.map((stat) => (
              <div key={stat.value}>
                <div className="display text-3xl text-fg sm:text-4xl">{stat.value}</div>
                <div className="mt-1.5 text-[0.68rem] leading-snug text-muted">
                  {t(stat.label)}
                </div>
              </div>
            ))}
          </div>
        </GsapReveal>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          {teaching.blocks.map((block, index) => (
            <GsapReveal key={block.title.es} delay={index * 0.06}>
              <div className="border-t border-line py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="text-[0.95rem] font-medium text-fg">
                    {t(block.title)}
                  </h4>
                  <span className="font-mono text-[0.6rem] text-muted">
                    {block.tags.join(" / ")}
                  </span>
                </div>
                <p className="mt-2 max-w-lg text-[0.84rem] leading-relaxed text-muted">
                  {t(block.body)}
                </p>
              </div>
            </GsapReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Availability() {
  const { t } = useLang();
  return (
    <section className="mx-auto w-full max-w-[92rem] px-5 py-16 sm:px-8 lg:px-12">
      <GsapReveal>
        <div className="border-y border-line py-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[0.7rem] tracking-wide text-fg uppercase">
                {t(ui.available)}
              </span>
            </div>
            <span className="mono-xs">{t(availability.title)}</span>
          </div>

          <dl className="mt-8 grid grid-cols-12 gap-x-4 gap-y-6">
            {availability.items.map((item) => (
              <div key={item.label.es} className="col-span-6 lg:col-span-3">
                <dt className="font-mono text-[0.58rem] tracking-wider text-muted uppercase">
                  {t(item.label)}
                </dt>
                <dd className="mt-1.5 text-[0.88rem] text-fg">{t(item.value)}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 max-w-2xl text-[0.84rem] leading-relaxed text-muted">
            {t(availability.note)}
          </p>
        </div>
      </GsapReveal>
    </section>
  );
}

export function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="mx-auto w-full max-w-[92rem] px-5 pt-10 pb-20 sm:px-8 sm:pb-28 lg:px-12">
      <GsapReveal>
        <p className="mono-xs mb-8">{t(ui.contactLabel)}</p>
        <h2 className="display max-w-4xl text-[2.4rem] leading-[0.98] sm:text-[4.4rem]">
          {t(ui.contactTitle)}
        </h2>
        <p className="mt-8 max-w-xl text-[0.92rem] leading-relaxed text-muted">
          {t(ui.contactBody)}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
          <a
            href={`mailto:${profile.email}`}
            className="link-underline display text-[1.15rem] text-fg sm:text-[1.4rem]"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phoneHref}`}
            className="link-underline font-mono text-[0.78rem] text-muted"
          >
            {profile.phone}
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-6">
          {socials.map((social) => {
            const Icon = socialIcon[social.key];
            return (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[0.72rem] text-muted transition-colors hover:text-fg"
              >
                <Icon width={14} height={14} />
                {social.label}
              </a>
            );
          })}
        </div>
      </GsapReveal>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mx-auto w-full max-w-[92rem] px-5 pb-10 sm:px-8 lg:px-12">
      <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p className="font-mono text-[0.66rem] text-muted">
          © {new Date().getFullYear()} Roque J. Rivas · {t(ui.footerNote)}
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] text-muted transition-colors hover:text-accent"
        >
          <IconArrowUp width={12} height={12} />
          {t(ui.backToTop)}
        </a>
      </div>
    </footer>
  );
}
