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

El resultado queda en `out/`.

## Deploy

Cada push a `main` dispara `.github/workflows/deploy.yml`, que corre lint, typecheck, build, y publica en GitHub Pages.

## Estructura

```
src/
  app/            layout, página principal y /cv
  components/     secciones, hero, header, dialogs y laboratorio de código
  lib/
    content.ts    todo el texto bilingüe (ES/EN) y los datos del perfil
    code-samples.ts  fragmentos reales extraídos de los repositorios
docs/
  content-strategy.md  plan de contenido para Instagram y LinkedIn
  linkedin-post.md     texto listo para publicar
  getting-hired.md     cómo anunciar el portafolio y postularte con él
  custom-domain.md     cómo conectar un dominio propio
```

## Accesibilidad

El sitio pasa auditoría con axe-core: 0 violaciones, incluyendo contraste WCAG AA.

## Bilingüe

Todo el contenido vive en `src/lib/content.ts` como pares `{ es, en }`. El idioma se persiste en `localStorage` y se aplica con `LangProvider`.
