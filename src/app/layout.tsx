import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/lang-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ProfileDialogProvider } from "@/components/profile-dialog";
import { profile, socials } from "@/lib/content";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = "Roque J. Rivas — Desarrollador Full Stack";
const description =
  "Desarrollador full stack y docente en Buenos Aires. Backend con C# y .NET, frontend con React y Next.js, Clean Architecture, pruebas automatizadas e IA aplicada al desarrollo.";

export const metadata: Metadata = {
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
  openGraph: {
    type: "website",
    title,
    description,
    siteName: profile.name,
    locale: "es_AR",
    alternateLocale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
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
  sameAs: socials.map((s) => s.href),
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={geistMono.variable}
      suppressHydrationWarning
    >
      <head>
        {process.env.NODE_ENV === "production" && (
          <meta
            httpEquiv="Content-Security-Policy"
            content={contentSecurityPolicy}
          />
        )}
      </head>
      <body>
        <div className="grid-bg" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LangProvider>
          <ProfileDialogProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </ProfileDialogProvider>
        </LangProvider>
      </body>
    </html>
  );
}
