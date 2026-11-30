import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/lang-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ProfileDialogProvider } from "@/components/profile-dialog";
import { profile, socials } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <body className="grain">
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
