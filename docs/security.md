# Seguridad y privacidad del sitio

Auditoría y decisiones tomadas sobre el portafolio estático (Next.js `output: "export"`,
servido en GitHub Pages con `basePath: /portfolio` salvo `CUSTOM_DOMAIN=true`).

## Flujo de datos del formulario

- `src/lib/lead-form.ts` no hace peticiones de red: arma el mensaje en el navegador y
  construye una URL de WhatsApp (`https://wa.me/<número>?text=...`) o un `mailto:` con
  `encodeURIComponent`.
- `src/components/lead-form.tsx` no envía nada a un backend; no hay API, base de datos ni
  almacenamiento de leads. El envío lo confirma la persona en WhatsApp o en su cliente de
  correo.
- No hay secretos ni variables de entorno privadas. Las variables de compilación son
  `CUSTOM_DOMAIN` (configura `basePath` y expone `NEXT_PUBLIC_BASE_PATH` para enlazar
  assets de `/public`, como el CV en PDF) y `SITE_URL` (opcional, fija la URL canónica de
  metadata, sitemap y robots; si no está, con `CUSTOM_DOMAIN=true` se lee `CNAME`).
- Validación: nombre (2–80), negocio/rubro (opcional; si se completa, hasta 120),
  contacto (email o teléfono de 8 a 15 dígitos, máximo 120) y mensaje (1–1000). Los campos
  de una línea normalizan saltos de línea para no inyectar líneas falsas en el mensaje ni
  en el asunto del `mailto`.
- Los campos tienen `maxLength` y los errores se anuncian con `role="alert"` /
  `aria-invalid` / `aria-describedby`.
- El botón de WhatsApp usa un `<a>` temporal con `target="_blank"` y
  `rel="noopener noreferrer"` en lugar de `window.open(..., "noopener")`, que en algunos
  navegadores devuelve `null` aunque abra la pestaña y disparaba una navegación doble.

## Enlaces externos y contenido dinámico

- Todos los enlaces externos con `target="_blank"` del código llevan
  `rel="noopener noreferrer"`.
- No hay `innerHTML` con datos de usuario. Los únicos `dangerouslySetInnerHTML` son dos
  constantes estáticas del layout: el JSON-LD (Schema.org Person) y el script inline que
  fija el idioma guardado antes del primer pintado.
- No se usa ninguna URL ingresada por el usuario como `href` de navegación: solo se
  codifican dentro del texto de WhatsApp o del `mailto`.
- Las tipografías de `next/font` y del paquete `geist` se sirven desde el propio sitio; no
  hay pedidos en runtime a Google Fonts ni recursos externos incrustados.
- Repositorios privados: GiuCrew (`rockyet12/platform`), Gunter Bar, SportStyle
  (`rockyet12/Olimpiada-inet`), BlazorJwtDemo y Cocina no enlazan a GitHub. La tarjeta
  muestra «Pedir el código» con un `mailto:` para evitar links 404.

## Cookies, almacenamiento y consentimiento

- El sitio no crea cookies ni usa analítica, píxeles, mapas, videos ni embeds de terceros.
- Solo guarda la preferencia de idioma en `localStorage` (`portfolio-lang`), y únicamente
  cuando la persona usa el botón ES/EN. No se envía al servidor.
- No se agregó banner de cookies porque no hay cookies opcionales que consentir. Las
  páginas `/privacidad`, `/cookies` y `/terminos` lo explican.

## Headers y CSP en GitHub Pages

GitHub Pages no permite configurar headers de respuesta personalizados, así que no se
pueden definir desde el repositorio `Content-Security-Policy`, `X-Content-Type-Options`,
`X-Frame-Options`, `Permissions-Policy` ni `Referrer-Policy` como headers HTTP.

Lo que sí se agregó desde el HTML:

- `<meta name="referrer" content="strict-origin-when-cross-origin">` vía Metadata API.
- `<meta http-equiv="Content-Security-Policy">` en el layout raíz, solo en producción:

  ```
  default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
  img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none';
  base-uri 'self'; form-action 'self'
  ```

  Se verificó que el export estático sigue generando y sirviendo el sitio con esta
  política: todos los chunks, fuentes y estilos son del mismo origen y los scripts inline
  de hidratación de Next (`self.__next_f`) están permitidos por `'unsafe-inline'`. No se
  incluye en desarrollo porque Turbopack/HMR usan `eval` y WebSocket.

Limitaciones conscientes de la CSP por `<meta>`:

- `'unsafe-inline'` en `script-src` es necesario por los scripts inline de Next; la CSP
  igual bloquea scripts, estilos, conexiones y objetos de orígenes externos.
- `frame-ancestors` se ignora cuando la CSP llega por `<meta>`, por lo que no se incluyó.
- No hay protección equivalente a `X-Content-Type-Options: nosniff`, `Permissions-Policy`
  ni HSTS configurable desde el repo; GitHub Pages sí sirve HTTPS.
- Si el sitio migra a un hosting con headers (Vercel, Netlify, Cloudflare Pages), conviene
  mover esta política a headers HTTP y sumar `frame-ancestors 'none'`,
  `X-Content-Type-Options: nosniff` y `Referrer-Policy`.

## SEO, sitemap y robots

- `src/lib/seo.ts` centraliza la URL canónica (`SITE_URL` > `CNAME` con
  `CUSTOM_DOMAIN=true` > `https://rockyet12.github.io/portfolio`) y genera metadata
  completa por ruta: `metadataBase`, `canonical`, `og:url`, `og:image`,
  `twitter:card`. La imagen OG real está en `public/og-image.png` (1200×630).
- `app/robots.txt` y `app/sitemap.xml` se prerenderizan en el export (`out/robots.txt`,
  `out/sitemap.xml`) con URLs absolutas acordes al modo de build. En GitHub Pages con
  `basePath /portfolio` quedan accesibles en `/portfolio/robots.txt` y
  `/portfolio/sitemap.xml`; con dominio propio quedan en la raíz.
- Limitación de GitHub Pages: los buscadores solo leen `robots.txt` en la raíz del
  origen (`https://rockyet12.github.io/robots.txt`), no en `/portfolio/robots.txt`. Si se
  quiere controlar ese archivo raíz hay que publicarlo en el repo de usuario
  `rockyet12.github.io` o pasar a dominio propio (`CNAME`); el `sitemap.xml` sí se puede
  enviar manualmente desde Search Console en `/portfolio/sitemap.xml`.
- No se declara `hreflang`: ES/EN comparten una única URL y el idioma se cambia en el
  cliente, así que no existen URLs alternas que indexar.

## CV en PDF

- `public/cv-roque-rivas.pdf` es un PDF real generado desde `/cv` con Chromium headless
  (`--print-to-pdf`, locale `es-AR`) usando las reglas `@media print` de `globals.css`.
  El CTA «Descargar CV (PDF)» apunta a ese archivo; `/cv` sigue disponible para verlo
  online o imprimirlo con el idioma elegido.
- Para regenerarlo: `npm run build`, servir `out/` bajo `/portfolio` y ejecutar
  `chrome-headless-shell --headless --no-sandbox --lang=es-AR --accept-lang=es-AR
  --no-pdf-header-footer --print-to-pdf=public/cv-roque-rivas.pdf
  http://127.0.0.1:<puerto>/portfolio/cv/`.

## Legal

Páginas nuevas (español/inglés, con el diseño del sitio):

- `/privacidad` — responsable, datos tratados, finalidades, terceros, conservación,
  derechos (Ley 25.326 / AAIP), menores, cambios y contacto.
- `/cookies` — sin cookies ni tracking; única preferencia `portfolio-lang` en
  `localStorage`; flujo del formulario y terceros; cómo borrar el almacenamiento.
- `/terminos` — objeto del sitio, presupuestos y alcance, diagnóstico inicial gratuito,
  uso, propiedad intelectual, enlaces de terceros, disponibilidad, datos y ley aplicable.

Los datos de contacto usados son los reales del perfil (`profile.email`, `profile.phone`,
`profile.phoneHref`). No se inventaron razón social, CUIT, domicilio ni correos.
