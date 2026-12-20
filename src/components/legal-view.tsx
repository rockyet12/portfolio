"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { profile, ui } from "@/lib/content";
import {
  legalDocs,
  legalNav,
  legalUpdatedAt,
  type LegalBlock,
  type LegalSlug,
} from "@/lib/legal";
import { LegalLinks } from "@/components/legal-links";
import { IconArrowRight, IconArrowUp } from "@/components/icons";

const waHref = `https://wa.me/${profile.phoneHref.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hola Roque, quería hacer una consulta."
)}`;

function renderBlock(block: LegalBlock, key: number, t: (value: { es: string; en: string }) => string) {
  switch (block.kind) {
    case "p":
      return <p key={key}>{t(block.text)}</p>;

    case "list":
      return (
        <ul
          key={key}
          className="ml-4 grid list-disc gap-1.5 marker:text-accent"
        >
          {block.items.map((item) => (
            <li key={item.es} className="pl-1">
              {t(item)}
            </li>
          ))}
        </ul>
      );

    case "note":
      return (
        <p
          key={key}
          className="border border-line bg-ink-2 px-4 py-3 font-mono text-[0.72rem] leading-relaxed text-muted"
        >
          {t(block.text)}
        </p>
      );

    case "links":
      return (
        <div key={key} className="grid gap-2">
          {block.intro && <p>{t(block.intro)}</p>}
          <ul className="grid gap-2">
            {block.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-fg transition-colors hover:text-accent"
                >
                  {t(item.label)}
                  <IconArrowRight width={11} height={11} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      );

    case "contact":
      return (
        <div
          key={key}
          className="border border-line bg-ink-2 px-4 py-4 text-[0.86rem]"
        >
          <p>{t(block.text)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.72rem]">
            <a
              href={`mailto:${profile.email}`}
              className="link-underline text-fg transition-colors hover:text-accent"
            >
              {profile.email}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-fg transition-colors hover:text-accent"
            >
              WhatsApp · {profile.phone}
              <IconArrowRight width={11} height={11} />
            </a>
          </div>
        </div>
      );
  }
}

export function LegalView({ slug }: { slug: LegalSlug }) {
  const { t, lang, toggle } = useLang();
  const doc = legalDocs[slug];

  return (
    <>
      <div
        id="top"
        className="mx-auto flex w-full max-w-[92rem] items-center justify-between gap-4 px-5 pt-6 sm:px-8 lg:px-12"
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
        <div className="flex items-center gap-3">
          <Link
            href="/servicios"
            className="font-mono text-[0.7rem] text-muted transition-colors hover:text-accent"
          >
            {t({ es: "Servicios", en: "Services" })}
          </Link>
          <button
            type="button"
            onClick={toggle}
            aria-label={t(ui.langToggleLabel)}
            className="border border-line-2 px-1.5 py-0.5 font-mono text-[0.62rem] tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
          >
            [{lang === "es" ? "ES" : "EN"}]
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[76rem] px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
        <p className="mono-xs">{t(doc.eyebrow)}</p>
        <h1 className="display mt-5 max-w-4xl text-[2.4rem] leading-[0.9] sm:text-[4rem]">
          {t(doc.title)}
        </h1>
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
          {t(doc.intro)}
        </p>
        <p className="mt-4 font-mono text-[0.68rem] text-muted/80">
          {t(legalUpdatedAt)}
        </p>

        <nav
          aria-label={t({ es: "Documentos legales", en: "Legal documents" })}
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-4"
        >
          {legalNav.map((item) => {
            const current = item.slug === slug;
            return (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                aria-current={current ? "page" : undefined}
                className={`font-mono text-[0.7rem] tracking-wide uppercase transition-colors ${
                  current
                    ? "text-accent"
                    : "text-muted hover:text-fg"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        <div className="mt-12 grid gap-12">
          {doc.sections.map((section, index) => {
            const headingId = `${doc.slug}-${index + 1}`;
            return (
              <section
                key={section.title.es}
                aria-labelledby={headingId}
                className="grid gap-4 border-b border-line pb-10 last:border-b-0 last:pb-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="border border-line-2 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2
                    id={headingId}
                    className="display text-[1.2rem] sm:text-[1.65rem]"
                  >
                    {t(section.title)}
                  </h2>
                </div>
                <div className="grid gap-3 text-[0.9rem] leading-relaxed text-muted">
                  {section.blocks.map((block, blockIndex) =>
                    renderBlock(block, blockIndex, t)
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[76rem] px-5 pb-12 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-t border-line pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[0.64rem] text-muted">
              © {new Date().getFullYear()} {profile.name} ·{" "}
              {t({ es: "Documentos legales", en: "Legal documents" })}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
