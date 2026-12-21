// Utilidades de rutas de assets públicos. `process.env.NEXT_PUBLIC_BASE_PATH`
// se reemplaza en build por next.config.ts ("" con dominio propio o "/portfolio").
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(pathname: string): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${BASE_PATH}${path}`;
}

export const CV_PDF_PATH = "/cv-roque-rivas.pdf";
export const cvPdfHref = withBasePath(CV_PDF_PATH);
