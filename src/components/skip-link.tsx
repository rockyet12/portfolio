"use client";

import { useLang } from "@/components/lang-provider";

export function SkipLink() {
  const { t } = useLang();

  return (
    <a href="#main-content" className="skip-link no-print">
      {t({ es: "Saltar al contenido", en: "Skip to content" })}
    </a>
  );
}
