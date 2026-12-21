# Portafolio — Roque J. Rivas

Portafolio personal de un desarrollador full stack: proyectos reales, código real y disponibilidad declarada sin adornos.

**En vivo:** https://rockyet12.github.io/portfolio/

## Stack

- **Next.js 16** con App Router y exportación estática (`output: "export"`)
- **React 19** y **TypeScript**
- **Tailwind CSS 4**
- **GSAP** + **ScrollTrigger** para las animaciones de entrada
- **Lenis** para scroll suave
- **GitHub Pages** con GitHub Actions

## Cómo correrlo

```bash
npm install --include=dev
npm run dev
```

Abre http://localhost:3000.

> El flag `--include=dev` importa si tu entorno define `NODE_ENV=production`: sin él, npm omite las dependencias de desarrollo y Tailwind no compila.

## Build

```bash
npm run build                     # build para GitHub Pages (basePath /portfolio)
CUSTOM_DOMAIN=true npm run build  # build con dominio propio (sin basePath)
```

El resultado queda en `out/`. El export incluye `robots.txt`, `sitemap.xml`,
`og-image.png` (1200×630) y `cv-roque-rivas.pdf`.

La URL canónica de metadata, sitemap y robots se resuelve en `src/lib/seo.ts`:
`SITE_URL` si está definida; si no, con `CUSTOM_DOMAIN=true` se lee el archivo `CNAME`
(en el workflow de deploy, `CUSTOM_DOMAIN` se activa cuando existe `CNAME`); por defecto
se usa `https://rockyet12.github.io/portfolio`.

## SEO y metadata

Cada ruta (home, `/servicios`, `/servicios/[rubro]`, `/cv`, legales) define título,
descripción, `canonical`, `og:url`, `og:image`, Open Graph y tarjeta de Twitter con
`pageMetadata` de `src/lib/seo.ts`. `app/robots.ts` y `app/sitemap.ts` generan los
archivos estáticos en `out/`. No se declara `hreflang` porque ES/EN comparten URL y el
idioma se cambia en el cliente.

## Idioma

- Preferencia en `localStorage` (`portfolio-lang`), con detección inicial del navegador.
- Un script inline en `<head>` fija `<html lang>` antes del primer pintado y
  `LangProvider` sincroniza el estado con `useLayoutEffect` para evitar el flash de
  español cuando la preferencia es inglés.
- Toggle ES/EN en el header, `/servicios`, `/servicios/[rubro]`, `/cv` y legales.

## CV en PDF

- `public/cv-roque-rivas.pdf` es un PDF real del CV en español.
- `/cv` sigue disponible (bilingüe) con «Guardar como PDF» usando las reglas
  `@media print` de `globals.css`, que fuerzan tinta oscura sobre blanco, quitan fondos,
  sombras y decoraciones, ocultar `header`/`footer` con `.no-print` y evitan cortes de
  secciones con `break-inside: avoid`.
- El botón «Descargar CV (PDF)» apunta al PDF real.

## Notas de mantenimiento

- Repositorios privados: GiuCrew (`platform`), Gunter Bar y SportStyle
  (`Olimpiada-inet`) están marcados `private: true` en `content.ts`; sus tarjetas
  muestran «Pedir el código» por email en lugar de un link 404.
- WhatsApp: `profile.phoneHref` se mantiene en `+541137931152` tal como figura en el CV.
  Queda pendiente confirmar si es línea móvil: WhatsApp Argentina suele requerir el
  formato `54911...`. No se cambió sin confirmación.

## Deploy

Cada push a `main` dispara `.github/workflows/deploy.yml`, que corre lint, typecheck, build, y publica en GitHub Pages.

## Estructura

```
src/
  app/            layout, página principal, /cv, /servicios, legales, robots.ts y sitemap.ts
  components/     secciones, hero, header, dialogs, tabs accesibles y laboratorio de código
  lib/
    content.ts    todo el texto bilingüe (ES/EN) y los datos del perfil
    code-samples.ts  fragmentos reales extraídos de los repositorios
    seo.ts        metadataBase, canonical, Open Graph y Twitter por ruta
    site.ts       basePath para assets de /public (CV en PDF)
public/
  og-image.png    imagen Open Graph 1200×630
  cv-roque-rivas.pdf  CV real generado desde /cv
docs/
  content-strategy.md  plan de contenido para Instagram y LinkedIn
  linkedin-post.md     texto listo para publicar
  getting-hired.md     cómo anunciar el portafolio y postularte con él
  custom-domain.md     cómo conectar un dominio propio
  security.md          decisiones de seguridad, privacidad, SEO y PDF
```

## Accesibilidad

El sitio pasa auditoría con axe-core: 0 violaciones, incluyendo contraste WCAG AA.

- Skip-link global («Saltar al contenido») con foco visible.
- Un solo `<main id="main-content">` por página y `<header>`/`<footer>` en home,
  servicios, rubros y legales.
- Tabs con `role="tablist"/"tab"/"tabpanel"`, `aria-controls`, `aria-labelledby`,
  roving `tabindex` y navegación con flechas, Home y End en problemas, código y perfil.
- Diálogos devuelven el foco al abridor; menú móvil cierra con Escape, atrapa el foco y
  libera el `overflow` del body.

## Bilingüe

Todo el contenido vive en `src/lib/content.ts` como pares `{ es, en }`. El idioma se persiste en `localStorage` y se aplica con `LangProvider`. El hero, la consola de arranque, `/servicios` y `/servicios/[rubro]` están traducidos y tienen toggle ES/EN.
