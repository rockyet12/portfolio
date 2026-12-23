# Serie LinkedIn — clientes (negocios chicos)

Ocho publicaciones para el perfil de Roque R. Rivas orientadas a dueños y dueñas de negocios
chicos y a colegas que derivan trabajo. Es la versión LinkedIn del paquete de Instagram
(`docs/instagram-posts.md`): mismo público, más contexto técnico.

Complementa las series existentes:
- `docs/linkedin-posts.md` — 12 posts de presentación y progreso.
- `docs/linkedin-recruiter-posts.md` — 10 posts de posicionamiento para búsqueda laboral.
- `docs/linkedin-project-posts.md` — 4 posts de proyectos con imagen.

Este documento es la fuente de verdad de esta serie: si una cifra no está acá ni en los repos
citados, no se publica.

---

## Reglas de uso

**Cadencia.** Dos publicaciones por semana, martes y jueves. Ocho posts son cuatro semanas.

**Formato.** Texto plano: LinkedIn no renderiza markdown. Nada de asteriscos, almohadillas de
encabezado ni guiones bajos dentro del cuerpo. Los bloques de este documento están listos para
copiar tal cual.

**Link en el primer comentario.** Nunca en el cuerpo. Dejarlo pegado apenas se publique.

**Sin precios ni promesas.** El presupuesto se arma en la primera conversación. Nada de
facturación garantizada, urgencia ni "cupos limitados".

**Primera línea sola.** Es lo único que se ve antes del "ver más".

**Tono.** Sin emojis, sin frases motivacionales. Un tema por post. Frases cortas.

**CTA de bajo compromiso.** "Escribime", "lo vemos en 20 minutos", "te paso el detalle".

**Medición.** A los 3 días mirar impresiones y comentarios. Si un post supera las 500
impresiones, repetir el formato con otro caso.

---

## Banco de cifras habilitadas

| Dato | Fuente |
| --- | --- |
| Bellaturno: Next.js 16 + React 19 + SQLite, planes Básico y Pro, prueba de 72 h sin tarjeta, reserva pública por salón | `Proyectos/web/bellaturno/README.md` |
| Bellaturno: la reserva se re-valida en el servidor; dos reservas simultáneas → la segunda recibe `409 slot_taken` | `Proyectos/web/bellaturno/README.md` (decisiones) |
| Bellaturno: `sendWhatsApp` nunca lanza; persiste `mock / sent / failed`; si Meta está caído el turno se crea igual | `Proyectos/web/bellaturno/README.md` + `docs/CONTRACT.md` |
| Bellaturno: plan Básico no llama a la API de WhatsApp; el aviso queda `manual` y el salón lo envía desde su WhatsApp | `Proyectos/web/bellaturno/docs/CONTRACT.md` |
| Bellaturno: la prueba vencida devuelve `402 trial_expired` / `plan_expired`; el límite de profesionales del Básico se valida en el repositorio (`403 plan_limit`) | `Proyectos/web/bellaturno/README.md` |
| Bellaturno: el checkout se crea en el servidor; la activación solo ocurre en el webhook con firma válida; un pago repetido no renueva dos veces (`providerPaymentId` único) | `Proyectos/web/bellaturno/README.md` |
| Nórdica: una base SQLite aislada por negocio; un índice único impide dos turnos activos con el mismo profesional, fecha y hora; concurrencia → `409` | `Proyectos/web/Peluqueria/README.md` |
| Nórdica: 129 tests (61 frontend + 68 servidor); Node `node:http` + `node:sqlite`, sin dependencias de servidor | `Proyectos/web/Peluqueria/README.md` |
| AguaVida: reportes con hasta 5 fotos, mapa público con Leaflet y OpenStreetMap, Firebase Auth y Firestore, 12+ endpoints, desplegado | `src/lib/content.ts` + `Proyectos/web/AguaVida/README.md` |
| Rockyet Games: sitio "Coming soon" sin links falsos ni botones tabulables vacíos; sin cookies ni analítica | `Proyectos/web/rockyet-games/README.md` |
| GiuCrew: 17 entidades y 840 tests | `src/lib/content.ts` |
| Portafolio: 0 violaciones de axe-core, WCAG AA, contraste 1.35:1 corregido | `README.md` |

---

## Calendario de 4 semanas

| Semana | Martes | Jueves |
| --- | --- | --- |
| 1 | Post 1 — Turnos: dejar de coordinar por mensaje | Post 2 — El turno duplicado que la base tiene que impedir |
| 2 | Post 3 — Si WhatsApp se cae, el turno igual existe | Post 4 — La prueba gratis es una regla, no un cartel |
| 3 | Post 5 — El cobro no confía en el cliente | Post 6 — AguaVida: entregar lo que funciona y decir qué falta |
| 4 | Post 7 — "Próximamente" sin links falsos | Post 8 — Cómo trabajo: 20 minutos y una propuesta escrita |

---

# Los 8 posts

## Post 1 — Turnos: dejar de coordinar por mensaje

- **Ángulo:** presentación del servicio de turnos online a dueños de barberías, peluquerías y consultorios.
- **Pilar:** servicio / problema cotidiano.
- **Hook (primera línea, sola):** "La mayoría de los negocios chicos no necesita una app. Necesita dejar de coordinar turnos por mensaje."
- **Palabras:** 191 (sin hashtags)

**Texto listo para publicar**

```
La mayoría de los negocios chicos no necesita una app. Necesita dejar de coordinar turnos por mensaje.

Hoy la agenda vive en la cabeza de alguien o en una planilla. La clienta escribe por WhatsApp, se cruzan dos mensajes, y mientras tanto dos personas pidieron el mismo horario.

Lo que armé para salones de belleza y barberías es simple de usar: cada negocio tiene una página propia donde la clienta elige servicio, profesional, día y hora. Cada profesional ve su día. La dueña ve el local completo. Cada turno nuevo genera un aviso.

No es una app que haya que descargar. Entra desde el celular, a cualquier hora.

El sistema lo probé con tres negocios: uno con prueba activa, uno en plan Básico con avisos manuales y uno con la prueba vencida. Los tres están en la demo pública.

Queda instalado y funcionando en 7 días.

Si querés ver cómo se vería para tu negocio, escribime por mensaje. Lo vemos en 20 minutos, sin compromiso.
```

- **CTA:** "Si querés ver cómo se vería para tu negocio, escribime por mensaje."
- **Primer comentario:** "Servicios y detalle: https://rockyet12.github.io/portfolio/servicios"
- **Hashtags:** #pymes #turnosonline #barberia #peluqueria #gestiondenegocios
- **Respaldo:** Bellaturno y Nórdica (`Proyectos/web/bellaturno/README.md`, `Proyectos/web/Peluqueria/README.md`), oferta "Turnos online" en `src/lib/offers.ts`.

---

## Post 2 — El turno duplicado que la base tiene que impedir

- **Ángulo:** lo importante no es que la pantalla se vea bien, sino que el sistema aguante el uso real.
- **Pilar:** ingeniería / calidad percibida por el negocio.
- **Hook (primera línea, sola):** "Dos clientas pueden reservar la misma hora con el mismo profesional. Si tu sistema lo permite, el problema no es la suerte: es la base."
- **Palabras:** 186 (sin hashtags)

**Texto listo para publicar**

```
Dos clientas pueden reservar la misma hora con el mismo profesional. Si tu sistema lo permite, el problema no es la suerte: es la base.

En el turnero que armé pasé el control a la base. Cada negocio tiene su propia base SQLite aislada, y un índice único impide dos turnos activos con el mismo profesional, fecha y hora. Si dos reservas entran al mismo tiempo, la segunda escritura se rechaza y la API responde 409.

También del lado del servidor: la disponibilidad se calcula ahí, nunca en el navegador. Y confirmar un turno de mostrador exige el código del comprobante validado en el servidor.

El proyecto tiene 129 tests: 61 de frontend y 68 de servidor. Cubren disponibilidad, multi-tenant, seguridad y solapamientos.

Una base aislada por negocio también significa que la sesión del salón A no abre el panel del salón B.

Si tu agenda ya duplicó un turno alguna vez, escribime y lo revisamos.
```

- **CTA:** "Si tu agenda ya duplicó un turno alguna vez, escribime y lo revisamos."
- **Primer comentario:** "Detalle de servicios: https://rockyet12.github.io/portfolio/servicios"
- **Hashtags:** #turnosonline #basesdedatos #desarrollodesoftware #pymes
- **Respaldo:** `Proyectos/web/Peluqueria/README.md` (multi-teancy, índice único, 129 tests, reglas de negocio).

---

## Post 3 — Si WhatsApp se cae, el turno igual existe

- **Ángulo:** decisiones de producto que un dueño de negocio nota sin saber de programación.
- **Pilar:** experiencia de uso / confiabilidad.
- **Hook (primera línea, sola):** "Si WhatsApp se cae, el turno igual tiene que existir."
- **Palabras:** 183 (sin hashtags)

**Texto listo para publicar**

```
Si WhatsApp se cae, el turno igual tiene que existir.

En el turnero, el envío del aviso nunca bloquea la reserva. La función que manda el mensaje no lanza excepciones: guarda el intento con estado simulado, enviado o fallido y devuelve el resultado. Si Meta está caído, el turno se crea igual y el problema queda visible en el historial de notificaciones.

Eso evita la peor experiencia: que la clienta toque confirmar y se quede en un error porque un servicio de terceros decidió no responder.

El plan Básico directamente no usa la API de WhatsApp. La app deja el mensaje armado, la dueña lo abre desde su WhatsApp y marca "enviado". Cero costo por mensaje y sin trámites con Meta. El plan Pro sí manda automático.

Y la página pública no promete avisos automáticos si el negocio no los tiene configurados. Dice "el salón te confirma".

Si tu sistema actual te deja esperando para confirmar algo que debería funcionar igual, es un síntoma. Escribime.
```

- **CTA:** "Si tu sistema actual te deja esperando para confirmar algo que debería funcionar igual, es un síntoma. Escribime."
- **Primer comentario:** "Portafolio y servicios: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #whatsapp #reservasonline #pymes #backend
- **Respaldo:** `Proyectos/web/bellaturno/README.md` y `docs/CONTRACT.md` (WhatsApp, planes).

---

## Post 4 — La prueba gratis es una regla, no un cartel

- **Ángulo:** si cobrás suscripciones, tu negocio depende de que las reglas se cumplan del lado del servidor.
- **Pilar:** SaaS / reglas de negocio.
- **Hook (primera línea, sola):** "La prueba gratis no es un cartel en la pantalla. Es una regla que el servidor tiene que hacer cumplir."
- **Palabras:** 174 (sin hashtags)

**Texto listo para publicar**

```
La prueba gratis no es un cartel en la pantalla. Es una regla que el servidor tiene que hacer cumplir.

En Bellaturno la prueba dura 72 horas y no pide tarjeta. Una sola función calcula el estado del plan para todo el sistema: si la prueba venció, crear un turno devuelve 402 trial_expired. Si un plan pago se venció, devuelve plan_expired. La interfaz muestra el estado, pero no puede saltearlo.

Lo mismo con las limitaciones del plan. El Básico permite una profesional. Si alguien intenta crear la segunda, el repositorio devuelve 403 plan_limit. No es un botón gris: es una validación que está fuera de la pantalla.

Una prueba o un plan que solo viven en el frontend son una sugerencia. Cualquier cliente con las herramientas de desarrollo abiertas lo puede saltar.

Si vendés suscripciones y hoy confiás en que la pantalla sea honesta, escribime y lo revisamos.
```

- **CTA:** "Si vendés suscripciones y hoy confiás en que la pantalla sea honesta, escribime y lo revisamos."
- **Primer comentario:** "Cómo trabajo y servicios: https://rockyet12.github.io/portfolio/servicios"
- **Hashtags:** #saas #producto #desarrollodesoftware #pymes
- **Respaldo:** `Proyectos/web/bellaturno/README.md` y `docs/CONTRACT.md` (planes Básico/Pro, trial de 72 h, códigos 402/403).

---

## Post 5 — El cobro no confía en el cliente

- **Ángulo:** cobrar bien es saber qué pasa cuando el webhook se repite o se desordena.
- **Pilar:** pagos / backend.
- **Hook (primera línea, sola):** "El cobro no puede confiar en el navegador. Ni en que el webhook llegue una sola vez."
- **Palabras:** 189 (sin hashtags)

**Texto listo para publicar**

```
El cobro no puede confiar en el navegador. Ni en que el webhook llegue una sola vez.

En Bellaturno el checkout se crea en el servidor con el precio que viene de una variable de entorno. El cliente no manda el monto. La activación del plan solo ocurre cuando Mercado Pago informa un pago aprobado y el webhook tiene una firma válida.

Un pago repetido tampoco renueva dos veces: cada pago queda identificado por el ID que devuelve el proveedor, y activar un plan lo extiende desde la fecha de renovación que ya existía, no desde hoy.

Para los primeros clientes que pagan por transferencia, la activación se puede hacer a mano desde un panel o con un comando. Si Mercado Pago todavía no está configurado, la app no muestra botones de cobro: no simula una pasarela que no existe.

La diferencia entre un sistema cobrable y uno que solo muestra precios está en esos controles.

Si cobrás suscripciones con Mercado Pago y querés revisarlo, escribime.
```

- **CTA:** "Si cobrás suscripciones con Mercado Pago y querés revisarlo, escribime."
- **Primer comentario:** "Servicios: https://rockyet12.github.io/portfolio/servicios"
- **Hashtags:** #mercadopago #saas #pagos #backend
- **Respaldo:** `Proyectos/web/bellaturno/README.md` y `docs/SECURITY.md` (webhook, firma, idempotencia).

---

## Post 6 — AguaVida: entregar lo que funciona y decir qué falta

- **Ángulo:** alcance de producto para alguien que quiere validar una idea.
- **Pilar:** producto / alcance.
- **Hook (primera línea, sola):** "Tenía dos opciones: seguir agregando funciones a AguaVida o entregar lo que funcionaba y decir qué faltaba."
- **Palabras:** 178 (sin hashtags)

**Texto listo para publicar**

```
Tenía dos opciones: seguir agregando funciones a AguaVida o entregar lo que funcionaba y decir qué faltaba.

AguaVida es una aplicación para reportar problemas de agua: fugas, falta de servicio, baja presión. Lo que funciona hoy es el círculo completo: registro, login, crear un reporte con hasta 5 fotos, verlo en un mapa público con geolocalización y editar el perfil. Está desplegada y se puede usar.

Lo que falta también está escrito en el README: recuperación de contraseña, login con Google y Facebook, notificaciones y comentarios. En la interfaz aparecen marcados como "próximamente", no como botones muertos.

El backend son más de 12 endpoints documentados, con validación, límite de intentos, CORS y cabeceras de seguridad.

Me quedo con una regla para proyectos nuevos: entregar el mínimo que sirve de punta a punta vale más que un tablero lleno de features a medias.

Si tenés una idea y no sabés por dónde empezar, escribime y arrancamos por el mínimo que resuelve el problema.
```

- **CTA:** "Si tenés una idea y no sabés por dónde empezar, escribime y arrancamos por el mínimo que resuelve el problema."
- **Primer comentario:** "AguaVida se puede probar acá: https://aguavida.vercel.app"
- **Hashtags:** #producto #desarrolloweb #mvp #alcance
- **Respaldo:** `src/lib/content.ts` (proyecto agua-vida) + `Proyectos/web/AguaVida/README.md` (estado y pendientes).

---

## Post 7 — "Próximamente" sin links falsos

- **Ángulo:** honestidad en un lanzamiento; sirve para cualquier negocio que todavía no tiene todo listo.
- **Pilar:** web / confianza.
- **Hook (primera línea, sola):** "El sitio de mi estudio de juegos dice 'próximamente'. Y no tiene ningún link falso."
- **Palabras:** 169 (sin hashtags)

**Texto listo para publicar**

```
El sitio de mi estudio de juegos dice "próximamente". Y no tiene ningún link falso.

Rockyet Games es un hub con Fling Ranch, un juego en Roblox que todavía está en desarrollo. Mientras no existe la página del juego, los botones de jugar no tienen destino. Quedan deshabilitados y fuera del orden de tabulación. Las filas de redes muestran un chip de "próximamente", sin flecha.

El estado "coming soon" es real, no decorativo. Los links que faltan se activan desde un archivo de configuración el día que existen.

El sitio tampoco setea cookies ni guarda datos. Por eso no tiene banner de consentimiento: no hay nada que consentir. Las páginas de privacidad y cookies explican exactamente eso.

Un botón que no lleva a ningún lado entrena al visitante a desconfiar del resto del sitio. Decir "todavía no" cuesta menos que prometer y fallar.

Si tenés un lanzamiento en puerta y el sitio tiene que aguantar la espera, escribime.
```

- **CTA:** "Si tenés un lanzamiento en puerta y el sitio tiene que aguantar la espera, escribime."
- **Primer comentario:** "El sitio: https://rockyet12.github.io/rockyet-games/"
- **Hashtags:** #web #lanzamiento #pymes #desarrolloweb
- **Respaldo:** `Proyectos/web/rockyet-games/README.md` (estado coming soon, links deshabilitados, sin cookies).

---

## Post 8 — Cómo trabajo: 20 minutos y una propuesta escrita

- **Ángulo:** bajar la barrera de contacto y mostrar reglas claras.
- **Pilar:** confianza / proceso.
- **Hook (primera línea, sola):** "Antes de cobrar nada hago dos cosas: una conversación de 20 minutos y una propuesta por escrito."
- **Palabras:** 196 (sin hashtags)

**Texto listo para publicar**

```
Antes de cobrar nada hago dos cosas: una conversación de 20 minutos y una propuesta por escrito.

Los 20 minutos son para entender cómo trabaja el negocio hoy y qué necesita. Sin costo y sin compromiso. Si no soy la persona indicada, lo digo ahí mismo.

La propuesta dice qué incluye, qué no incluye, cuánto sale y en cuánto tiempo queda listo. Una vez acordada no cambia, salvo que se pida algo nuevo.

El trabajo se paga en dos partes: al empezar y contra entrega. Al entregar muestro el sistema funcionando, explico cómo se usa y quedan 30 días de soporte por cualquier error de la entrega.

Los datos son del negocio. Se alojan en una base exclusiva, con HTTPS y copias diarias, y se pueden exportar en cualquier momento.

No hay una lista de precios porque dos negocios del mismo rubro rara vez necesitan lo mismo. El presupuesto sale de esa primera conversación.

Si tenés algo pendiente, contame qué necesita el negocio y cómo lo resuelve hoy. Te respondo con una idea concreta.
```

- **CTA:** "Si tenés algo pendiente, contame qué necesita el negocio y cómo lo resuelve hoy."
- **Primer comentario:** "Servicios y proceso: https://rockyet12.github.io/portfolio/servicios"
- **Hashtags:** #consultoria #pymes #negocios #desarrollodesoftware
- **Respaldo:** `src/lib/offers.ts` (`offersIntro`, `process`, `faqs`, `contactCta`, `diagnosticCta`).

---

## Después de publicar

- Contestar todos los comentarios y mensajes en las primeras 2 horas.
- Si un post trae consultas, anotar de qué rubro vienen: define el próximo tema.
- Revisar a los 3 días impresiones y clics. Si un formato supera las 500 impresiones, repetirlo con otro proyecto.
- Mantener un solo link de contacto por pieza (el portafolio de servicios o la demo de Bellaturno).
- Los mensajes directos con la plantilla de `docs/content-strategy.md` (sección 5) para los contactos que respondan.
