"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { legalNav } from "@/lib/legal";

export function LegalLinks({ className }: { className?: string }) {
  const { t } = useLang();

  return (
    <nav
      aria-label={t({ es: "Documentos legales", en: "Legal documents" })}
      className={className}
    >
      {legalNav.map((item, index) => (
        <span key={item.slug} className="inline-flex items-center gap-4">
          {index > 0 && (
            <span aria-hidden="true" className="text-line-2">
              ·
            </span>
          )}
          <Link
            href={`/${item.slug}`}
            className="font-mono text-[0.64rem] text-muted transition-colors hover:text-accent"
          >
            {t(item.label)}
          </Link>
        </span>
      ))}
    </nav>
  );
}
