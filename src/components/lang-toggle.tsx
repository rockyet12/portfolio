"use client";

import { useLang } from "@/components/lang-provider";
import { ui } from "@/lib/content";

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, toggle, t } = useLang();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`[${lang.toUpperCase()}] ${t(ui.langToggleLabel)}`}
      className={`border border-line-2 px-1.5 py-0.5 font-mono text-[0.62rem] tracking-wider text-muted transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      [{lang === "es" ? "ES" : "EN"}]
    </button>
  );
}
