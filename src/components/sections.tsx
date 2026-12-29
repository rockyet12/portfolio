"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import {
  about,
  projects,
  skills,
  otherProjects,
  teaching,
  services,
  ui,
  experience,
  profile,
  socials,
  availability,
} from "@/lib/content";
import { diagnosticCta } from "@/lib/offers";
import { GsapReveal } from "@/components/gsap-reveal";
import { TeachingDiagram, StackGlyph, AvailabilityDiagram } from "@/components/illustrations";
import { ProjectCard } from "@/components/project-card";
import { OtherProjectCard } from "@/components/other-project-card";
import { useProfileDialog } from "@/components/profile-dialog";
import { LegalLinks } from "@/components/legal-links";
import {
  iconMap,
  IconArrowRight,
  IconArrowUp,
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
    <div className="mb-8 border-b border-line pb-4 sm:mb-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="border border-line-2 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-accent">
            {number}
          </span>
          <h2 className="display min-w-0 text-[1.35rem] sm:text-[2.3rem]">{title}</h2>
        </div>
        {note && (
          <p className="max-w-md font-mono text-[0.74rem] leading-relaxed text-muted sm:text-right">
            {note}
          </p>
        )}
      </div>
    </div>
  );
}

export function About() {
  const { t } = useLang();
  const { open: openProfile } = useProfileDialog();
  const copy = {
    profile: { es: "Perfil", en: "Profile" },
    principles: { es: "Cómo trabajo", en: "How I work" },
    track: { es: "Trayectoria", en: "Track record" },
    openProfile: { es: "Ver perfil completo", en: "View full profile" },
  };
  const profileInitials = profile.name
    .split(" ")
    .filter((part) => /^[A-Za-zÁÉÍÓÚÑ]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <section id="about" className="mx-auto w-full max-w-[92rem] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-16 lg:px-12">
      <SectionHead number="01" title={t(ui.aboutLabel)} />

      <div className="grid grid-cols-12 gap-x-4 gap-y-12">
        <GsapReveal className="col-span-12 lg:col-span-7">
          <p className="display max-w-2xl text-[1.45rem] leading-[1.32] text-fg sm:text-[1.8rem]">
            {t(about.lead)}
          </p>
          <p className="mt-6 max-w-xl text-[0.92rem] leading-relaxed text-muted">
            {t(about.body)}
          </p>
        </GsapReveal>

        <GsapReveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.08}>
          <div className="border border-line">
            <p className="border-b border-line px-5 py-3 font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase">
              {t(copy.profile)}
            </p>
            <dl className="grid grid-cols-2">
              {about.facts.map((fact) => (
                <div
                  key={fact.label.es}
                  className="border-b border-line px-5 py-4 even:border-l [&:nth-last-child(-n+2)]:border-b-0"
                >
                  <dt className="font-mono text-[0.56rem] tracking-[0.14em] text-muted uppercase">
                    {t(fact.label)}
                  </dt>
                  <dd className="mt-1.5 text-[0.88rem] text-fg">{t(fact.value)}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-line">
              <button
                type="button"
                onClick={openProfile}
                aria-haspopup="dialog"
                className="group flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-ink/60"
              >
                <span className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center border border-line-2 bg-ink-2 font-mono text-[0.62rem] tracking-wide text-accent">
                    {profileInitials}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase">
                      {t(copy.profile)}
                    </span>
                    <span className="mt-0.5 text-[0.86rem] text-fg">{profile.name}</span>
                  </span>
                </span>
                <span className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.04em] text-muted transition-colors group-hover:text-accent">
                  <span className="hidden sm:inline">{t(copy.openProfile)}</span>
                  <IconArrowRight
                    width={13}
                    height={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            </div>
          </div>
        </GsapReveal>
      </div>

      <div className="mt-16">
        <p className="mono-xs mb-6">{t(copy.principles)}</p>
        <div className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-3">
          {about.values.map((value, index) => (
            <GsapReveal key={value.title.es} className="h-full" delay={index * 0.06}>
              <div className="flex h-full flex-col bg-ink px-0 py-6 sm:px-7 sm:first:pl-0 sm:last:pr-0">
                <div className="flex min-w-0 items-baseline gap-3">
                  <span className="font-mono text-[0.6rem] text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="text-[0.98rem] font-medium text-fg">
                    {t(value.title)}
                  </h3>
                </div>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">
                  {t(value.body)}
                </p>
              </div>
            </GsapReveal>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <p className="mono-xs mb-4">{t(copy.track)}</p>
        <div className="border-t border-line">
          {experience.map((job, index) => (
            <GsapReveal key={job.role.es} delay={index * 0.04}>
              <div className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-1 border-b border-line py-5 transition-colors hover:bg-ink-2/60">
                <span className="col-span-12 flex items-center gap-2.5 font-mono text-[0.66rem] text-muted sm:col-span-3">
                  {job.current && (
                    <span aria-hidden="true" className="size-1.5 shrink-0  bg-accent" />
                  )}
                  {t(job.period)}
                </span>
                <h3 className="col-span-12 text-[0.98rem] text-fg sm:col-span-5">
                  {t(job.role)}
                </h3>
                <span className="col-span-12 font-mono text-[0.7rem] text-muted sm:col-span-4 sm:text-right">
                  {t(job.org)}
                </span>
              </div>
            </GsapReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const { t } = useLang();
  const Icon = iconMap.server;

  return (
    <section id="services" className="mx-auto w-full max-w-[100rem] px-4 py-14 sm:px-6 sm:py-20">
      <SectionHead number="02" title={t(ui.servicesLabel)} note={t(ui.servicesIntro)} />

      <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
        {services.map((service, index) => {
          const ServiceIcon = iconMap[service.icon as keyof typeof iconMap] ?? Icon;
          return (
            <GsapReveal key={service.title.es} delay={index * 0.05}>
              <article className="group flex h-full flex-col bg-ink px-0 py-7 transition-colors sm:px-7 sm:first:pl-0 sm:[&:nth-child(2)]:pr-0 sm:[&:nth-child(3)]:pl-0 sm:[&:nth-child(4)]:pr-0">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center border border-line-2 bg-ink-2 text-accent transition-colors group-hover:border-accent/50">
                    <ServiceIcon width={18} height={18} />
                  </span>
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className="font-mono text-[0.6rem] text-accent">{service.number}</span>
                    <h3 className="text-[1.05rem] font-medium text-fg">{t(service.title)}</h3>
                  </div>
                </div>

                <p className="mt-4 max-w-md text-[0.88rem] leading-relaxed text-muted">
                  {t(service.body)}
                </p>

                <ul className="mt-5 grid gap-1.5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item.es}
                      className="flex gap-2 text-[0.8rem] leading-relaxed text-fg/75"
                    >
                      <span aria-hidden="true" className="text-fig">
                        —
                      </span>
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </GsapReveal>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/servicios" className="group inline-flex items-center gap-2 btn-comic">
          {t({ es: "Ver servicios en detalle", en: "See services in detail" })}
          <IconArrowRight
            width={13}
            height={13}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Link>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 btn-comic-ghost"
        >
          {t(ui.ctaContact)}
        </a>
        <p className="font-mono text-[0.66rem] text-muted">{t(ui.contactReply)}</p>
      </div>
    </section>
  );
}

export function Work() {
  const { t } = useLang();

  return (
    <section id="work" className="mx-auto w-full max-w-[92rem] px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-28 lg:px-12">
      <SectionHead number="04" title={t(ui.workLabel)} note={t(ui.workIntro)} />

      <div className="grid gap-4 sm:gap-5">
        {projects.map((project, index) => (
          <GsapReveal key={project.slug} delay={index * 0.03}>
            <ProjectCard project={project} index={index} />
          </GsapReveal>
        ))}
      </div>

      <div className="mt-14">
        <p className="mono-xs mb-5">{t(ui.otherLabel)}</p>
        <div className="grid grid-cols-12 gap-x-4 gap-y-8">
          {otherProjects.map((project, index) => (
            <GsapReveal
              key={project.name}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
              delay={index * 0.04}
            >
              <OtherProjectCard project={project} />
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
    <section id="stack" className="mx-auto w-full max-w-[100rem] px-4 py-14 sm:px-6 sm:py-20">
      <SectionHead number="05" title={t(ui.stackLabel)} note={t(ui.stackIntro)} />

      <div className="border-t border-line">
        {skills.map((group, index) => {
          const Icon = iconMap[group.icon as keyof typeof iconMap] ?? iconMap.server;
          const isLearning = "learning" in group && group.learning;
          return (
            <GsapReveal key={group.title.es} delay={index * 0.04}>
              <div className="group grid grid-cols-12 items-start gap-x-4 gap-y-3 border-b border-line py-6 lg:gap-x-6 lg:gap-y-4">
                <div className="col-span-9 flex items-center gap-3.5 sm:col-span-8 lg:col-span-4">
                  <StackGlyph icon={group.icon} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="text-[0.94rem] text-fg">{t(group.title)}</h3>
                      {isLearning && (
                        <span className="font-mono text-[0.56rem] text-warm">
                          {t({ es: "en formación", en: "learning" })}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.6rem] text-muted/85">
                      <Icon width={10} height={10} />
                      {group.items.length} {t({ es: "tecnologías", en: "technologies" })}
                    </p>
                  </div>
                </div>
                <div className="col-span-12 min-w-0 lg:col-span-4">
                  <p className="text-[0.82rem] leading-relaxed text-muted">
                    {t(group.note)}
                  </p>
                </div>
                <div className="col-span-12 min-w-0 lg:col-span-4">
                  <p className="font-mono text-[0.65rem] leading-relaxed text-fg/70 lg:text-right">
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
    <section id="teaching" className="mx-auto w-full max-w-[100rem] px-4 py-14 sm:px-6 sm:py-20">
      <SectionHead number="07" title={t(ui.teachingLabel)} />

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
              <div className="grid grid-cols-12 items-start gap-x-5 gap-y-4 border-t border-line py-5 sm:py-6">
                <div className="col-span-12 sm:col-span-4">
                  <TeachingDiagram kind={block.art} />
                </div>
                <div className="col-span-12 min-w-0 sm:col-span-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-[0.95rem] font-medium text-fg">
                      {t(block.title)}
                    </h4>
                    <span className="hidden font-mono text-[0.6rem] text-muted sm:inline">
                      {block.tags.join(" / ")}
                    </span>
                  </div>
                  <p className="mt-2 max-w-lg text-[0.84rem] leading-relaxed text-muted">
                    {t(block.body)}
                  </p>
                  <p className="mt-3 font-mono text-[0.6rem] text-muted/60 sm:hidden">
                    {block.tags.join(" / ")}
                  </p>
                </div>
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
                <span className="absolute inline-flex size-full animate-ping  bg-accent opacity-70" />
                <span className="relative inline-flex size-1.5  bg-accent" />
              </span>
              <span className="font-mono text-[0.7rem] tracking-wide text-fg uppercase">
                {t(ui.available)}
              </span>
            </div>
            <span className="mono-xs">{t(availability.title)}</span>
          </div>

          <div className="mt-8 grid grid-cols-12 items-start gap-x-4 gap-y-8 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-7">
              <dl className="grid grid-cols-12 gap-x-4 gap-y-6">
                {availability.items.map((item) => (
                  <div key={item.label.es} className="col-span-6 sm:col-span-3">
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

            <div className="col-span-12 lg:col-span-5">
              <AvailabilityDiagram />
            </div>
          </div>
        </div>
      </GsapReveal>
    </section>
  );
}

export function Contact() {
  const { t } = useLang();
  const details = [
    {
      label: t({ es: "Ubicación", en: "Location" }),
      value: t(profile.location),
    },
    {
      label: t({ es: "Horario", en: "Hours" }),
      value: t({
        es: "14 a 22 hs (GMT-3) · lunes a viernes",
        en: "2 pm–10 pm (GMT-3) · Monday to Friday",
      }),
    },
    {
      label: t({ es: "Teléfono", en: "Phone" }),
      value: profile.phone,
      href: `tel:${profile.phoneHref}`,
    },
  ];

  return (
    <section id="contact" className="mx-auto w-full max-w-[92rem] px-5 pt-10 pb-20 sm:px-8 sm:pb-28 lg:px-12">
      <GsapReveal>
        <p className="mono-xs mb-8">{t(ui.contactLabel)}</p>

        <div className="grid grid-cols-12 gap-x-4 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="display max-w-2xl text-[2.4rem] leading-[0.98] sm:text-[4rem]">
              {t(ui.contactTitle)}
            </h2>
            <p className="mt-7 max-w-lg text-[0.92rem] leading-relaxed text-muted">
              {t(ui.contactBody)}
            </p>

            <Link
              href="/servicios#contacto"
              className="group mt-6 inline-flex items-center gap-2.5 border border-accent bg-accent/10 px-3 py-2 font-mono text-[0.66rem] tracking-[0.08em] text-fg uppercase transition-colors hover:bg-accent hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 bg-accent transition-colors group-hover:bg-ink"
              />
              {t(diagnosticCta.label)}
              <IconArrowRight
                width={12}
                height={12}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href={`mailto:${profile.email}`}
              className="group mt-10 inline-flex items-center gap-3 border-b border-line-2 pb-3 text-fg transition-colors hover:border-accent sm:gap-4"
            >
              <IconMail width={18} height={18} className="text-muted transition-colors group-hover:text-accent" />
              <span className="display text-[1.25rem] leading-none break-all sm:text-[1.75rem]">
                {profile.email}
              </span>
              <IconArrowRight
                width={18}
                height={18}
                className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
              />
            </a>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-line">
              {details.map((detail) => (
                <div key={detail.label} className="border-b border-line py-4">
                  <dt className="font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase">
                    {detail.label}
                  </dt>
                  <dd className="mt-1.5 text-[0.88rem] text-fg">
                    {detail.href ? (
                      <a href={detail.href} className="link-underline inline-block py-1.5">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              {socials.map((social) => {
                const Icon = socialIcon[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-2 inline-flex items-center gap-2 py-2 font-mono text-[0.72rem] text-muted transition-colors hover:text-fg"
                  >
                    <Icon width={14} height={14} />
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </GsapReveal>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="no-print mx-auto w-full max-w-[92rem] px-5 pb-10 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[0.92rem] text-fg">{profile.name}</p>
          <p className="mt-1 font-mono text-[0.66rem] text-muted">
            {t(profile.role)} · {t(profile.location)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {socials.map((social) => {
            const Icon = socialIcon[social.key];
            return (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="-m-2 grid size-11 place-items-center text-muted transition-colors hover:text-accent"
              >
                <Icon width={15} height={15} />
              </a>
            );
          })}
          <a
            href="#top"
            className="-mr-2 inline-flex items-center gap-1.5 py-2 pr-2 pl-1 font-mono text-[0.66rem] text-muted transition-colors hover:text-accent"
          >
            <IconArrowUp width={12} height={12} />
            {t(ui.backToTop)}
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.62rem] text-muted/85">
          © {new Date().getFullYear()} {profile.name} · {t(ui.footerNote)}
        </p>
        <LegalLinks className="flex flex-wrap items-center gap-x-4 gap-y-2" />
      </div>
    </footer>
  );
}
