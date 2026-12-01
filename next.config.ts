import type { NextConfig } from "next";

// Sitio servido desde un subdirectorio de GitHub Pages.
// Con un dominio propio se compila con CUSTOM_DOMAIN=true y no lleva basePath.
const isCustomDomain = process.env.CUSTOM_DOMAIN === "true";
const repo = "portfolio";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isCustomDomain ? undefined : `/${repo}`,
  assetPrefix: isCustomDomain ? undefined : `/${repo}/`,
};

export default nextConfig;
