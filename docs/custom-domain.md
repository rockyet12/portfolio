# Dominio propio para el portafolio

El sitio ya está publicado en `https://rockyet12.github.io/portfolio/`.
Esta guía lo pasa a un dominio propio sin romper nada, y se puede revertir.

El código ya está preparado: el workflow detecta un archivo `CNAME` y, si existe,
compila el sitio para servirse desde la raíz del dominio en vez del subdirectorio `/portfolio`.

---

## 1. Elegir y comprar el dominio

Dos caminos, según el presupuesto y el público.

| Opción | Dónde | Precio aproximado | Cuándo conviene |
|---|---|---|---|
| `.com.ar` | [nic.ar](https://nic.ar) | Muy económico en pesos, registro anual | Si apuntás a trabajos en Argentina |
| `.dev` | Cloudflare, Namecheap, Porkbun | ~12 USD/año | Estándar en la industria; requiere HTTPS (ya lo tenemos) |
| `.com` | Cloudflare, Namecheap, Porkbun | ~10-15 USD/año | Si el nombre está libre, es el más neutro |

Sugerencias que funcionan con tu nombre:

- `roquerivas.dev`
- `roquerivas.com.ar`
- `rockyet.dev` (coherente con tu usuario de GitHub)

**Importante:** `.dev` y `.app` están en la lista HSTS, así que el navegador exige HTTPS.
GitHub Pages lo emite solo, pero puede tardar unos minutos la primera vez.

Registradores que conviene usar y por qué:

- **Cloudflare Registrar**: vende a precio de costo, sin renovaciones sorpresa. Recomendado.
- **Porkbun** y **Namecheap**: buena interfaz, precios claros.
- Evitá los que regalan el primer año y cobran caro la renovación.

---

## 2. Configurar el DNS

Hay dos caminos según qué dominio compres.

### Caso A — dominio raíz (`roquerivas.dev`)

Se configuran cuatro registros `A` apuntando a GitHub Pages:

| Tipo | Nombre | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Y para que `www` también funcione:

| Tipo | Nombre | Valor |
|---|---|---|
| CNAME | `www` | `rockyet12.github.io` |

### Caso B — subdominio (`www.roquerivas.dev` o `portfolio.roquerivas.dev`)

Un solo registro:

| Tipo | Nombre | Valor |
|---|---|---|
| CNAME | `www` (o `portfolio`) | `rockyet12.github.io` |

> Si usás Cloudflare como DNS, poné el registro en modo **DNS only** (nube gris) al principio,
> para que GitHub pueda emitir el certificado. Después podés activar el proxy.

---

## 3. Decirle a GitHub cuál es el dominio

En el repositorio: **Settings → Pages → Custom domain**, escribir el dominio y guardar.
GitHub crea solo el archivo `CNAME` en la rama de publicación.

Como este repo publica con Actions, el workflow ya copia ese `CNAME` al artefacto,
así que el dominio se mantiene entre despliegues.

Alternativa manual: crear un archivo `CNAME` en la raíz del proyecto con una sola línea:

```
roquerivas.dev
```

Y hacer commit. El workflow lo detecta y compila con `CUSTOM_DOMAIN=true`.

---

## 4. Verificar que quedó bien

Esperá unos minutos (el DNS tarda en propagar) y comprobá:

```bash
# El dominio resuelve a GitHub Pages
curl -sI https://roquerivas.dev | head -3

# El sitio responde 200
curl -s -o /dev/null -w "%{http_code}\n" https://roquerivas.dev/

# HTTPS con certificado válido
curl -sI https://roquerivas.dev | grep -i "strict-transport"
```

En GitHub, **Settings → Pages** debe mostrar la tilde verde de "DNS check successful"
y "Enforce HTTPS" debe estar tildado.

Si el certificado no aparece, esperá: GitHub puede tardar hasta 24 horas la primera vez.
Mientras tanto, el sitio sigue funcionando en la URL de `github.io`.

---

## 5. Actualizar los enlaces

Cuando el dominio funcione, hay que reemplazar la URL en:

- [ ] LinkedIn: el campo "Sitio web" del perfil
- [ ] El CV en PDF (`/cv`)
- [ ] La firma de los mensajes de contacto
- [ ] `docs/content-strategy.md`
- [ ] El campo `profile.github` en `src/lib/content.ts` si querés que apunte al dominio

---

## 6. Cómo revertir

Si algo sale mal, se borra el archivo `CNAME` y se hace push. El workflow vuelve a
publicar en `/portfolio` automáticamente, sin tocar nada más.

---

## Estado actual del código

- `next.config.ts`: compila con `basePath` salvo que `CUSTOM_DOMAIN=true`; expone
  `NEXT_PUBLIC_BASE_PATH` para enlazar assets de `/public` (CV en PDF).
- `deploy.yml`: detecta `CNAME`, exporta `CUSTOM_DOMAIN`, y lo copia al artefacto.
- `src/lib/seo.ts`: la URL canónica sale de `SITE_URL`, si no del `CNAME` cuando
  `CUSTOM_DOMAIN=true`, y si no de `https://rockyet12.github.io/portfolio`. Con eso se
  generan `canonical`, `og:url`, `og:image`, `out/robots.txt` y `out/sitemap.xml`.
- Ambos caminos verificados: sin dominio los assets van a `/portfolio/...`;
  con dominio van a la raíz `/...`.

## Nota sobre otros hostings

Si en algún momento migrás a Vercel, Netlify o Cloudflare Pages, se usa el mismo
archivo `CNAME`-equivalente que ellos piden y **no** hace falta `basePath`, porque
esos servicios publican desde la raíz. El `next.config.ts` ya contempla el caso
con `CUSTOM_DOMAIN=true`.
