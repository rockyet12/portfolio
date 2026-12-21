import type { NextConfig } from "next";

// Sitio servido desde un subdirectorio de GitHub Pages.
// Con un dominio propio se compila con CUSTOM_DOMAIN=true y no lleva basePath.
const isCustomDomain = process.env.CUSTOM_DOMAIN === "true";
const repo = "portfolio";
const basePath = isCustomDomain ? "" : `/${repo}`;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  // Ruta pública para enlazar assets de /public (por ejemplo el CV en PDF)
  // desde componentes cliente sin duplicar la lógica de CUSTOM_DOMAIN.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
