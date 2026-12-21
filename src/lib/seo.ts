import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";

export const SITE_NAME = "Roque J. Rivas";
export const GITHUB_PAGES_URL = "https://rockyet12.github.io/portfolio";

// Imagen OG real generada en public/og-image.png (1200x630).
export const OG_IMAGE = {
  path: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Roque J. Rivas — Desarrollador Full Stack",
  type: "image/png",
} as const;

function readCname(): string | null {
  try {
    const value = fs.readFileSync(path.join(process.cwd(), "CNAME"), "utf8").trim();
    return value || null;
  } catch {
    return null;
  }
}

// URL canónica del despliegue:
// - SITE_URL permite fijarla explícitamente (útil en CI o al migrar de hosting).
// - Con CUSTOM_DOMAIN=true se usa el dominio del archivo CNAME.
// - Por defecto, GitHub Pages en el subdirectorio /portfolio.
export function getSiteUrl(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  if (process.env.CUSTOM_DOMAIN === "true") {
    const cname = readCname();
    return cname ? `https://${cname}` : "https://rockyet12.github.io";
  }

  return GITHUB_PAGES_URL;
}

// URL absoluta de una ruta del sitio, respetando trailingSlash.
export function siteUrl(pathname = "/"): string {
  const base = getSiteUrl();
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (path === "/") return `${base}/`;
  return `${base}${path.endsWith("/") ? path : `${path}/`}`;
}

// URL absoluta de un archivo estático de /public (sin barra final).
export function siteAsset(pathname: string): string {
  const base = getSiteUrl();
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${path}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

// Metadata completa por ruta: canonical propio, Open Graph y Twitter con la
// imagen OG real. No se declara hreflang porque ES/EN comparten una única URL
// y el idioma se cambia en el cliente (no hay URLs alternas que indexar).
export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetadataInput): Metadata {
  const url = siteUrl(path);
  const image = siteAsset(OG_IMAGE.path);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "es_AR",
      alternateLocale: ["en_US"],
      images: [
        {
          url: image,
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
      images: [{ url: image, alt: OG_IMAGE.alt }],
    },
  };
}
