"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/components/lang-provider";
import { useRovingTabs } from "@/components/tabs";
import { codeSamples } from "@/lib/code-samples";
import { GsapReveal } from "@/components/gsap-reveal";
import { ui } from "@/lib/content";

type Token = { text: string; cls: string };

const KEYWORDS = new Set([
  "public", "private", "protected", "internal", "class", "static", "void", "var",
  "new", "return", "if", "else", "for", "foreach", "while", "try", "catch",
  "throw", "async", "await", "this", "base", "using", "namespace", "override",
  "readonly", "const", "null", "true", "false", "is", "not", "in", "out",
  "sealed", "record", "get", "set", "string", "int", "decimal", "bool", "Guid",
  "Task", "List", "IReadOnlyCollection", "DateTimeOffset", "DateTime",
]);

function tokenize(code: string): Token[][] {
  return code.split("\n").map((line) => {
    const tokens: Token[] = [];
    const regex =
      /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([^\sA-Za-z0-9_]+)/g;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(line)) !== null) {
      if (match[1]) tokens.push({ text: match[1], cls: "text-muted italic" });
      else if (match[2]) tokens.push({ text: match[2], cls: "text-[#d6ffb0]" });
      else if (match[3]) tokens.push({ text: match[3], cls: "text-[#ff8fa0]" });
      else if (match[4]) {
        const word = match[4];
        const prev = tokens[tokens.length - 1]?.text?.trim();
        if (KEYWORDS.has(word)) tokens.push({ text: word, cls: "text-[#f6f1ff]" });
        else if (prev === ".") tokens.push({ text: word, cls: "text-[#c9a6e0]" });
        else if (/^[A-Z]/.test(word)) tokens.push({ text: word, cls: "text-[#ff5d78]" });
        else tokens.push({ text: word, cls: "text-fg/85" });
      } else if (match[5]) tokens.push({ text: match[5], cls: "" });
      else tokens.push({ text: match[6], cls: "text-muted/60" });
    }
    return tokens;
  });
}

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const { t } = useLang();

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
      className="-my-2 -mr-1 inline-flex items-center px-2 py-2 font-mono text-[0.62rem] text-muted transition-colors hover:text-accent"
    >
      {copied ? t({ es: "copiado", en: "copied" }) : t({ es: "copiar", en: "copy" })}
    </button>
  );
}

export function CodeLab() {
  const { t } = useLang();
  const [activeId, setActiveId] = useState<string>(codeSamples[0].id);
  const active = codeSamples.find((s) => s.id === activeId) ?? codeSamples[0];
  const lines = useMemo(() => tokenize(active.code), [active.code]);
  const { getTabProps, getPanelProps } = useRovingTabs<string>({
    ids: codeSamples.map((sample) => sample.id),
    activeId,
    onChange: setActiveId,
    idPrefix: "code-lab",
  });

  return (
    <section id="lab" className="mx-auto w-full max-w-[92rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-baseline gap-5">
          <span className="font-mono text-[0.68rem] text-muted">06</span>
          <h2 className="display text-[2.2rem] sm:text-[3.1rem]">{t(ui.labLabel)}</h2>
        </div>
        <p className="max-w-xs text-[0.86rem] leading-relaxed text-muted sm:text-right">
          {t(ui.labIntro)}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-x-4 gap-y-6">
        <GsapReveal className="col-span-12 min-w-0 lg:col-span-3">
          <div
            className="flex max-w-full flex-wrap gap-x-5 gap-y-0 md:flex-col md:flex-nowrap md:overflow-visible md:pb-0"
            role="tablist"
            aria-label={t(ui.labLabel)}
          >
            {codeSamples.map((sample, index) => (
              <button
                key={sample.id}
                type="button"
                {...getTabProps(sample.id)}
                className={`group flex shrink-0 items-baseline gap-3 border-b border-line py-3 text-left transition-colors md:w-full ${
                  sample.id === activeId ? "text-fg" : "text-muted hover:text-fg/80"
                }`}
              >
                <span className="font-mono text-[0.58rem] text-muted">
                  0{index + 1}
                </span>
                <span className="text-[0.84rem] md:whitespace-normal">
                  {t(sample.title)}
                </span>
                <span
                  aria-hidden="true"
                  className={`ml-auto hidden h-px w-4 shrink-0 transition-all md:block ${
                    sample.id === activeId ? "bg-accent" : "bg-line-2"
                  }`}
                />
              </button>
            ))}
          </div>

          <p className="mt-6 hidden max-w-xs text-[0.8rem] leading-relaxed text-muted md:block">
            {t(active.subtitle)}
          </p>
        </GsapReveal>

        <GsapReveal className="col-span-12 min-w-0 lg:col-span-9" delay={0.06}>
          <div {...getPanelProps()} className="min-w-0 border border-line bg-ink-2">
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="size-1.5  bg-line-2" />
                <span className="size-1.5  bg-line-2" />
                <span className="size-1.5  bg-line-2" />
                <span className="ml-2 truncate font-mono text-[0.64rem] text-muted">
                  {active.file}
                </span>
              </div>
              <CopyButton code={active.code} />
            </div>

            <div className="relative">
              <div className="max-h-[540px] overflow-auto" tabIndex={0}>
                <pre className="w-max min-w-full p-4 font-mono text-[0.7rem] leading-[1.7] sm:p-5 sm:text-[0.74rem]">
                  <code>
                    {lines.map((tokens, i) => (
                      <div key={i} className="flex">
                        <span className="mr-4 inline-block w-6 shrink-0 select-none text-right text-muted">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">
                          {tokens.map((token, j) => (
                            <span key={j} className={token.cls}>
                              {token.text}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink-2 to-transparent"
              />
            </div>
          </div>

          <div className="mt-5 md:hidden">
            <p className="text-[0.84rem] leading-relaxed text-fg/85">
              {t(active.subtitle)}
            </p>
          </div>

          <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-3">
            {active.points.map((point) => (
              <li
                key={point.es}
                className="flex gap-2 text-[0.78rem] leading-relaxed text-muted"
              >
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                <span>{t(point)}</span>
              </li>
            ))}
          </ul>
        </GsapReveal>
      </div>
    </section>
  );
}
