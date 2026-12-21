"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { LangToggle } from "@/components/lang-toggle";
import { profile, ui } from "@/lib/content";
import { cvPdfHref } from "@/lib/site";
import {
  offers,
  offersIntro,
  budget,
  quickServices,
  process,
  faqs,
  contactCta,
  diagnosticCta,
} from "@/lib/offers";
import { GsapReveal } from "@/components/gsap-reveal";
import { LeadForm } from "@/components/lead-form";
import { LegalLinks } from "@/components/legal-links";
import {
  IconArrowRight,
  IconArrowUp,
  IconCheck,
  IconMail,
} from "@/components/icons";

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

export function ServicesView() {
  const { t, lang } = useLang();
  const waHref = `https://wa.me/${profile.phoneHref.replace(/\D/g, "")}?text=${encodeURIComponent(
    lang === "es"
      ? "Hola Roque, vi tu página de servicios y quiero consultarte por mi negocio."
      : "Hi Roque, I saw your services page and I'd like to ask about my business."
  )}`;
  const mailSubject =
    lang === "es"
      ? "Consulta por servicios — mi negocio"
      : "Services enquiry — my business";

  return (
    <>
      <header
        id="top"
        className="no-print mx-auto flex w-full max-w-[92rem] flex-wrap items-center justify-between gap-4 px-5 pt-6 sm:px-8 lg:px-12"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[0.7rem] text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden="true" className="rotate-180">
            <IconArrowRight width={12} height={12} />
          </span>
          {t({ es: "Volver al portafolio", en: "Back to portfolio" })}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <LangToggle />
          <Link href="/cv" className="font-mono text-[0.7rem] text-muted transition-colors hover:text-accent">
            {t(ui.ctaCvView)}
          </Link>
          <a
            href={cvPdfHref}
            download
            className="font-mono text-[0.7rem] text-muted transition-colors hover:text-accent"
          >
            {t(ui.ctaCv)}
          </a>
        </div>
      </header>

      <main id="main-content">
      <section className="mx-auto w-full max-w-[92rem] px-5 pt-10 pb-14 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
        <GsapReveal>
          <Eyebrow>{t(offersIntro.kicker)}</Eyebrow>
          <h1 className="display mt-5 max-w-4xl text-[2.6rem] leading-[0.88] sm:text-[4.6rem] lg:text-[5.2rem]">
            {t({ es: "Sistemas para", en: "Systems for" })}
            <br />
            <span style={{ color: "var(--color-accent)" }}>
              {t({ es: "negocios chicos.", en: "small businesses." })}
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-[1.05rem]">
            {t(offersIntro.lead)}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-comic">
              {t(contactCta.whatsapp)}
              <IconArrowRight width={14} height={14} />
            </a>
            <a href="#trabajos" className="btn-comic-ghost">
              {t({ es: "Ver los trabajos", en: "See the work" })}
            </a>
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 border border-accent bg-accent/10 px-3 py-2 font-mono text-[0.68rem] tracking-[0.08em] text-fg uppercase transition-colors hover:bg-accent hover:text-ink"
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
            </a>
          </div>

          <p className="mt-5 max-w-xl border-l-2 border-line-2 pl-4 font-mono text-[0.72rem] leading-relaxed text-muted">
            {t(diagnosticCta.hint)}
          </p>
        </GsapReveal>
      </section>

      <section
        id="trabajos"
        className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
      >
        <SectionHead
          number="01"
          title={t({ es: "En qué trabajo", en: "What I work on" })}
          note={t(offersIntro.note)}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {offers.map((offer, index) => (
            <GsapReveal key={offer.id} delay={index * 0.04}>
              <article className="flex h-full flex-col border border-line p-5 sm:p-7">
                <p className="font-mono text-[0.58rem] tracking-[0.12em] text-accent uppercase">
                  {offer.number} · {t(offer.audience)}
                </p>
                <h3 className="mt-2 text-[1.3rem] leading-tight font-semibold text-fg sm:text-[1.5rem]">
                  {t(offer.title)}
                </h3>

                <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">
                  {t(offer.body)}
                </p>

                <ul className="mt-5 grid gap-2 border-t border-line pt-5">
                  {offer.includes.map((item) => (
                    <li key={item.es} className="flex gap-2.5 text-[0.84rem] leading-relaxed text-fg/80">
                      <IconCheck
                        width={13}
                        height={13}
                        className="mt-[0.22rem] shrink-0 text-muted"
                      />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <span className="font-mono text-[0.66rem] text-muted">
                    {t(offer.delivery)}
                  </span>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-[0.7rem] tracking-wide text-fg uppercase transition-colors hover:text-accent"
                  >
                    {t({ es: "Consultar", en: "Ask about it" })}
                    <IconArrowRight
                      width={12}
                      height={12}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </article>
            </GsapReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHead number="02" title={t(budget.label)} />

        <div className="grid grid-cols-12 gap-x-4 gap-y-10">
          <GsapReveal className="col-span-12">
            <p className="max-w-2xl text-[0.95rem] leading-relaxed text-fg/85">
              {t(budget.lead)}
            </p>
          </GsapReveal>

          <div className="col-span-12 grid gap-px border-t border-line bg-line sm:grid-cols-2">
            {budget.factors.map((factor, index) => (
              <GsapReveal key={factor.title.es} delay={index * 0.04}>
                <div className="flex h-full gap-4 bg-ink px-0 py-6 sm:px-7">
                  <span className="mt-1 font-mono text-[0.6rem] text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-[0.94rem] font-medium text-fg">{t(factor.title)}</h3>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                      {t(factor.body)}
                    </p>
                  </div>
                </div>
              </GsapReveal>
            ))}
          </div>

          <GsapReveal className="col-span-12">
            <p className="max-w-3xl border-l-2 border-line-2 pl-5 text-[0.9rem] leading-relaxed text-fg/80">
              {t(budget.closing)}
            </p>
          </GsapReveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHead
          number="03"
          title={t({ es: "Trabajos puntuales", en: "One-off work" })}
          note={t({
            es: "Trabajos que no requieren un sistema completo.",
            en: "Work that doesn't require a full system.",
          })}
        />

        <div className="grid gap-px border-t border-line bg-line sm:grid-cols-3">
          {quickServices.map((service, index) => (
            <GsapReveal key={service.id} delay={index * 0.05}>
              <article className="flex h-full flex-col bg-ink py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                <h3 className="text-[1rem] font-medium text-fg">{t(service.title)}</h3>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-muted">
                  {t(service.body)}
                </p>
                <p className="mt-4 font-mono text-[0.62rem] tracking-wide text-muted uppercase">
                  {t(service.note)}
                </p>
              </article>
            </GsapReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHead number="04" title={t(process.label)} />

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

      <section className="mx-auto w-full max-w-[92rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHead number="05" title={t({ es: "Preguntas frecuentes", en: "Frequently asked" })} />

        <div className="grid gap-4 lg:grid-cols-2">
          {faqs.map((faq, index) => (
            <GsapReveal key={faq.q.es} delay={index * 0.04}>
              <details className="group border border-line px-5 py-4 open:border-line-2">
                <summary className="flex cursor-pointer items-start justify-between gap-4 text-[0.92rem] font-medium text-fg marker:content-none">
                  {t(faq.q)}
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 font-mono text-accent transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">{t(faq.a)}</p>
              </details>
            </GsapReveal>
          ))}
        </div>
      </section>

      <section
        id="contacto"
        className="mx-auto w-full max-w-[92rem] px-5 pt-10 pb-20 sm:px-8 sm:pb-28 lg:px-12"
      >
        <GsapReveal>
          <div className="border-y border-line py-12 sm:py-16">
            <div className="grid grid-cols-12 gap-x-6 gap-y-10">
              <div className="col-span-12 lg:col-span-5">
                <Eyebrow>{t(contactCta.kicker)}</Eyebrow>
                <h2 className="display mt-5 max-w-3xl text-[2.2rem] leading-[0.92] sm:text-[3.4rem]">
                  {t(contactCta.title)}
                </h2>
                <p className="mt-6 max-w-xl text-[0.94rem] leading-relaxed text-muted">
                  {t(contactCta.body)}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-comic">
                    {t(contactCta.whatsapp)}
                    <IconArrowRight width={14} height={14} />
                  </a>
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      mailSubject
                    )}`}
                    className="btn-comic-ghost"
                  >
                    <IconMail width={14} height={14} />
                    {t(contactCta.email)}
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
                  <p className="font-mono text-[0.68rem] text-muted">{t(contactCta.reply)}</p>
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="link-underline font-mono text-[0.68rem] text-fg"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                <LeadForm />
              </div>
            </div>
          </div>
        </GsapReveal>
      </section>
      </main>

      <footer className="no-print mx-auto w-full max-w-[92rem] px-5 pb-12 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-t border-line pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[0.64rem] text-muted">
              © {new Date().getFullYear()} {profile.name} ·{" "}
              {t({ es: "Servicios para negocios", en: "Services for businesses" })}
            </p>
            <div className="flex items-center gap-5">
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
