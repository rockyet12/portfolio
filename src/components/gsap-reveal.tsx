"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  stagger?: number;
  selector?: string;
  start?: string;
};

export function GsapReveal({
  children,
  className,
  y = 40,
  delay = 0,
  duration = 1,
  stagger = 0,
  selector,
  start = "top 88%",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = selector
      ? Array.from(el.querySelectorAll<HTMLElement>(selector))
      : [el];

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        delay,
        stagger,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [y, delay, duration, stagger, selector, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function GsapLines({
  lines,
  className,
  as: Tag = "span",
}: {
  lines: string[];
  className?: string;
  as?: "span" | "div";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = el.querySelectorAll<HTMLElement>("[data-line-inner]");

    const ctx = gsap.context(() => {
      gsap.from(items, {
        yPercent: 110,
        duration: 1.15,
        stagger: 0.09,
        ease: "expo.out",
        delay: 0.1,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={ref as never} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <span data-line-inner className="block will-change-transform">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
