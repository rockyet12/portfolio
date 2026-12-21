"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// CodeLab (tokenizador + fragmentos de código) se carga recién cuando la
// sección se acerca al viewport para aligerar el JS inicial de la home.
const CodeLab = dynamic(
  () => import("@/components/code-lab").then((mod) => mod.CodeLab),
  {
    ssr: false,
    loading: () => (
      <div
        id="lab"
        aria-hidden="true"
        className="mx-auto min-h-[65vh] w-full max-w-[92rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
      />
    ),
  }
);

const placeholderClass =
  "mx-auto min-h-[65vh] w-full max-w-[92rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12";

export function LazyCodeLab() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setShow(true), 0);
      return () => window.clearTimeout(timer);
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [show]);

  return (
    <div ref={ref}>
      {show ? (
        <CodeLab />
      ) : (
        <div id="lab" aria-hidden="true" className={placeholderClass} />
      )}
    </div>
  );
}
