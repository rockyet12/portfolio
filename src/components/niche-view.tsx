"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { LangToggle } from "@/components/lang-toggle";
import { profile, projects, ui } from "@/lib/content";
import { contactCta, diagnosticCta, process } from "@/lib/offers";
import { getNicheOffer, type Niche } from "@/lib/niches";
import { GsapReveal } from "@/components/gsap-reveal";
import { LeadForm } from "@/components/lead-form";
import { LegalLinks } from "@/components/legal-links";
import { IconArrowRight, IconArrowUp, IconCheck, IconMail } from "@/components/icons";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mono-xs">{children}</p>;
}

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

export function NicheView({ niche }: { niche: Niche }) {
  const { t } = useLang();
  const offer = getNicheOffer(niche);
  const bullets = offer.includes.slice(0, 4);
  const proof = niche.proofSlug
    ? projects.find((project) => project.slug === niche.proofSlug)
    : undefined;
  const waHref = `https://wa.me/${profile.phoneHref.replace(/\D/g, "")}?text=${encodeURIComponent(
    t(niche.whatsappMessage)
  )}`;

  return (
    <>
      <header
        id="top"
        className="no-print mx-auto flex w-full max-w-[92rem] flex-wrap items-center justify-between gap-4 px-5 pt-6 sm:px-8 lg:px-12"
      >
        <Link
          href="/servicios"
          className="inline-flex items-center gap-2 font-mono text-[0.7rem] text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden="true" className="rotate-180">
            <IconArrowRight width={12} height={12} />
          </span>
          {t({ es: "Volver a servicios", en: "Back to services" })}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <LangToggle />
          <Link
            href="/"
            className="font-mono text-[0.7rem] text-muted transition-colors hover:text-accent"
          >
            {t({ es: "Portafolio", en: "Portfolio" })}
          </Link>
        </div>
      </header>

      <main id="main-content">
      <section className="mx-auto w-full max-w-[92rem] px-5 pt-10 pb-14 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
        <GsapReveal>
          <Eyebrow>{t(niche.kicker)}</Eyebrow>
          <h1 className="display mt-5 max-w-5xl text-[8.5vw] leading-[0.9] sm:text-[3.4rem] md:text-[4rem] lg:text-[4.4rem]">
            {t(niche.titleA)}
            <br />
            <span style={{ color: "var(--color-accent)" }}>{t(niche.titleB)}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-[1.05rem]">
            {t(niche.pain)}
          </p>
          <p className="mt-4 max-w-2xl text-[0.92rem] leading-relaxed text-fg/85">
            {t(offer.body)}
          </p>

          <ul className="mt-8 grid max-w-3xl gap-2.5 border-t border-line pt-7 sm:grid-cols-2 sm:gap-x-6">
            {bullets.map((item) => (
              <li
                key={item.es}
                className="flex gap-2.5 text-[0.86rem] leading-relaxed text-fg/85"
              >
                <IconCheck
                  width={13}
                  height={13}
                  className="mt-[0.25rem] shrink-0 text-accent"
                />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-comic"
            >
              {t(contactCta.whatsapp)}
              <IconArrowRight width={14} height={14} />
            </a>
            <Link href="/servicios#contacto" className="btn-comic-ghost">
              {t(diagnosticCta.label)}
            </Link>
          </div>

          <p className="mt-5 max-w-2xl border-l-2 border-line-2 pl-4 font-mono text-[0.72rem] leading-relaxed text-muted">
            {t(offer.delivery)} · {t(diagnosticCta.kicker)} ·{" "}
            {t({ es: "respondo en menos de 24 h hábiles", en: "I reply within 24 business hours" })}
          </p>
        </GsapReveal>
      </section>

      <section className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHead number="01" title={t(process.label)} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, index) => (
            <GsapReveal key={step.number} delay={index * 0.05}>
              <div className="border-t border-line pt-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[0.62rem] text-accent">{step.number}</span>
                  <h3 className="text-[0.96rem] font-medium text-fg">{t(step.title)}</h3>
                </div>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-muted">
                  {t(step.body)}
                </p>
              </div>
            </GsapReveal>
          ))}
        </div>
      </section>

      {proof && (
        <section className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <SectionHead
            number="02"
            title={t({ es: "Un proyecto del rubro", en: "A project from the trade" })}
          />

          <GsapReveal>
            <article className="border border-line p-5 sm:p-7">
              <p className="font-mono text-[0.58rem] tracking-[0.12em] text-accent uppercase">
                {t({ es: "Proyecto propio", en: "Own project" })}
              </p>
              <h3 className="mt-2 text-[1.3rem] leading-tight font-semibold text-fg sm:text-[1.5rem]">
                {proof.name}
              </h3>
              <p className="mt-4 max-w-2xl text-[0.88rem] leading-relaxed text-muted">
                {t(proof.tagline)}
              </p>
              {proof.private ? (
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    proof.name
                  )}`}
                  className="group mt-5 inline-flex items-center gap-1.5 font-mono text-[0.7rem] tracking-wide text-fg uppercase transition-colors hover:text-accent"
                >
                  <IconMail width={12} height={12} />
                  {t({ es: "Pedir el código", en: "Request the code" })}
                </a>
              ) : (
                proof.repo && (
                  <a
                    href={proof.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex items-center gap-1.5 font-mono text-[0.7rem] tracking-wide text-fg uppercase transition-colors hover:text-accent"
                  >
                    {t(ui.viewRepo)}
                    <IconArrowRight
                      width={12}
                      height={12}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </a>
                )
              )}
            </article>
          </GsapReveal>
        </section>
      )}

      <section
        id="contacto"
        className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
      >
        <GsapReveal>
          <div className="grid grid-cols-12 gap-x-6 gap-y-8">
            <div className="col-span-12 lg:col-span-7">
              <LeadForm titleAs="h2" defaultBusiness={t(niche.defaultBusiness)} />
            </div>

            <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
              <div className="flex h-full flex-col border border-line p-5 sm:p-7">
                <p className="mono-xs">{t({ es: "Más opciones", en: "More options" })}</p>
                <ul className="mt-5 grid gap-3.5">
                  <li>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[0.88rem] text-fg transition-colors hover:text-accent"
                    >
                      {t(contactCta.whatsapp)}
                      <IconArrowRight
                        width={12}
                        height={12}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/servicios"
                      className="link-underline font-mono text-[0.72rem] text-fg"
                    >
                      {t({ es: "Ver todos los servicios", en: "See all services" })}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="link-underline font-mono text-[0.72rem] text-fg"
                    >
                      {t({ es: "Volver al portafolio", en: "Back to the portfolio" })}
                    </Link>
                  </li>
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
                  <p className="font-mono text-[0.66rem] text-muted">{t(contactCta.reply)}</p>
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="link-underline font-mono text-[0.66rem] text-fg"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </GsapReveal>
      </section>
      </main>

      <footer className="no-print mx-auto w-full max-w-[92rem] px-5 pb-12 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-t border-line pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[0.64rem] text-muted">
              © {new Date().getFullYear()} {profile.name} · {t(niche.label)}
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/servicios"
                className="font-mono text-[0.64rem] text-muted transition-colors hover:text-accent"
              >
                {t({ es: "Servicios", en: "Services" })}
              </Link>
              <Link
                href="/"
                className="font-mono text-[0.64rem] text-muted transition-colors hover:text-accent"
              >
                {t({ es: "Portafolio", en: "Portfolio" })}
              </Link>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] text-muted transition-colors hover:text-accent"
              >
                <IconArrowUp width={11} height={11} />
                {t(ui.backToTop)}
              </a>
            </div>
          </div>
          <LegalLinks className="flex flex-wrap items-center gap-x-4 gap-y-2" />
        </div>
      </footer>
    </>
  );
}
