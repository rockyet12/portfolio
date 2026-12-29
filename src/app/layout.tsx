import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/lang-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ProfileDialogProvider } from "@/components/profile-dialog";
import { SkipLink } from "@/components/skip-link";
import { profile, socials } from "@/lib/content";
import { OG_IMAGE, SITE_NAME, getSiteUrl, siteAsset, siteUrl } from "@/lib/seo";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Instrument Serif se usa en los números de las ilustraciones (--font-instrument).
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const title = "Roque J. Rivas — Desarrollador Full Stack";
const description =
  "Desarrollador full stack y docente en Buenos Aires. Backend con C# y .NET, frontend con React y Next.js, Clean Architecture, pruebas automatizadas e IA aplicada al desarrollo.";

export const metadata: Metadata = {
  metadataBase: new URL(new URL(getSiteUrl()).origin),
  title,
  description,
  applicationName: "Roque J. Rivas — Portfolio",
  authors: [{ name: profile.name, url: profile.github }],
  keywords: [
    "Roque Rivas",
    "rockyet12",
    "desarrollador full stack",
    "full stack developer",
    "junior developer",
    "C#",
    ".NET",
    "ASP.NET Core",
    "React",
    "Next.js",
    "TypeScript",
    "Clean Architecture",
    "DDD",
    "LLM",
    "IA",
    "Buenos Aires",
    "Argentina",
    "portafolio",
  ],
  creator: profile.name,
  alternates: {
    canonical: siteUrl("/"),
  },
  openGraph: {
    type: "website",
    url: siteUrl("/"),
    title,
    description,
    siteName: SITE_NAME,
    locale: "es_AR",
    alternateLocale: ["en_US"],
    images: [
      {
        url: siteAsset(OG_IMAGE.path),
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
        type: OG_IMAGE.type,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: siteAsset(OG_IMAGE.path), alt: OG_IMAGE.alt }],
  },
  robots: { index: true, follow: true },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: "#07060a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.handle,
  email: profile.email,
  jobTitle: "Desarrollador Full Stack & Docente",
  url: profile.github,
  sameAs: socials.filter((s) => s.key !== "games").map((s) => s.href),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressCountry: "AR",
  },
  knowsAbout: [
    "C#",
    ".NET",
    "ASP.NET Core",
    "Entity Framework Core",
    "Clean Architecture",
    "Domain-Driven Design",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Docker",
  ],
};

// CSP por <meta> para GitHub Pages, que no permite configurar headers.
// Next sirve los scripts y estilos del sitio desde el mismo origen y usa
// scripts inline para hidratar (self.__next_f), por eso 'unsafe-inline' es
// necesario. No se incluye en desarrollo (Turbopack usa eval y HMR).
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

// Fija el idioma guardado antes del primer pintado para que <html lang> y el
// texto no salten de español a inglés cuando la preferencia es EN.
const langInitScript = `(function(){try{var s=localStorage.getItem("portfolio-lang");var l=s==="es"||s==="en"?s:(navigator.language&&navigator.language.toLowerCase().indexOf("es")!==0?"en":"es");document.documentElement.lang=l;document.documentElement.dataset.lang=l;}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${geistMono.variable} ${GeistSans.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {process.env.NODE_ENV === "production" && (
          <meta
            httpEquiv="Content-Security-Policy"
            content={contentSecurityPolicy}
          />
        )}
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
      </head>
      <body>
        <div className="grid-bg" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LangProvider>
          <SkipLink />
          <ProfileDialogProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </ProfileDialogProvider>
        </LangProvider>
      </body>
    </html>
  );
}
