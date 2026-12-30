"use client";

import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/components/lang-provider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const mono: CSSProperties = {
  fontFamily: "var(--font-geist-mono)",
  fontSize: 6.5,
  letterSpacing: "0.14em",
};

function ArtFrame({
  fig,
  caption,
  children,
}: {
  fig: string;
  caption?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const draws = Array.from(
        el.querySelectorAll<SVGGeometryElement>("[data-draw]")
      );
      draws.forEach((path) => {
        path.style.strokeDasharray = "1";
        path.style.strokeDashoffset = "1";
      });

      const trigger = { trigger: el, start: "top 92%", once: true };

      if (draws.length) {
        gsap.to(draws, {
          strokeDashoffset: 0,
          duration: 1.25,
          stagger: 0.06,
          ease: "power2.inOut",
          scrollTrigger: trigger,
        });
      }

      const pops = el.querySelectorAll("[data-pop]");
      if (pops.length) {
        gsap.from(pops, {
          opacity: 0,
          y: 6,
          duration: 0.8,
          stagger: 0.05,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: trigger,
        });
      }

      el.querySelectorAll("[data-spin]").forEach((node) => {
        gsap.to(node, {
          rotate: 360,
          duration: 18,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] overflow-hidden border border-line bg-ink-2 transition-colors duration-500 group-hover:border-line-2"
    >
      <svg
        viewBox="0 0 400 300"
        aria-hidden="true"
        className="absolute inset-0 block size-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id={`${uid}-grid`}
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M25 0H0V25"
              fill="none"
              stroke="#3a2b4d"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#${uid}-grid)`} opacity="0.55" />
        <g stroke="currentColor" strokeWidth={1} className="text-line-2">
          <path d="M14 14h7M14 14v7" />
          <path d="M386 14h-7M386 14v7" />
          <path d="M14 286h7M14 286v-7" />
          <path d="M386 286h-7M386 286v-7" />
        </g>
        <text
          x="376"
          y="30"
          textAnchor="end"
          className="fill-muted/70"
          style={{ ...mono, fontSize: 6 }}
        >
          {fig}
        </text>
        {children}
        {caption && (
          <text x="24" y="282" className="fill-muted/70" style={{ ...mono, fontSize: 6 }}>
            {caption}
          </text>
        )}
      </svg>
    </div>
  );
}

function useArtMotion(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const draws = Array.from(
        el.querySelectorAll<SVGGeometryElement>("[data-draw]")
      );
      draws.forEach((path) => {
        path.style.strokeDasharray = "1";
        path.style.strokeDashoffset = "1";
      });

      const trigger = { trigger: el, start: "top 94%", once: true };

      if (draws.length) {
        gsap.to(draws, {
          strokeDashoffset: 0,
          duration: 1.1,
          stagger: 0.05,
          ease: "power2.inOut",
          scrollTrigger: trigger,
        });
      }

      const pops = el.querySelectorAll("[data-pop]");
      if (pops.length) {
        gsap.from(pops, {
          opacity: 0,
          y: 5,
          duration: 0.7,
          stagger: 0.04,
          delay: 0.12,
          ease: "power2.out",
          scrollTrigger: trigger,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [ref]);
}

function Glyph({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useArtMotion(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative size-14 shrink-0 overflow-hidden border border-line bg-ink-2 text-fg transition-colors duration-500 group-hover:border-line-2 sm:size-16"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 block size-full">
        <g stroke="currentColor" strokeWidth={1} className="text-line-2">
          <path d="M7 7h4M7 7v4" />
          <path d="M93 7h-4M93 7v4" />
          <path d="M7 93h4M7 93v-4" />
          <path d="M93 93h-4M93 93v-4" />
        </g>
        {children}
      </svg>
    </div>
  );
}

function BackendGlyph() {
  return (
    <Glyph>
      <g data-pop>
        <rect x="22" y="22" width="56" height="16" rx="2" fill="#1a1026" stroke="currentColor" strokeWidth={1.1} className="text-fig/70" />
        <rect x="22" y="44" width="56" height="16" rx="2" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <rect x="22" y="66" width="56" height="16" rx="2" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <circle cx="31" cy="30" r="1.8" className="fill-fig" />
        <circle cx="31" cy="52" r="1.8" className="fill-muted/60" />
        <circle cx="31" cy="74" r="1.8" className="fill-muted/60" />
      </g>
      <path data-draw pathLength={1} d="M64 30h6M64 52h6M64 74h6" stroke="currentColor" strokeWidth={1.4} className="text-line-2" />
      <path data-draw pathLength={1} d="M78 78V34" stroke="currentColor" strokeWidth={1.2} strokeDasharray="3 3" className="text-fig/60" />
      <path d="M74 36l4-7 4 7z" className="fill-fig/80" data-pop />
    </Glyph>
  );
}

function FrontendGlyph() {
  return (
    <Glyph>
      <g data-pop>
        <rect x="18" y="22" width="64" height="56" rx="3" fill="#120b1b" stroke="currentColor" strokeWidth={1.2} className="text-line-2" />
        <path d="M18 36h64" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <circle cx="25" cy="29" r="1.5" className="fill-line-2" />
        <circle cx="31" cy="29" r="1.5" className="fill-line-2" />
        <rect x="24" y="43" width="26" height="10" rx="1" className="fill-fig/25" />
        <rect x="54" y="43" width="22" height="10" rx="1" className="fill-line-2" />
        <rect x="24" y="58" width="52" height="5" rx="1" className="fill-line-2" />
        <rect x="24" y="66" width="34" height="5" rx="1" className="fill-line-2" />
      </g>
    </Glyph>
  );
}

function LayeredGlyph() {
  return (
    <Glyph>
      <path data-draw pathLength={1} d="M50 20 L82 38 L50 56 L18 38 Z" fill="none" stroke="currentColor" strokeWidth={1.2} className="text-fig/70" />
      <path data-draw pathLength={1} d="M18 52 L50 70 L82 52" fill="none" stroke="currentColor" strokeWidth={1.1} className="text-line-2" />
      <path data-draw pathLength={1} d="M18 66 L50 84 L82 66" fill="none" stroke="currentColor" strokeWidth={1.1} className="text-line-2" />
      <g data-pop>
        <circle cx="50" cy="38" r="2.4" className="fill-fig" />
        <circle cx="50" cy="70" r="1.8" className="fill-muted/60" />
        <circle cx="50" cy="84" r="1.8" className="fill-muted/40" />
      </g>
    </Glyph>
  );
}

function DataGlyph() {
  return (
    <Glyph>
      <g data-pop>
        <path d="M28 32v44c0 4 10 7 22 7s22-3 22-7V32" fill="#120b1b" stroke="currentColor" strokeWidth={1.1} className="text-line-2" />
        <ellipse cx="50" cy="32" rx="22" ry="7" fill="#1a1026" stroke="currentColor" strokeWidth={1.2} className="text-fig/70" />
        <ellipse cx="50" cy="54" rx="22" ry="7" fill="none" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <circle cx="50" cy="32" r="2" className="fill-fig" />
      </g>
      <path data-draw pathLength={1} d="M50 32V83" stroke="currentColor" strokeWidth={1} strokeDasharray="2 4" className="text-fig/40" />
    </Glyph>
  );
}

function AiGlyph() {
  return (
    <Glyph>
      <g data-pop>
        <circle cx="50" cy="52" r="9" fill="#1a1026" stroke="currentColor" strokeWidth={1.3} className="text-fig/80" />
        <circle cx="50" cy="52" r="3" className="fill-fig" />
        {[
          [26, 28],
          [74, 28],
          [24, 72],
          [76, 72],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.4" fill="#1a1026" stroke="currentColor" strokeWidth={1.1} className="text-line-2" />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth={1} strokeDasharray="3 4" className="text-line-2">
        <path data-draw pathLength={1} d="M29 31 L43 46" />
        <path data-draw pathLength={1} d="M71 31 L57 46" />
        <path data-draw pathLength={1} d="M27 69 L43 58" />
        <path data-draw pathLength={1} d="M73 69 L57 58" />
      </g>
    </Glyph>
  );
}

function InfraGlyph() {
  return (
    <Glyph>
      <g data-pop>
        <rect x="20" y="26" width="60" height="48" rx="3" fill="#120b1b" stroke="currentColor" strokeWidth={1.1} className="text-line-2" />
        <path d="M30 42l7 7-7 7" fill="none" stroke="currentColor" strokeWidth={1.6} className="text-fig/80" />
        <path d="M46 58h14" stroke="currentColor" strokeWidth={1.6} className="text-fig/80" />
        <rect x="30" y="64" width="8" height="4" rx="1" className="fill-line-2" />
        <rect x="42" y="64" width="8" height="4" rx="1" className="fill-line-2" />
        <rect x="54" y="64" width="8" height="4" rx="1" className="fill-fig/50" />
      </g>
      <path data-draw pathLength={1} d="M20 84h60" stroke="currentColor" strokeWidth={1} strokeDasharray="2 3" className="text-line-2" />
    </Glyph>
  );
}

const stackGlyphs: Record<string, () => ReactNode> = {
  server: BackendGlyph,
  browser: FrontendGlyph,
  layers: LayeredGlyph,
  database: DataGlyph,
  spark: AiGlyph,
  terminal: InfraGlyph,
};

export function StackGlyph({ icon }: { icon: string }) {
  const GlyphArt = stackGlyphs[icon] ?? BackendGlyph;
  return <GlyphArt />;
}

function Thumb({
  fig,
  caption,
  children,
}: {
  fig: string;
  caption: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const hue = useId().replace(/:/g, "");
  useArtMotion(ref);

  return (
    <div
      ref={ref}
      className="relative aspect-[5/3] overflow-hidden border border-line bg-ink-2 transition-colors duration-500 group-hover/item:border-line-2"
    >
      <svg viewBox="0 0 400 240" aria-hidden="true" className="absolute inset-0 block size-full">
        <defs>
          <pattern id={`${hue}-g`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#3a2b4d" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#${hue}-g)`} opacity="0.5" />
        <g stroke="currentColor" strokeWidth={1} className="text-line-2">
          <path d="M10 10h6M10 10v6" />
          <path d="M390 10h-6M390 10v6" />
        </g>
        <text x="386" y="20" textAnchor="end" className="fill-muted/60" style={{ ...mono, fontSize: 6 }}>
          {fig}
        </text>
        {children}
        <text x="20" y="224" className="fill-muted/60" style={{ ...mono, fontSize: 6 }}>
          {caption}
        </text>
      </svg>
    </div>
  );
}

function Chip({
  x,
  y,
  w,
  label,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  accent?: boolean;
}) {
  return (
    <g data-pop>
      <rect
        x={x}
        y={y}
        width={w}
        height={28}
        rx={2}
        fill="#1a1026"
        stroke="currentColor"
        strokeWidth={1}
        className={accent ? "text-fig/80" : "text-line-2"}
      />
      <circle
        cx={x + 10}
        cy={y + 14}
        r={1.6}
        className={accent ? "fill-fig" : "fill-muted/60"}
      />
      <text
        x={x + 20}
        y={y + 17}
        className={accent ? "fill-fig" : "fill-muted"}
        style={{ ...mono, fontSize: 6 }}
      >
        {label}
      </text>
    </g>
  );
}

function GiusCrewArt() {
  const { t } = useLang();
  return (
    <ArtFrame
      fig="FIG. 01"
      caption={t({ es: "17 entidades · 840 tests", en: "17 entities · 840 tests" })}
    >
      <path
        data-draw
        pathLength={1}
        d="M200 112 L250 141 L250 199 L200 228 L150 199 L150 141 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        className="text-line-2 transition-colors duration-500 group-hover:text-fig/60"
      />
      <text
        x="200"
        y="160"
        textAnchor="middle"
        className="fill-fg"
        style={{ ...mono, fontSize: 10, letterSpacing: "0.16em" }}
      >
        ORDER
      </text>
      <text
        x="200"
        y="176"
        textAnchor="middle"
        className="fill-muted"
        style={{ ...mono, fontSize: 5.5 }}
      >
        AGGREGATE
      </text>
      <g data-pop>
        <circle cx="186" cy="192" r="1.5" className="fill-fig" />
        <circle cx="200" cy="192" r="1.5" className="fill-fig/60" />
        <circle cx="214" cy="192" r="1.5" className="fill-fig/30" />
      </g>

      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="3 4"
        className="text-line-2"
        data-pop
      >
        <path d="M150 152 L124 96" />
        <path d="M250 152 L276 96" />
        <path d="M150 188 L124 240" />
        <path d="M250 188 L276 240" />
      </g>
      <path
        d="M150 152 L124 96"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        className="text-fig/70"
        data-draw
        pathLength={1}
      />

      <Chip x={24} y={80} w={100} label="PAYMENT" accent />
      <Chip x={276} y={80} w={100} label="POINTS" />
      <Chip x={24} y={226} w={100} label="REFUND" />
      <Chip x={276} y={226} w={100} label="RECEIPT" />
    </ArtFrame>
  );
}

function GunterArt() {
  const { t } = useLang();
  return (
    <ArtFrame
      fig="FIG. 02"
      caption={t({ es: "cliente + vendedor · una API", en: "client + seller · one API" })}
    >
      <g data-pop>
        <rect
          x="24"
          y="64"
          width="172"
          height="158"
          rx="3"
          fill="#120b1b"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <path d="M24 86H196" className="text-line-2" stroke="currentColor" strokeWidth={1} />
        <circle cx="34" cy="75" r="1.5" className="fill-line-2" />
        <circle cx="40" cy="75" r="1.5" className="fill-line-2" />
        <circle cx="46" cy="75" r="1.5" className="fill-line-2" />
        <text x="58" y="78" className="fill-muted" style={mono}>
          CLIENTE
        </text>

        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={36 + i * 52}
            y={98}
            width={44}
            height={32}
            rx={2}
            fill="#23142d"
            stroke="currentColor"
            strokeWidth={1}
            className="text-line-2"
          />
        ))}
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={36 + i * 52}
            y={138}
            width={44}
            height={32}
            rx={2}
            fill="#23142d"
            stroke="currentColor"
            strokeWidth={1}
            className="text-line-2"
          />
        ))}
        <rect
          x="36"
          y="182"
          width="148"
          height="24"
          rx="2"
          fill="#23142d"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <text x="44" y="197" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          CART
        </text>
        <rect x="150" y="188" width="28" height="12" rx="2" className="fill-fig/90" />
      </g>

      <path
        d="M196 148 H210"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="3 3"
        className="text-fig/70"
        data-draw
        pathLength={1}
      />
      <text
        x="203"
        y="142"
        textAnchor="middle"
        className="fill-muted"
        style={{ ...mono, fontSize: 5 }}
      >
        API
      </text>

      <g data-pop>
        <rect
          x="212"
          y="108"
          width="164"
          height="126"
          rx="3"
          fill="#120b1b"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <path d="M212 130H376" className="text-line-2" stroke="currentColor" strokeWidth={1} />
        <circle cx="222" cy="119" r="1.5" className="fill-line-2" />
        <circle cx="228" cy="119" r="1.5" className="fill-line-2" />
        <text x="240" y="122" className="fill-muted" style={mono}>
          VENDEDOR
        </text>

        <path d="M226 214H364" className="text-line-2" stroke="currentColor" strokeWidth={1} />
        {[34, 22, 46, 58, 30, 40].map((h, i) => (
          <rect
            key={i}
            x={230 + i * 22}
            y={212 - h}
            width={11}
            height={h}
            rx="1"
            className={i === 3 ? "fill-fig/80" : "fill-line-2"}
          />
        ))}
      </g>
    </ArtFrame>
  );
}

function BlazorJwtArt() {
  const { t } = useLang();
  return (
    <ArtFrame
      fig="FIG. 03"
      caption={t({
        es: "rotación · detección de reuso",
        en: "rotation · reuse detection",
      })}
    >
      <g data-pop>
        <rect
          x="34"
          y="74"
          width="164"
          height="46"
          rx="3"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-fig/70"
        />
        <text x="46" y="92" className="fill-fg" style={{ ...mono, fontSize: 6.5 }}>
          ACCESS TOKEN
        </text>
        <text x="46" y="107" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          15 MIN · JWT
        </text>

        <rect
          x="34"
          y="176"
          width="164"
          height="46"
          rx="3"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <text x="46" y="194" className="fill-fg" style={{ ...mono, fontSize: 6.5 }}>
          REFRESH TOKEN
        </text>
        <text x="46" y="209" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          7D · SHA-256
        </text>
      </g>

      <path
        d="M116 120 V172"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="3 4"
        className="text-line-2"
        data-draw
        pathLength={1}
      />
      <path d="M111 168 L116 176 L121 168 Z" className="fill-muted/70" data-pop />
      <text x="126" y="148" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
        EXPIRA
      </text>

      <g data-pop className="text-fig/70">
        <path
          d="M292 104 A46 46 0 1 1 315 186"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          data-draw
          pathLength={1}
        />
        <path d="M308 192 L322 188 L315 178 Z" className="fill-fig" />
        <text
          x="292"
          y="156"
          textAnchor="middle"
          className="fill-muted"
          style={{ ...mono, fontSize: 5 }}
        >
          ROTATE
        </text>
      </g>

      <g data-pop>
        <rect
          x="34"
          y="238"
          width="164"
          height="22"
          rx="2"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <circle cx="46" cy="249" r="1.8" className="fill-warm" />
        <text x="54" y="252" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          {t({ es: "REUSO → REVOCAR", en: "REUSE → REVOKE" })}
        </text>
      </g>
    </ArtFrame>
  );
}

function AguaVidaArt() {
  const { t } = useLang();
  return (
    <ArtFrame
      fig="FIG. 04"
      caption={t({ es: "mapa · geo · fotos", en: "map · geo · photos" })}
    >
      <g stroke="currentColor" className="text-line-2" data-pop>
        <path d="M24 112 H376" strokeWidth={2} opacity={0.8} />
        <path d="M148 44 V268" strokeWidth={2} opacity={0.8} />
        <path d="M24 196 H376" strokeWidth={1} strokeDasharray="5 6" opacity={0.6} />
        <path d="M282 44 V268" strokeWidth={1} strokeDasharray="5 6" opacity={0.6} />
      </g>

      <path
        d="M118 140 Q176 118 232 108 T304 200"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 5"
        className="text-fig/60"
        data-draw
        pathLength={1}
      />

      <g data-pop>
        <path
          d="M118 118 c-8 0 -14 6 -14 14 c0 10 14 24 14 24 s14 -14 14 -24 c0 -8 -6 -14 -14 -14 z"
          className="fill-fig"
        />
        <path
          d="M232 84 c-7 0 -12 5 -12 12 c0 9 12 21 12 21 s12 -12 12 -21 c0 -7 -5 -12 -12 -12 z"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1.2}
          className="text-line-2"
        />
        <path
          d="M304 178 c-7 0 -12 5 -12 12 c0 9 12 21 12 21 s12 -12 12 -21 c0 -7 -5 -12 -12 -12 z"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1.2}
          className="text-line-2"
        />
        <circle cx="118" cy="132" r="3" fill="#07060a" />
        <circle cx="232" cy="96" r="3" fill="#07060a" />
        <circle cx="304" cy="190" r="3" fill="#07060a" />
      </g>

      <g data-pop>
        <g transform="rotate(5 330 70)">
          <rect
            x="292"
            y="46"
            width="74"
            height="50"
            rx="2"
            fill="#1a1026"
            stroke="currentColor"
            strokeWidth={1}
            className="text-line-2"
          />
          <path d="M296 88 L316 66 L328 80 L338 70 L350 88 Z" className="fill-line-2" />
          <circle cx="348" cy="60" r="3" className="fill-fig/50" />
        </g>
        <g transform="rotate(-4 326 130)">
          <rect
            x="300"
            y="112"
            width="60"
            height="42"
            rx="2"
            fill="#1a1026"
            stroke="currentColor"
            strokeWidth={1}
            className="text-line-2"
          />
          <path d="M304 146 L316 132 L324 140 L334 128 L356 146 Z" className="fill-line-2" />
        </g>
      </g>

      <g data-pop>
        <path
          d="M46 58 c-8 0 -14 6 -14 13 c0 10 14 23 14 23 s14 -13 14 -23 c0 -7 -6 -13 -14 -13 z"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          className="text-fig/70"
        />
        <path d="M46 66 v14" stroke="currentColor" className="text-fig/70" strokeWidth={1} />
      </g>
    </ArtFrame>
  );
}

function CocinaArt() {
  const { t } = useLang();
  return (
    <ArtFrame
      fig="FIG. 05"
      caption={t({
        es: "REST + GraphQL · mismo dominio",
        en: "REST + GraphQL · same domain",
      })}
    >
      <g data-pop>
        <text x="26" y="58" className="fill-muted" style={mono}>
          REST
        </text>
        <rect
          x="26"
          y="70"
          width="112"
          height="24"
          rx="2"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <text x="36" y="86" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          GET /recipes
        </text>
        <rect
          x="26"
          y="102"
          width="128"
          height="24"
          rx="2"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <text x="36" y="118" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          GET /recipes/&#123;id&#125;
        </text>
        <rect
          x="26"
          y="134"
          width="112"
          height="24"
          rx="2"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <text x="36" y="150" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          POST /recipes
        </text>
      </g>

      <g data-pop>
        <text x="376" y="58" textAnchor="end" className="fill-muted" style={mono}>
          GRAPHQL
        </text>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray="3 4"
          className="text-line-2"
        >
          <path d="M300 84 L336 118" />
          <path d="M336 118 L306 152" />
          <path d="M336 118 L360 146" />
          <path d="M306 152 L360 146" />
        </g>
        {[
          { cx: 300, cy: 84, label: "q" },
          { cx: 336, cy: 118, label: "Recipe" },
          { cx: 306, cy: 152, label: "Ingr." },
          { cx: 360, cy: 146, label: "Rev." },
        ].map((node) => (
          <g key={node.label}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="7"
              fill="#1a1026"
              stroke="currentColor"
              strokeWidth={1}
              className="text-line-2"
            />
            <circle cx={node.cx} cy={node.cy} r="2" className="fill-muted/70" />
            <text
              x={node.cx}
              y={node.cy - 12}
              textAnchor="middle"
              className="fill-muted"
              style={{ ...mono, fontSize: 4.5 }}
            >
              {node.label}
            </text>
          </g>
        ))}
      </g>

      <g data-pop>
        <rect
          x="176"
          y="70"
          width="48"
          height="24"
          rx="2"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <text
          x="200"
          y="85"
          textAnchor="middle"
          className="fill-muted"
          style={{ ...mono, fontSize: 5 }}
        >
          DTO
        </text>
        <path
          d="M200 94 V180"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray="3 4"
          className="text-line-2"
        />

        <ellipse cx="200" cy="196" rx="46" ry="12" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <path d="M154 196 V230" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <path d="M246 196 V230" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <path d="M154 230 a46 12 0 0 0 92 0" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <ellipse cx="200" cy="196" rx="46" ry="12" fill="none" stroke="currentColor" strokeWidth={1} className="text-fig/50" />
        <text
          x="200"
          y="216"
          textAnchor="middle"
          className="fill-muted"
          style={{ ...mono, fontSize: 5 }}
        >
          MYSQL
        </text>
      </g>
    </ArtFrame>
  );
}

function VuelosArt() {
  const { t } = useLang();
  const clip = useId().replace(/:/g, "");
  return (
    <ArtFrame
      fig="FIG. 06"
      caption={t({ es: "3 roles · JWT · ventas", en: "3 roles · JWT · sales" })}
    >
      <defs>
        <clipPath id={`${clip}-globe`}>
          <circle cx="168" cy="160" r="88" />
        </clipPath>
      </defs>

      <g data-pop>
        <circle
          cx="168"
          cy="160"
          r="88"
          fill="#120b1b"
          stroke="currentColor"
          strokeWidth={1.2}
          className="text-line-2"
        />
        <g clipPath={`url(#${clip}-globe)`} stroke="currentColor" className="text-line-2" fill="none">
          <path d="M80 126 H256" strokeWidth={1} strokeDasharray="3 5" />
          <path d="M80 194 H256" strokeWidth={1} strokeDasharray="3 5" />
          <ellipse cx="168" cy="160" rx="88" ry="30" strokeWidth={1} opacity={0.8} />
          <ellipse cx="168" cy="160" rx="88" ry="62" strokeWidth={1} opacity={0.5} />
          <ellipse cx="168" cy="160" rx="26" ry="88" strokeWidth={1} opacity={0.8} />
          <ellipse cx="168" cy="160" rx="60" ry="88" strokeWidth={1} opacity={0.5} />
        </g>
      </g>

      <path
        d="M98 120 Q168 46 246 112"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        className="text-fig/70"
        data-draw
        pathLength={1}
      />
      <path
        d="M110 206 Q186 262 268 198"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 5"
        className="text-line-2"
        data-draw
        pathLength={1}
      />
      <g data-pop transform="translate(236 92) rotate(-24)">
        <path d="M0 0 L18 6 L0 12 L4 6 Z" className="fill-fig" />
      </g>

      <g data-pop>
        <g transform="rotate(-6 324 236)">
          <rect
            x="282"
            y="214"
            width="88"
            height="44"
            rx="3"
            fill="#1a1026"
            stroke="currentColor"
            strokeWidth={1}
            className="text-line-2"
          />
          <path
            d="M306 216 V256"
            stroke="currentColor"
            strokeWidth={1}
            strokeDasharray="2 4"
            className="text-line-2"
          />
          <path
            d="M344 224 h14 M344 232 h14 M344 240 h8"
            stroke="currentColor"
            strokeWidth={2}
            className="text-line-2"
          />
          <text x="288" y="230" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
            BUE
          </text>
          <circle cx="296" cy="242" r="1.5" className="fill-fig" />
        </g>
      </g>
    </ArtFrame>
  );
}

function RepoLensArt() {
  const { t } = useLang();
  return (
    <ArtFrame
      fig="FIG. 00"
      caption={t({ es: "score 0–100 · 6 reglas", en: "score 0–100 · 6 rules" })}
    >
      <g data-pop>
        <path
          d="M72 196 A 96 96 0 0 1 264 196"
          fill="none"
          stroke="currentColor"
          strokeWidth={8}
          strokeLinecap="round"
          className="text-line-2"
        />
        <path
          d="M72 196 A 96 96 0 0 1 264 196"
          fill="none"
          stroke="currentColor"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray="301.6 301.6"
          strokeDashoffset="66"
          className="text-fig"
          data-draw
          pathLength={1}
        />
        <text
          x="168"
          y="176"
          textAnchor="middle"
          className="fill-fg"
          style={{ fontFamily: "var(--font-instrument)", fontSize: 44, letterSpacing: "-0.02em" }}
        >
          78
        </text>
        <text
          x="168"
          y="194"
          textAnchor="middle"
          className="fill-muted"
          style={{ ...mono, fontSize: 5.5 }}
        >
          {t({ es: "SOBRE 100", en: "OUT OF 100" })}
        </text>
      </g>

      <g data-pop>
        {[
          { y: 62, label: "TESTING", pct: 0.9 },
          { y: 82, label: "DOCS", pct: 0.75 },
          { y: 102, label: "CI", pct: 1 },
        ].map((row) => (
          <g key={row.label}>
            <text
              x="300"
              y={row.y}
              textAnchor="end"
              className="fill-muted"
              style={{ ...mono, fontSize: 4.6 }}
            >
              {row.label}
            </text>
            <rect x="308" y={row.y - 5} width="60" height="4" className="fill-line-2" />
            <rect
              x="308"
              y={row.y - 5}
              width={60 * row.pct}
              height="4"
              className="fill-fig/70"
            />
          </g>
        ))}
      </g>

      <g data-pop className="text-line-2">
        <rect x="300" y="132" width="68" height="58" rx="2" fill="#120b1b" stroke="currentColor" strokeWidth={1} />
        <text x="308" y="146" className="fill-muted" style={{ ...mono, fontSize: 4.6 }}>
          repolens
        </text>
        <path d="M308 154 h44 M308 162 h32 M308 170 h50" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <circle cx="312" cy="181" r="2" className="fill-fig" />
        <path d="M318 181 h30" stroke="currentColor" strokeWidth={1} className="text-fig/60" />
      </g>

      <g data-pop>
        <rect x="72" y="216" width="14" height="14" rx="1" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <path d="M76 223 l3 3 6-7" fill="none" stroke="currentColor" strokeWidth={1.4} className="text-fig" />
        <text x="94" y="226" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
          {t({ es: "DETERMINÍSTICO", en: "DETERMINISTIC" })}
        </text>
      </g>

      <path
        data-draw
        pathLength={1}
        d="M264 178 C 280 178, 288 170, 292 158"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="3 4"
        className="text-fig/50"
      />
    </ArtFrame>
  );
}

function JobHunterArt() {
  const { t } = useLang();

  const jobs = [
    { title: "SENIOR .NET", place: "REMOTE · LATAM", score: "92", verdict: "STRONG", accent: true },
    { title: "FULL STACK", place: "REMOTE · WORLDWIDE", score: "74", verdict: "GOOD", accent: false },
    { title: "REACT FRONTEND", place: "REMOTE · AMERICAS", score: "58", verdict: "STRETCH", accent: false },
  ];

  return (
    <ArtFrame
      fig="FIG. 12"
      caption={t({ es: "5 fuentes · score 0–100", en: "5 sources · score 0–100" })}
    >
      <text x="24" y="44" className="fill-muted/70" style={{ ...mono, fontSize: 5.5 }}>
        {t({ es: "OFERTAS REMOTAS", en: "REMOTE LISTINGS" })}
      </text>

      {jobs.map((job, index) => {
        const y = 58 + index * 48;
        return (
          <g key={job.title} data-pop>
            <rect
              x="24"
              y={y}
              width="252"
              height="40"
              rx="2"
              fill="#120b1b"
              stroke="currentColor"
              strokeWidth={1}
              className={job.accent ? "text-fig/60" : "text-line-2"}
            />
            <circle
              cx="46"
              cy={y + 20}
              r="13"
              fill="#1a1026"
              stroke="currentColor"
              strokeWidth={1}
              className={job.accent ? "text-fig" : "text-line-2"}
            />
            <text
              x="46"
              y={y + 24}
              textAnchor="middle"
              className={job.accent ? "fill-fig" : "fill-muted"}
              style={{ ...mono, fontSize: 7 }}
            >
              {job.score}
            </text>
            <text
              x="66"
              y={y + 18}
              className={job.accent ? "fill-fg" : "fill-muted"}
              style={{ ...mono, fontSize: 5.5 }}
            >
              {job.title}
            </text>
            <text x="66" y={y + 29} className="fill-muted/70" style={{ ...mono, fontSize: 4.2 }}>
              {job.place}
            </text>
            <rect
              x="222"
              y={y + 13}
              width="46"
              height="14"
              rx="1"
              fill="none"
              stroke="currentColor"
              strokeWidth={0.8}
              className={job.accent ? "text-fig/70" : "text-line-2"}
            />
            <text
              x="245"
              y={y + 22}
              textAnchor="middle"
              className={job.accent ? "fill-fig" : "fill-muted"}
              style={{ ...mono, fontSize: 3.6 }}
            >
              {job.verdict}
            </text>
          </g>
        );
      })}

      <g data-pop>
        <circle cx="330" cy="84" r="30" fill="none" stroke="currentColor" strokeWidth="5" className="text-line-2" />
        <path
          d="M330 54 A30 30 0 1 1 315.55 57.71"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          className="text-fig"
          data-draw
          pathLength={1}
        />
        <text
          x="330"
          y="91"
          textAnchor="middle"
          className="fill-fg"
          style={{ fontFamily: "var(--font-instrument)", fontSize: 28, letterSpacing: "-0.02em" }}
        >
          92
        </text>
        <text x="330" y="132" textAnchor="middle" className="fill-fig" style={{ ...mono, fontSize: 4.8 }}>
          STRONG FIT
        </text>
      </g>

      <g data-pop>
        <text x="300" y="156" className="fill-muted/70" style={{ ...mono, fontSize: 4.2 }}>
          {t({ es: "FUENTES", en: "SOURCES" })}
        </text>
        {["REMOTIVE", "JOBICY", "ARBEITNOW", "HIMALAYAS", "REMOTE OK"].map((source, index) => (
          <g key={source}>
            <rect
              x="300"
              y={166 + index * 15}
              width="5"
              height="5"
              rx="0.5"
              className={index === 0 ? "fill-fig" : "fill-line-2"}
            />
            <text
              x="311"
              y={171 + index * 15}
              className="fill-muted"
              style={{ ...mono, fontSize: 4.2 }}
            >
              {source}
            </text>
          </g>
        ))}
      </g>

      <g data-pop>
        <rect x="24" y="208" width="252" height="22" rx="2" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="36" y="222" className="fill-muted" style={{ ...mono, fontSize: 4.6 }}>
          REGION · LATAM · AMERICAS · WORLDWIDE
        </text>
        <rect x="24" y="238" width="252" height="22" rx="2" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="36" y="252" className="fill-muted" style={{ ...mono, fontSize: 4.6 }}>
          SQLITE · MD / HTML / JSON
        </text>
      </g>

      <path
        data-draw
        pathLength={1}
        d="M276 78 C 288 78, 292 84, 299 84"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="3 4"
        className="text-fig/50"
      />
    </ArtFrame>
  );
}

const projectArt: Record<string, () => ReactNode> = {
  jobhunter: JobHunterArt,
  repolens: RepoLensArt,
  "gius-crew": GiusCrewArt,
  "gunter-bar": GunterArt,
  "blazor-jwt": BlazorJwtArt,
  "agua-vida": AguaVidaArt,
  cocina: CocinaArt,
  "vuelos-tsukuyomi": VuelosArt,
};

export function ProjectArt({ slug }: { slug: string }) {
  const Art = projectArt[slug] ?? GiusCrewArt;
  return <Art />;
}

function OopDiagram() {
  const { t } = useLang();
  return (
    <ArtFrame fig="FIG. A" caption={t({ es: "herencia · override", en: "inheritance · override" })}>
      <g data-pop>
        <rect
          x="128"
          y="52"
          width="144"
          height="62"
          rx="3"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1.2}
          className="text-fig/60"
        />
        <text x="140" y="72" className="fill-fg" style={{ ...mono, fontSize: 7 }}>
          Producto
        </text>
        <path d="M140 78 h36" stroke="currentColor" strokeWidth={1} className="text-fig" />
        <text x="140" y="94" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          # id · nombre
        </text>
        <text x="140" y="106" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          + Precio()
        </text>
      </g>

      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        className="text-line-2"
      >
        <path data-draw pathLength={1} d="M76 182 V160 H200 V118" />
        <path data-draw pathLength={1} d="M200 182 V160" />
        <path data-draw pathLength={1} d="M324 182 V160 H200" />
      </g>
      <path d="M195 122 L200 112 L205 122 Z" className="fill-muted/80" data-pop />

      {[
        { x: 24, label: "Bebida", note: "+ Precio()" },
        { x: 148, label: "Plato", note: "override" },
        { x: 272, label: "Postre", note: "+ Precio()" },
      ].map((node, index) => (
        <g key={node.label} data-pop>
          <rect
            x={node.x}
            y={182}
            width={104}
            height={66}
            rx="3"
            fill="#1a1026"
            stroke="currentColor"
            strokeWidth={1}
            className={index === 1 ? "text-fig/70" : "text-line-2"}
          />
          <text
            x={node.x + 52}
            y={204}
            textAnchor="middle"
            className="fill-fg"
            style={{ ...mono, fontSize: 6.5 }}
          >
            {node.label}
          </text>
          <text
            x={node.x + 52}
            y={220}
            textAnchor="middle"
            className={index === 1 ? "fill-fig" : "fill-muted"}
            style={{ ...mono, fontSize: 5 }}
          >
            {node.note}
          </text>
          <path
            d={`M${node.x + 52} 226 h32`}
            stroke="currentColor"
            strokeWidth={1}
            className="text-line-2"
          />
        </g>
      ))}
    </ArtFrame>
  );
}

function RedesDiagram() {
  const { t } = useLang();
  return (
    <ArtFrame fig="FIG. B" caption={t({ es: "topología · ACL", en: "topology · ACL" })}>
      <g data-pop>
        <text x="300" y="46" textAnchor="middle" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
          INTERNET
        </text>
        <path
          d="M282 62 q10 -12 24 -8 q4 -12 20 -10 q18 2 16 14 q14 0 12 12 q-2 12 -16 12 h-40 q-16 0 -16 -10 z"
          fill="#120b1b"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray="3 4"
          className="text-line-2"
        />
      </g>

      <g data-pop>
        <rect
          x="164"
          y="86"
          width="88"
          height="32"
          rx="4"
          fill="#1a1026"
          stroke="currentColor"
          strokeWidth={1}
          className="text-line-2"
        />
        <path d="M176 86 L170 72 M240 86 L246 72" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <circle cx="170" cy="72" r="1.6" className="fill-fig" />
        <circle cx="246" cy="72" r="1.6" className="fill-muted/60" />
        <text
          x="208"
          y="104"
          textAnchor="middle"
          className="fill-fg"
          style={{ ...mono, fontSize: 6 }}
        >
          ROUTER
        </text>
      </g>

      <path
        d="M250 96 Q268 90 280 80"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="3 4"
        className="text-fig/70"
        data-draw
        pathLength={1}
      />

      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        className="text-line-2"
      >
        <path data-draw pathLength={1} d="M196 118 V140 H134 V160" />
        <path data-draw pathLength={1} d="M220 118 V140 H270 V160" />
        <path data-draw pathLength={1} d="M110 186 V210 H82 V226" />
        <path data-draw pathLength={1} d="M158 186 V210 H146 V226" />
        <path data-draw pathLength={1} d="M246 186 V210 H260 V226" />
        <path data-draw pathLength={1} d="M294 186 V210 H324 V226" />
      </g>

      {[92, 228].map((x, index) => (
        <g key={x} data-pop>
          <rect
            x={x}
            y={160}
            width={84}
            height={26}
            rx="3"
            fill="#1a1026"
            stroke="currentColor"
            strokeWidth={1}
            className={index === 1 ? "text-fig/60" : "text-line-2"}
          />
          <text
            x={x + 42}
            y={177}
            textAnchor="middle"
            className={index === 1 ? "fill-fig" : "fill-muted"}
            style={{ ...mono, fontSize: 5.5 }}
          >
            {`SW-${index + 1}`}
          </text>
        </g>
      ))}

      {[62, 126, 240, 304].map((x, index) => (
        <g key={x} data-pop>
          <rect
            x={x}
            y={226}
            width={40}
            height={26}
            rx="2"
            fill="#120b1b"
            stroke="currentColor"
            strokeWidth={1}
            className="text-line-2"
          />
          <rect
            x={x + 5}
            y={231}
            width={30}
            height={16}
            rx="1"
            className={index === 3 ? "fill-fig/25" : "fill-line-2"}
          />
          <path d={`M${x + 16} 252 h8`} stroke="currentColor" strokeWidth={1} className="text-line-2" />
        </g>
      ))}
    </ArtFrame>
  );
}

function MaterialDiagram() {
  const { t } = useLang();
  return (
    <ArtFrame fig="FIG. C" caption={t({ es: "material propio · PDF", en: "own materials · PDF" })}>
      <g data-pop>
        <g transform="rotate(-7 176 160)">
          <rect x="82" y="96" width="180" height="140" rx="3" fill="#0d0814" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        </g>
        <g transform="rotate(-3 176 160)">
          <rect x="88" y="88" width="180" height="140" rx="3" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        </g>
        <rect x="96" y="78" width="180" height="150" rx="3" fill="#1a1026" stroke="currentColor" strokeWidth={1.2} className="text-line-2" />
        <path d="M96 104 H276" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="108" y="96" className="fill-fg" style={{ ...mono, fontSize: 6 }}>
          CLASE 01
        </text>
        <path d="M108 116 h84" stroke="currentColor" strokeWidth={1.5} className="text-fig/70" />
        <path d="M108 130 h150 M108 140 h150 M108 150 h118 M108 160 h136" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <rect x="108" y="174" width="92" height="40" rx="2" fill="none" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <path d="M114 206 L132 188 L146 198 L160 184 L178 206" fill="none" stroke="currentColor" strokeWidth={1} className="text-fig/60" />
      </g>

      <g data-pop>
        <rect x="292" y="70" width="54" height="22" rx="2" fill="none" stroke="currentColor" strokeWidth={1} className="text-fig/70" />
        <text x="319" y="84" textAnchor="middle" className="fill-fig" style={{ ...mono, fontSize: 5.5 }}>
          PDF
        </text>
        <text
          x="319"
          y="182"
          textAnchor="middle"
          className="fill-fig"
          style={{
            fontFamily: "var(--font-instrument)",
            fontSize: 44,
            letterSpacing: "-0.02em",
          }}
        >
          120+
        </text>
        <text x="319" y="198" textAnchor="middle" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
          DOCS
        </text>
      </g>
    </ArtFrame>
  );
}

export type DiagramKind = "oop" | "redes" | "material";

const teachingArt: Record<DiagramKind, () => ReactNode> = {
  oop: OopDiagram,
  redes: RedesDiagram,
  material: MaterialDiagram,
};

export function TeachingDiagram({ kind }: { kind: DiagramKind }) {
  const Diagram = teachingArt[kind];
  return <Diagram />;
}

function TiendaArt() {
  const { t } = useLang();
  return (
    <Thumb fig="FIG. 07" caption={t({ es: "REST · Swagger · GraphQL", en: "REST · Swagger · GraphQL" })}>
      <g data-pop>
        <rect x="28" y="52" width="76" height="130" rx="2" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <rect x="38" y="62" width="56" height="30" rx="1" className="fill-line-2/60" />
        <path d="M38 130h56" stroke="currentColor" strokeWidth={1} className="text-fig/60" />
        <path d="M38 144h38M38 156h44" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <rect x="38" y="166" width="30" height="7" rx="1" className="fill-fig/60" />
        <circle cx="88" cy="168" r="2" className="fill-muted/60" />
      </g>

      <g data-pop>
        <rect x="128" y="60" width="112" height="116" rx="3" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <path d="M138 80h56" stroke="currentColor" strokeWidth={2} className="text-fig/70" />
        <path d="M138 96h84M138 108h72M138 120h84M138 132h60" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="138" y="72" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          SWAGGER
        </text>
        <rect x="138" y="146" width="84" height="16" rx="1" fill="none" stroke="currentColor" strokeWidth={1} className="text-fig/50" />
      </g>

      <g data-pop>
        <rect x="264" y="60" width="108" height="116" rx="3" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="274" y="72" className="fill-muted" style={{ ...mono, fontSize: 5.5 }}>
          GRAPHQL
        </text>
        <path d="M318 100 L344 116 L330 146 L300 146 L288 116 Z" fill="none" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        {[
          { cx: 318, cy: 100, label: "q" },
          { cx: 344, cy: 116, label: "P" },
          { cx: 330, cy: 146, label: "I" },
          { cx: 300, cy: 146, label: "R" },
          { cx: 288, cy: 116, label: "S" },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.cx} cy={n.cy} r="6" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-fig/50" />
            <circle cx={n.cx} cy={n.cy} r="1.8" className="fill-fig" />
          </g>
        ))}
      </g>

      <path data-draw pathLength={1} d="M104 118h24" stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" className="text-line-2" />
      <path data-draw pathLength={1} d="M240 118h48" stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" className="text-line-2" />
    </Thumb>
  );
}

function VidaAguaArt() {
  const { t } = useLang();
  return (
    <Thumb fig="FIG. 08" caption={t({ es: "Next.js · formulario", en: "Next.js · form" })}>
      <g data-pop>
        <rect x="24" y="46" width="196" height="148" rx="3" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="38" y="66" className="fill-fg" style={{ ...mono, fontSize: 6 }}>
          {t({ es: "REPORTE", en: "REPORT" })}
        </text>
        {[80, 104, 128].map((y) => (
          <g key={y}>
            <rect x="38" y={y} width="166" height="16" rx="1" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
            <path d={`M46 ${y + 11}h${y === 128 ? 40 : 66}`} stroke="currentColor" strokeWidth={1.4} className="text-muted/40" />
          </g>
        ))}
        <rect x="38" y="156" width="74" height="22" rx="1" fill="none" stroke="currentColor" strokeWidth={1.2} className="text-fig/60" />
        <path d="M50 167h50" stroke="currentColor" strokeWidth={1.4} className="text-fig/70" />
        <path d="M120 167h14" stroke="currentColor" strokeWidth={1} className="text-line-2" />
      </g>

      <g data-pop>
        <rect x="240" y="46" width="136" height="148" rx="3" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <path d="M240 120h136" stroke="currentColor" strokeWidth={1} strokeDasharray="4 5" className="text-line-2" />
        <path d="M308 46v148" stroke="currentColor" strokeWidth={1} strokeDasharray="4 5" className="text-line-2" />
        <path d="M268 150q40-62 84-30" fill="none" stroke="currentColor" strokeWidth={1.2} className="text-fig/60" data-draw pathLength={1} />
        <path d="M272 90c-6 0-10 4-10 9 0 7 10 17 10 17s10-10 10-17c0-5-4-9-10-9z" className="fill-fig" />
        <circle cx="272" cy="99" r="2.4" fill="#07060a" />
      </g>
    </Thumb>
  );
}

function InventarioArt() {
  const { t } = useLang();
  return (
    <Thumb fig="FIG. 09" caption={t({ es: "Domain · Application · Infra", en: "Domain · Application · Infra" })}>
      {[
        { y: 46, label: "PRESENTATION", accent: false },
        { y: 86, label: "APPLICATION", accent: false },
        { y: 126, label: "DOMAIN", accent: true },
        { y: 166, label: "INFRASTRUCTURE", accent: false },
      ].map((layer) => (
        <g key={layer.label} data-pop>
          <rect
            x="72"
            y={layer.y}
            width="256"
            height="30"
            rx="2"
            fill="#1a1026"
            stroke="currentColor"
            strokeWidth={1}
            className={layer.accent ? "text-fig/70" : "text-line-2"}
          />
          <text
            x="88"
            y={layer.y + 19}
            className={layer.accent ? "fill-fig" : "fill-muted"}
            style={{ ...mono, fontSize: 6 }}
          >
            {layer.label}
          </text>
          <circle cx="308" cy={layer.y + 15} r="1.8" className={layer.accent ? "fill-fig" : "fill-line-2"} />
        </g>
      ))}
      <path data-draw pathLength={1} d="M56 61V181" stroke="currentColor" strokeWidth={1} strokeDasharray="3 4" className="text-line-2" />
      <path data-draw pathLength={1} d="M344 61V181" stroke="currentColor" strokeWidth={1} strokeDasharray="3 4" className="text-fig/40" />
    </Thumb>
  );
}

function CssArt() {
  const { t } = useLang();
  return (
    <Thumb fig="FIG. 10" caption={t({ es: "CSS puro · keyframes", en: "pure CSS · keyframes" })}>
      <g data-pop>
        <path d="M60 200 Q160 20 320 150" fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="4 5" className="text-line-2" />
        <circle cx="60" cy="200" r="4" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <circle cx="320" cy="150" r="4" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        {[
          { x: 60, y: 200, label: "0%" },
          { x: 190, y: 92, label: "50%" },
          { x: 320, y: 150, label: "100%" },
        ].map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="9" fill="#1a1026" stroke="currentColor" strokeWidth={1.2} className="text-fig/60" />
            <circle cx={p.x} cy={p.y} r="3" className="fill-fig" />
            <text x={p.x} y={p.y - 16} textAnchor="middle" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
              {p.label}
            </text>
          </g>
        ))}
      </g>

      <g data-pop>
        <rect x="112" y="132" width="86" height="34" rx="2" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="122" y="146" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
          @keyframes
        </text>
        <path d="M122 156h52" stroke="currentColor" strokeWidth={1.4} className="text-fig/70" />
      </g>

      <g data-pop>
        <rect x="240" y="184" width="120" height="26" rx="2" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <rect x="248" y="192" width="34" height="10" rx="5" className="fill-fig/30" />
        <circle cx="276" cy="197" r="5" className="fill-fig" />
        <text x="292" y="201" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
          EASE
        </text>
      </g>
    </Thumb>
  );
}

function CineArt() {
  const { t } = useLang();
  return (
    <Thumb fig="FIG. 11" caption={t({ es: "2023 · primer proyecto", en: "2023 · first project" })}>
      <g data-pop>
        <rect x="92" y="46" width="216" height="148" rx="2" fill="#120b1b" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={i < 3 ? 96 : 290} y={54 + (i % 3) * 48} width="12" height="14" rx="1" className="fill-line-2" />
          </g>
        ))}
        <path d="M120 62h160" stroke="currentColor" strokeWidth={2} className="text-fig/70" />
        {[0, 1, 2, 3].map((i) => (
          <g key={`row-${i}`}>
            <rect x="120" y={80 + i * 26} width="46" height="16" rx="1" className="fill-line-2/50" />
            <rect x="174" y={80 + i * 26} width="106" height="16" rx="1" fill="none" stroke="currentColor" strokeWidth={0.9} className="text-line-2" />
            <path d={`M182 ${88 + i * 26}h${34 + i * 18}`} stroke="currentColor" strokeWidth={1} className="text-muted/40" />
          </g>
        ))}
      </g>

      <g data-pop>
        <ellipse cx="200" cy="208" rx="74" ry="10" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
        <text x="200" y="212" textAnchor="middle" className="fill-muted" style={{ ...mono, fontSize: 5 }}>
          SQL SERVER
        </text>
      </g>
      <path data-draw pathLength={1} d="M200 194v-8" stroke="currentColor" strokeWidth={1.2} className="text-fig/60" />
    </Thumb>
  );
}

function FlingRanchArt() {
  const { t } = useLang();
  return (
    <Thumb fig="FIG. 12" caption={t({ es: "Roblox · en desarrollo", en: "Roblox · in development" })}>
      <path data-draw pathLength={1} d="M56 188Q180 -20 330 188" fill="none" stroke="currentColor" strokeWidth={1.4} className="text-fig/70" />
      <path data-draw pathLength={1} d="M30 192h340" stroke="currentColor" strokeWidth={1} className="text-line-2" />
      <g data-pop>
        {[110, 165, 220, 275, 330].map((x) => (
          <path key={x} d={`M${x} 192v-8`} stroke="currentColor" strokeWidth={1.2} className="text-line-2" />
        ))}
        <path d="M44 192l12-18 12 18z" fill="#1a1026" stroke="currentColor" strokeWidth={1} className="text-line-2" />
      </g>
      <g data-pop>
        <path d="M176 72l-5-15 14 7M212 72l5-15-14 7" className="fill-fig" />
        <circle cx="194" cy="82" r="22" className="fill-fig" />
        <circle cx="187" cy="79" r="3" fill="#07060a" />
        <circle cx="202" cy="79" r="3" fill="#07060a" />
      </g>
    </Thumb>
  );
}

const otherArt: Record<string, () => ReactNode> = {
  "Rancho Salvaje": FlingRanchArt,
  "Tienda don Pedro": TiendaArt,
  "Vida Agua": VidaAguaArt,
  Inventario: InventarioArt,
  "css-animation": CssArt,
  "BD-cine": CineArt,
};

export function OtherProjectArt({ name }: { name: string }) {
  const Art = otherArt[name];
  return Art ? <Art /> : null;
}

function AvailabilityArt() {
  const { t } = useLang();
  const zones = ["GMT-8", "GMT-5", "GMT-3", "GMT+0", "GMT+2"];
  const rowHeight = 26;
  const top = 74;

  return (
    <div className="relative overflow-hidden border border-line bg-ink-2">
      <svg viewBox="0 0 400 260" aria-hidden="true" className="block w-full">
        <pattern id="avail-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke="#3a2b4d" strokeWidth="1" />
        </pattern>
        <rect width="400" height="260" fill="url(#avail-grid)" opacity="0.5" />
        <text x="24" y="34" className="fill-muted/70" style={mono}>
          {t({ es: "COBERTURA HORARIA", en: "TIME COVERAGE" })}
        </text>

        {[8, 12, 16, 20].map((hour, index) => (
          <g key={hour}>
            <path
              d={`M${96 + index * 66} 52V230`}
              stroke="currentColor"
              strokeWidth={1}
              strokeDasharray="2 4"
              className="text-line"
            />
            <text
              x={96 + index * 66}
              y={48}
              textAnchor="middle"
              className="fill-muted/50"
              style={{ ...mono, fontSize: 5.5 }}
            >
              {hour}:00
            </text>
          </g>
        ))}

        <rect x="196" y="52" width="132" height="182" className="fill-fig/[0.06]" />
        <path
          d="M196 52V234M328 52V234"
          stroke="currentColor"
          strokeWidth={1}
          className="text-fig/25"
          data-draw
          pathLength={1}
        />

        {zones.map((zone, index) => {
          const y = top + index * rowHeight;
          const isLocal = zone === "GMT-3";
          const bars = [
            { start: 96 + (index % 2) * 22, width: 96 },
            { start: 196, width: 132 },
          ];
          return (
            <g key={zone} data-pop>
              <text x="86" y={y + 10} textAnchor="end" className={isLocal ? "fill-fig" : "fill-muted"} style={{ ...mono, fontSize: 6 }}>
                {zone}
              </text>
              <rect x="96" y={y} width="264" height="14" rx="1" fill="none" stroke="currentColor" strokeWidth={0.8} className="text-line" />
              {isLocal ? (
                <rect x="196" y={y + 3} width="132" height="8" rx="1" className="fill-fig/70" />
              ) : (
                <>
                  <rect x={bars[0].start} y={y + 3} width={bars[0].width} height="8" rx="1" className="fill-muted/25" />
                  <rect x={bars[1].start} y={y + 3} width={bars[1].width} height="8" rx="1" className="fill-fig/35" />
                </>
              )}
            </g>
          );
        })}

        <text x="24" y="250" className="fill-muted/70" style={{ ...mono, fontSize: 5.5 }}>
          {t({ es: "FRANJA REMOTA · 14–22 HS (GMT-3)", en: "REMOTE WINDOW · 2–10 PM (GMT-3)" })}
        </text>
      </svg>
    </div>
  );
}

export function AvailabilityDiagram() {
  return <AvailabilityArt />;
}

