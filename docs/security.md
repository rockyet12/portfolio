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
- No hay secretos ni variables `NEXT_PUBLIC_*` en el repositorio. La única variable de
  compilación es `CUSTOM_DOMAIN` (configuración de `basePath`).
- Validación: nombre (2–80), negocio/rubro (1–120), contacto (email o teléfono de 8 a 15
  dígitos, máximo 120) y mensaje (1–1000). Los campos de una línea normalizan saltos de
  línea para no inyectar líneas falsas en el mensaje ni en el asunto del `mailto`.
- Los campos tienen `maxLength` y los errores se anuncian con `role="alert"` /
  `aria-invalid` / `aria-describedby`.
- El botón de WhatsApp usa un `<a>` temporal con `target="_blank"` y
  `rel="noopener noreferrer"` en lugar de `window.open(..., "noopener")`, que en algunos
  navegadores devuelve `null` aunque abra la pestaña y disparaba una navegación doble.

## Enlaces externos y contenido dinámico

- Todos los enlaces externos con `target="_blank"` del código llevan
  `rel="noopener noreferrer"`.
- No hay `innerHTML` con datos de usuario. El único `dangerouslySetInnerHTML` es el JSON-LD
  estático del layout (Schema.org Person).
- No se usa ninguna URL ingresada por el usuario como `href` de navegación: solo se
  codifican dentro del texto de WhatsApp o del `mailto`.
- Las tipografías de `next/font` se sirven desde el propio sitio; no hay pedidos en
  runtime a Google Fonts ni recursos externos incrustados.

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

## Sitemap y robots

No existían `robots.txt` ni `sitemap.xml` antes de esta revisión y no se agregaron. En un
proyecto de GitHub Pages publicado en `/portfolio`, un `robots.txt` dentro de ese
subdirectorio no es el archivo raíz que leen los buscadores para todo el origen; además,
la URL absoluta del sitemap depende de si se usa dominio propio (`CUSTOM_DOMAIN=true`).
Queda pendiente definir la URL canónica para generarlos con `app/robots.ts` y
`app/sitemap.ts`.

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
