"use client";

import { useState } from "react";
import { useLang } from "@/components/lang-provider";
import { useRovingTabs } from "@/components/tabs";
import { decisions } from "@/lib/decisions";
import { GsapReveal } from "@/components/gsap-reveal";

type Token = { text: string; cls: string };

const KEYWORDS = new Set([
  "public", "private", "protected", "class", "static", "void", "var", "new",
  "return", "if", "else", "foreach", "while", "try", "catch", "throw", "async",
  "await", "this", "using", "namespace", "override", "readonly", "const", "null",
  "true", "false", "is", "not", "in", "out", "record", "get", "set", "string",
  "int", "decimal", "bool", "Guid", "Task", "List",
]);

function tokenize(code: string): Token[][] {
  return code.split("\n").map((line) => {
    const tokens: Token[] = [];
    const regex =
      /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([^\sA-Za-z0-9_]+)/g;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(line)) !== null) {
      if (m[1]) tokens.push({ text: m[1], cls: "text-muted italic" });
      else if (m[2]) tokens.push({ text: m[2], cls: "text-[#d6ffb0]" });
      else if (m[3]) tokens.push({ text: m[3], cls: "text-[#ff8fa0]" });
      else if (m[4]) {
        const w = m[4];
        const prev = tokens[tokens.length - 1]?.text?.trim();
        if (KEYWORDS.has(w)) tokens.push({ text: w, cls: "text-[#f6f1ff]" });
        else if (prev === ".") tokens.push({ text: w, cls: "text-[#c9a6e0]" });
        else if (/^[A-Z]/.test(w)) tokens.push({ text: w, cls: "text-[#ff5d78]" });
        else tokens.push({ text: w, cls: "text-fg/85" });
      } else if (m[5]) tokens.push({ text: m[5], cls: "" });
      else tokens.push({ text: m[6], cls: "text-muted/85" });
    }
    return tokens;
  });
}

export function ProblemSolving() {
  const { t } = useLang();
  const [activeId, setActiveId] = useState<string>(decisions[0].id);
  const active = decisions.find((d) => d.id === activeId) ?? decisions[0];
  const lines = tokenize(active.code ?? "");
  const { getTabProps, getPanelProps } = useRovingTabs<string>({
    ids: decisions.map((decision) => decision.id),
    activeId,
    onChange: setActiveId,
    idPrefix: "problems",
  });

  return (
    <section
      id="problems"
      className="mx-auto w-full max-w-[100rem] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mb-8 border-b border-line pb-4 sm:mb-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="border border-line-2 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-accent">
              03
            </span>
            <h2 className="display min-w-0 text-[1.35rem] sm:text-[2.3rem]">
              {t({ es: "Cómo resuelvo problemas", en: "How I solve problems" })}
            </h2>
          </div>
          <p className="max-w-md font-mono text-[0.74rem] leading-relaxed text-muted sm:text-right">
            {t({
              es: "Seis decisiones reales de mis proyectos: el problema, qué elegí, qué me costó y el código que lo demuestra.",
              en: "Six real decisions from my projects: the problem, what I chose, what it cost me, and the code that proves it.",
            })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
        {/* Lista de problemas */}
        <GsapReveal className="min-w-0">
          <div
            className="flex max-w-full gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label={t({ es: "Decisiones", en: "Decisions" })}
          >
            {decisions.map((item, index) => (
              <button
                key={item.id}
                type="button"
                {...getTabProps(item.id)}
                className={`w-[84vw] shrink-0 border-2 px-3 py-2.5 text-left transition-colors sm:w-[300px] lg:w-full ${
                  item.id === activeId
                    ? "border-accent bg-accent/10"
                    : "border-line-2 hover:border-fg/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[0.56rem] text-accent">
                    0{index + 1}
                  </span>
                  <span className="font-mono text-[0.56rem] tracking-wide text-muted uppercase">
                    {item.project}
                  </span>
                </div>
                <p className="mt-1 text-[0.78rem] leading-snug font-medium text-fg">
                  {t(item.problem)}
                </p>
              </button>
            ))}
          </div>
        </GsapReveal>

        {/* Detalle */}
        <GsapReveal className="min-w-0" delay={0.05}>
          <div {...getPanelProps()} className="panel-flat p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              {active.tags.map((tag) => (
                <span key={tag} className="tag-comic">
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="mt-4 text-[1.15rem] leading-tight font-semibold text-fg sm:text-[1.35rem]">
              {t(active.problem)}
            </h3>
            <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted">
              {t(active.context)}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="border-l-2 border-accent pl-3">
                <p className="font-mono text-[0.58rem] tracking-[0.14em] text-accent uppercase">
                  {t({ es: "Qué decidí", en: "What I decided" })}
                </p>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-fg/90">
                  {t(active.decision)}
                </p>
              </div>
              <div className="border-l-2 border-neon pl-3">
                <p className="font-mono text-[0.58rem] tracking-[0.14em] uppercase" style={{ color: "var(--color-neon)" }}>
                  {t({ es: "Qué me costó", en: "What it cost me" })}
                </p>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">
                  {t(active.tradeoff)}
                </p>
              </div>
            </div>

            {active.code && (
              <div className="mt-5 border border-line-2 bg-ink">
                <div className="flex items-center justify-between gap-3 border-b border-line-2 px-3 py-1.5">
                  <span className="truncate font-mono text-[0.6rem] text-muted">
                    {active.codeFile}
                  </span>
                  <span className="font-mono text-[0.56rem] tracking-wide text-accent uppercase">
                    {active.project}
                  </span>
                </div>
                <div className="max-h-[340px] overflow-auto" tabIndex={0}>
                  <pre className="w-max min-w-full p-3 font-mono text-[0.68rem] leading-[1.6]">
                    <code>
                      {lines.map((tokens, i) => (
                        <div key={i} className="flex">
                          <span className="mr-3 inline-block w-5 shrink-0 text-right text-muted select-none">
                            {i + 1}
                          </span>
                          <span className="whitespace-pre">
                            {tokens.map((tk, j) => (
                              <span key={j} className={tk.cls}>
                                {tk.text}
                              </span>
                            ))}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            )}

            <p className="mt-4 border-t border-line-2 pt-3 font-mono text-[0.68rem] leading-relaxed text-muted">
              <span className="text-accent">
                {t({ es: "Cómo lo verifiqué: ", en: "How I verified it: " })}
              </span>
              {t(active.evidence)}
            </p>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
