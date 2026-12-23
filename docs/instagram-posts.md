# Instagram de negocios — @rocky.tech777

Paquete de contenido para la cuenta de negocios. Cada pieza sale de un proyecto real,
con cifras que se pueden verificar en los repositorios. No hay clientes inventados ni
resultados que no estén respaldados.

Complementa `docs/content-strategy.md` (formato y cadencia) y `docs/linkedin-posts.md`
(banco de cifras habilitadas el 2026-12-11). Si una cifra no está en uno de los dos, no
se publica.

---

## 1. Posicionamiento de la cuenta

Instagram habla a **dueños de negocios chicos** (barberías, peluquerías, consultorios,
hamburgueserías, bares, rotiserías) que hoy manejan turnos, pedidos o consultas a mano.

Frase guía:

> "Le dejo el sistema funcionando y te explico cómo se usa. Sin jerga y sin reescribir lo que ya anda."

La cuenta vende tres cosas concretas: **turnos online**, **pedidos y caja**, y **sitios
del negocio**. El contenido técnico no es relleno: muestra cómo se trabaja y por qué un
sistema aguanta cuando no lo está mirando nadie.

## 2. Reglas de copy

- Sin precios en la publicación. El presupuesto se arma en la primera conversación.
- Sin promesas de facturación, sin urgencia ("últimos lugares"), sin garantías de marketing.
- Una sola invitación por pieza. CTA suave: "escribime por DM", "te cuento cómo lo hice".
- Sin emojis de fuego ni frases motivacionales.
- Frases cortas. Un punto seguido antes que tres "y" encadenadas.
- La pieza se entiende sin sonido: el texto en pantalla carga el mensaje.

## 3. Formatos y cadencia

Dos publicaciones por semana. Martes una pieza técnica o de proceso. Viernes una pieza
de negocio o de prueba social.

| Formato | Cuándo | Qué muestra | Esfuerzo |
| --- | --- | --- | --- |
| Carrusel | Martes | Un problema, la decisión y el resultado en 6–7 placas | Medio |
| Reel 20–40 s | Viernes | El sistema funcionando en pantalla real | Medio |
| Captura + texto | Alterna | Un número verificado o una pantalla del panel | Bajo |
| Antes / después | Alterna | Una mejora medible de UI o accesibilidad | Bajo |

Lienzo: carrusel en 1080 × 1350 (4:5) y reel en 1080 × 1920. Reusar la estética de los
banners de `docs/social/proyectos`: fondo oscuro, grilla sutil, títulos claros, acento
rojo/vino, verde neón para resultados positivos.

## 4. Banco de cifras habilitadas

| Dato | Fuente |
| --- | --- |
| GiuCrew: 17 entidades, 840 tests (dominio 365, aplicación 154, Web API 195, Blazor 126), .NET 10, DDD | Repo privado `platform` + `src/lib/content.ts` |
| Pago con Mercado Pago obligado a pasar por Processing; un webhook duplicado no cobra | `src/lib/decisions.ts` (webhook-order) |
| RepoLens: 39 tests, score 0–100 en 6 dimensiones, IA nunca altera el puntaje, CI en verde | `src/lib/content.ts` + `decisions.ts` |
| JobHunter: 358 tests, 5 fuentes, score en 5 dimensiones, sin scraping de LinkedIn | `src/lib/content.ts` |
| Gunter Bar: API .NET 9 en 4 capas, 7 controladores, 2 frontends React 19, Docker Compose, 14k líneas C# | `src/lib/content.ts` |
| JWT: access 15 min, refresh 7 días con rotación y detección de reuso, hash SHA-256, bloqueo a los 5 intentos | `src/lib/content.ts` + `code-samples.ts` |
| Portafolio: 0 violaciones de axe-core, WCAG AA, contraste de 1.35:1 corregido en 21 elementos | `README.md` + `docs/linkedin-post.md` |
| Bellaturno: prueba de 72 h sin tarjeta, planes Básico y Pro, avisos por WhatsApp, reserva pública | `Proyectos/web/bellaturno/README.md` |
| Nórdica: una base SQLite aislada por negocio, índice único que impide dos turnos activos con el mismo profesional, fecha y hora | `Proyectos/web/Peluqueria/README.md` |
| AguaVida: reportes con hasta 5 fotos, mapa interactivo, 12+ endpoints, desplegado | `src/lib/content.ts` |
| Docencia: 120+ materiales, 20 clases de POO, 9 módulos de Redes | `src/lib/content.ts` |

---

## 5. Calendario de 6 semanas

| Semana | Martes (técnica) | Viernes (negocio) |
| --- | --- | --- |
| 1 | Pieza 1 — Carrusel: "Tu turnero no tiene que ser una app" | Pieza 2 — Reel: reserva en 20 segundos (Bellaturno) |
| 2 | Pieza 4 — Carrusel: el turno duplicado | Pieza 3 — Captura: `840 tests en verde` |
| 3 | Pieza 5 — Carrusel: webhook de Mercado Pago | Pieza 6 — Captura: 1.35:1 → WCAG AA |
| 4 | Pieza 8 — Carrusel: rescate vs reescritura | Pieza 7 — Reel: RepoLens auditando un repo |
| 5 | Pieza 10 — Carrusel: qué incluye un turnero bien hecho | Pieza 9 — Reel: así arranca el sistema con un comando |
| 6 | Pieza 11 — Carrusel: sitio propio vs solo redes | Pieza 12 — Carrusel: cómo trabajo, en 4 pasos |

Alternar el orden si un tema suma mejor que otro. La meta no es publicar todo: es sostener
dos piezas por semana y responder los DM.

---

## 6. Las 12 piezas

### Pieza 1 — Carrusel: "Tu turnero no tiene que ser una app"

- **Objetivo:** desarmar la objeción "eso es caro y complicado".
- **Placas:**
  1. `Tu negocio no necesita una app.` / `Necesita dejar de coordinar turnos por WhatsApp.`
  2. `Hoy: mensaje va, mensaje viene, dos clientas a la misma hora, y la agenda vive en tu cabeza.`
  3. `Lo que pierdes no es tiempo. Es un turno que se cae cuando no respondés rápido.`
  4. `Una página con tu nombre. La clienta elige servicio, profesional, día y hora.`
  5. `Cada profesional ve su día. Vos ves el local completo.`
  6. `Cada turno nuevo deja un aviso. Sin depender de que alguien mire el celular.`
  7. `Escribime y te muestro cómo quedaría para tu negocio.`
- **Caption:**
  ```
  La agenda en un solo lugar.
  La clienta reserva sola desde el celular, a cualquier hora.
  Vos dejás de coordinar por mensaje.

  Lo armé para salones de belleza y barberías. Tiene página pública, panel por profesional y avisos por WhatsApp.

  Si querés ver cómo quedaría para tu negocio, escribime por DM.
  ```
- **Hashtags:** `#turnosonline #barberia #peluqueria #pymes #gestiondenegocios`
- **Respaldo:** Bellaturno y Nórdica.

---

### Pieza 2 — Reel (25–30 s): reserva en 20 segundos

- **Objetivo:** mostrar el producto funcionando, sin hablar de tecnología.
- **Guion:**

  | Tiempo | Plano | Texto en pantalla |
  | --- | --- | --- |
  | 0–3 s | Celular en vertical con la página del salón | `Así reserva una clienta.` |
  | 3–8 s | Toca un servicio | `Elige servicio y precio.` |
  | 8–13 s | Elige profesional | `Elige quién la atiende.` |
  | 13–18 s | Calendario con horarios libres | `Ve qué horas están libres de verdad.` |
  | 18–23 s | Confirmación con resumen | `Confirma y listo.` |
  | 23–28 s | Panel del local con el turno nuevo | `Y a vos te aparece en la agenda.` |

- **Caption:**
  ```
  De la página al turno confirmado, sin una sola llamada.

  La clienta entra desde el celular, elige servicio, profesional y horario disponible. El turno cae directo en la agenda del local.

  Sin coordinar por mensaje. Sin dos clientas en el mismo lugar.

  Escribime por DM si querés verlo con tus servicios.
  ```
- **Hashtags:** `#turnosonline #reservasonline #salondebelleza #barberia #pymes`
- **Respaldo:** flujo de reserva de Bellaturno/Nórdica.

---

### Pieza 3 — Captura: `840` en verde

- **Objetivo:** credibilidad por oficio. No vende un servicio directo: muestra cómo trabajás.
- **Visual:** terminal con el resumen de tests pasando, acento en `840` y `0 fallos`. Fondo oscuro.
- **Caption:**
  ```
  Antes de decir que algo funciona, lo corro.

  Este proyecto tiene 840 pruebas automatizadas repartidas en cuatro partes: dominio, aplicación, API y frontend. Si cambio una regla de negocio, estas pruebas me dicen en segundos si rompí algo.

  No es un número para presumir. Es lo que me permite tocar un sistema en producción sin jugar a la ruleta.

  Si tu sistema no tiene pruebas, el próximo cambio es una apuesta.
  ```
- **Hashtags:** `#testing #dotnet #calidaddesoftware #desarrollo`
- **CTA:** e invitación a diagnóstico: "Escribime y reviso qué le falta al tuyo."
- **Respaldo:** GiuCrew — 840 tests, 17 entidades (repo privado `platform`).

---

### Pieza 4 — Carrusel: el turno duplicado

- **Objetivo:** mostrar que el sistema cuida el día a día del negocio, no solo la pantalla linda.
- **Placas:**
  1. `Dos clientas reservaron la misma hora con el mismo barbero.` / `Esto no pasa por mala suerte: el sistema lo tenía que impedir.`
  2. `Si la base no lo controla, dos personas tocando "confirmar" al mismo tiempo reservan el mismo hueco.`
  3. `El arreglo no está en la pantalla. Está en la base.`
  4. `Cada negocio tiene su propia base, aislada del resto.`
  5. `Un índice único impide dos turnos activos con el mismo profesional, fecha y hora.`
  6. `El turno que ya pasó o se canceló queda libre. El activo no se pisa.`
  7. `Un sistema que se usa en un salón lleno tiene que aguantar el apuro, no solo la demo.`
- **Caption:**
  ```
  Un turno duplicado no es un error de la clienta. Es un error del sistema.

  Le puse un índice único en la base: no puede existir más de un turno activo con el mismo profesional, fecha y hora. Y cada negocio tiene su propia base aislada.

  La lógica de la pantalla sola no alcanza. Si dos reservas entran a la vez, el control tiene que estar abajo.

  Si tu agenda ya te duplicó un turno alguna vez, escribime.
  ```
- **Hashtags:** `#turnosonline #basesdedatos #desarrollodesoftware #pymes`
- **Respaldo:** `Proyectos/web/Peluqueria/README.md` (multi-tenancy + índice único).

---

### Pieza 5 — Carrusel: el pago que no se cobró

- **Objetivo:** hablarle a negocios que cobran online con Mercado Pago.
- **Placas:**
  1. `Un aviso repetido de Mercado Pago podía dar por cobrado un pedido que nadie pagó.`
  2. `Mercado Pago avisa de forma asíncrona. Puede repetir el aviso. Puede desordenarlo.`
  3. `Si un pago pasa de "pendiente" a "aprobado" de un solo salto, cualquier aviso viejo lo cierra.`
  4. `La decisión: efectivo se aprueba directo. Mercado Pago está obligado a pasar por "procesando".`
  5. `El aviso solo vale desde ahí. Si llega repetido o fuera de orden, la transición falla.`
  6. `La regla vive en el pago, no en el botón. Ningún endpoint puede saltearla.`
  7. `Cobrar bien no es integrar la pasarela. Es saber qué pasa cuando el aviso llega dos veces.`
- **Caption:**
  ```
  Si cobrás con Mercado Pago, este caso te puede tocar.

  El aviso del pago puede llegar dos veces, o llegar tarde y fuera de orden. Si tu sistema aprueba de un salto desde "pendiente", un aviso viejo puede marcar como cobrado algo que no se pagó.

  Separé las transiciones por método de pago. Mercado Pago tiene que pasar por "procesando" antes de aprobarse. Un aviso duplicado ya no puede cerrar un cobro.

  Si tenés un local con pedidos y pagos online, lo revisamos en 20 minutos.
  ```
- **Hashtags:** `#mercadopago #pagosonline #pedidos #pymes`
- **Respaldo:** `src/lib/decisions.ts` (webhook-order) + GiuCrew.

---

### Pieza 6 — Captura: 1.35:1 → WCAG AA

- **Objetivo:** mostrar que "se ve bien en mi monitor" no es una verificación.
- **Visual:** dos columnas: izquierda `1.35:1` en rojo, derecha `0 violaciones` en verde neón.
- **Caption:**
  ```
  El texto gris de mi portafolio tenía un contraste de 1.35:1. WCAG AA pide 4.5:1.

  Corrí un audit y marcó 21 elementos con contraste insuficiente. El peor no era un título: eran los números de línea de un bloque de código, casi invisibles.

  En mi pantalla se leían. Ese es justamente el problema: el ojo del que diseña no es una medición.

  Corregí la paleta y el audit dio 0 violaciones.

  Si alguien no puede leer tu menú o tus horarios desde el celular, no es un detalle estético. Es un cliente que se pierde.
  ```
- **Hashtags:** `#accesibilidad #diseñoweb #web #pymes`
- **Respaldo:** Portafolio — axe-core 0 violaciones, 21 elementos corregidos.

---

### Pieza 7 — Reel (20–30 s): RepoLens auditando un repo

- **Objetivo:** pieza de orgullo técnico y prueba de producto propio.
- **Guion:**

  | Tiempo | Plano | Texto en pantalla |
  | --- | --- | --- |
  | 0–4 s | Pantalla pegando una URL de GitHub | `Pego una URL.` |
  | 4–10 s | Score subiendo y desglose por dimensión | `Un score de 0 a 100 en 6 dimensiones.` |
  | 10–16 s | Lista de hallazgos | `Qué le falta y qué arreglar primero.` |
  | 16–22 s | Resumen en prosa | `La IA escribe el resumen.` |
  | 22–28 s | El mismo score con IA caída | `El puntaje no depende de la IA.` |

- **Caption:**
  ```
  Pego una URL de GitHub y me dice qué le falta al repositorio.

  Estructura, tests, documentación, automatización, dependencias e higiene. El puntaje sale de reglas determinísticas que corren sin red: el mismo repo da siempre el mismo número.

  La IA opcional escribe un resumen. Nunca suma ni resta puntos. Si la IA falla, la auditoría se devuelve igual.

  Está pública, con 39 tests y CI en verde. Repo en bio.
  ```
- **Hashtags:** `#github #dotnet #calidaddesoftware #opensource`
- **Respaldo:** RepoLens — 39 tests, score 0–100, 6 dimensiones.

---

### Pieza 8 — Carrusel: rescate o reescritura

- **Objetivo:** captar clientes con un sistema que ya existe y anda mal.
- **Placas:**
  1. `Tres señales de que tu sistema necesita un rescate, no una reescritura.`
  2. `1. No se puede tocar la base sin romper las reglas de negocio.`
  3. `2. Nadie se anima a cambiar algo porque no hay pruebas de lo que importa.`
  4. `3. Levantarlo localmente lleva una tarde, o ni arranca.`
  5. `Reescribir de cero cuesta más y se lleva puesta la lógica que ya funciona.`
  6. `Un rescate ordena por capas, agrega pruebas sobre las reglas y documenta lo que faltaba.`
  7. `Primero entrego un informe con lo que encontré y lo que propongo. Sin atarte a nada.`
- **Caption:**
  ```
  La mayoría de los sistemas que necesitan "un arreglo" no necesitan empezar de cero.

  Tres señales claras:
  - El dominio no compila sin la base de datos.
  - Un cambio da miedo porque no hay pruebas de las reglas que importan.
  - El proyecto no arranca con un comando.

  En esos casos reescribir es carísimo. Ordenar por capas, agregar tests y documentar sale más rápido y conserva lo que ya funciona.

  Primero reviso y te paso un informe por escrito con lo que encontré y lo que propongo. 48 horas.

  Escribime si querés que lo mire.
  ```
- **Hashtags:** `#mantenimiento #dotnet #sistemas #pymes`
- **Respaldo:** Gunter Bar (Docker Compose, health checks, Prometheus) y GiuCrew (capas + tests).

---

### Pieza 9 — Reel (25 s): un comando y arranca

- **Objetivo:** mostrar que "levantar con un comando" es parte de la entrega.
- **Guion:**

  | Tiempo | Plano | Texto en pantalla |
  | --- | --- | --- |
  | 0–4 s | Terminal: `docker compose up` | `Un comando.` |
  | 4–10 s | Contenedores levantando: MySQL + API + frontends | `Base, API y dos frontends.` |
  | 10–16 s | Navegador abriendo la tienda | `La app quedando lista.` |
  | 16–22 s | Panel de métricas / health check | `Health checks y métricas desde el primer día.` |
  | 22–25 s | Cierre | `Si no levanta con un comando, no está terminado.` |

- **Caption:**
  ```
  Si tu proyecto no levanta con un comando, el problema no es tu máquina.

  Este tiene MySQL, una API .NET 9 en cuatro capas y dos frontends en React 19. Todo sube con Docker Compose. Incluye health checks y métricas de Prometheus.

  Es un proyecto educativo full-stack, no un cliente real: lo armé para practicar la parte que un negocio pide cuando contrata a alguien.

  Una entrega terminada es una que otra persona puede levantar sin adivinar.
  ```
- **Hashtags:** `#docker #dotnet #devops #desarrollo`
- **Respaldo:** Gunter Bar — 4 capas, 7 controladores, 2 frontends, Docker Compose, Prometheus.

---

### Pieza 10 — Carrusel: qué incluye un turnero bien hecho

- **Objetivo:** vender el servicio de turnos mostrando el alcance sin precio.
- **Placas:**
  1. `Qué incluye un turnero bien hecho (y qué no te tienen que cobrar aparte).`
  2. `Agenda por profesional, con duración y precio de cada servicio.`
  3. `Reserva desde el celular, a cualquier hora.`
  4. `Panel para el dueño y para cada profesional.`
  5. `Tu nombre, tu logo y tus colores, no una plantilla genérica.`
  6. `Recordatorio del turno por WhatsApp.`
  7. `Queda instalado y funcionando en 7 días.`
- **Caption:**
  ```
  Un turnero sirve si lo usa el negocio entero: la dueña, cada profesional y la clienta.

  Esto es lo que incluye:
  - Agenda por profesional, duración y precio de cada servicio.
  - Reserva desde el celular, a cualquier hora.
  - Panel para el dueño y para cada profesional.
  - Tu marca: nombre, logo y colores.
  - Recordatorio del turno por WhatsApp.

  Queda instalado y funcionando en 7 días.

  El presupuesto se arma después de una primera conversación. Escribime por DM y vemos tu caso.
  ```
- **Hashtags:** `#turnosonline #barberia #peluqueria #consultorio #pymes`
- **Respaldo:** `src/lib/offers.ts` (oferta "Turnos online") + Bellaturno.

---

### Pieza 11 — Carrusel: sitio propio vs solo redes

- **Objetivo:** captar negocios que solo tienen Instagram.
- **Placas:**
  1. `Tu negocio existe en Instagram. Pero cuando te buscan en Google, no aparecés.`
  2. `Las redes sirven para que te vean. Un sitio propio sirve para que te encuentren.`
  3. `Una página con tus servicios, horarios, ubicación y un botón de WhatsApp.`
  4. `Hecha para el celular: carga rápido y se lee bien con una mano.`
  5. `Optimizada para que aparezca en las búsquedas de tu zona.`
  6. `Dominio y publicación incluidos. Queda en línea en 5 a 7 días.`
  7. `La dirección fija de tu negocio, además de las redes.`
- **Caption:**
  ```
  Tener Instagram no es tener una web.

  Un sitio propio es la dirección fija de tu negocio: servicios, horarios, ubicación y un botón para escribirte por WhatsApp. Hecho para el celular, rápido y pensado para aparecer en las búsquedas de tu zona.

  Dominio y publicación incluidos. Queda en línea en 5 a 7 días.

  Si hoy solo tenés redes, escribime y te cuento cómo se vería el tuyo.
  ```
- **Hashtags:** `#diseñoweb #pymes #negocios #web`
- **Respaldo:** `src/lib/offers.ts` (oferta "Sitio del negocio"). Ejemplo propio: portafolio y rockyet-games, ambos publicados con CI.

---

### Pieza 12 — Carrusel: así trabajo en 4 pasos

- **Objetivo:** dar confianza antes de que escriban. Mostrar proceso y reglas claras.
- **Placas:**
  1. `Así trabajo antes de que me escribas.`
  2. `1. Primera conversación: 20 minutos para entender cómo trabaja hoy tu negocio. Sin compromiso.`
  3. `2. Propuesta por escrito: qué incluye, qué no, cuánto y en cuánto tiempo.`
  4. `3. Desarrollo e instalación: lo dejo funcionando. Se paga en dos partes: al empezar y contra entrega.`
  5. `4. Entrega y soporte: te muestro cómo se usa. Quedan 30 días de soporte por errores de entrega.`
  6. `Los datos y el sistema son del negocio. Base exclusiva, HTTPS y copias diarias.`
  7. `Si no soy la persona indicada, te lo digo en la primera llamada.`
- **Caption:**
  ```
  No hay lista de precios porque dos negocios iguales rara vez necesitan lo mismo. Lo que sí es fijo es cómo trabajo.

  1. Conversación de 20 minutos, sin costo. Entender cómo funciona el negocio hoy.
  2. Propuesta por escrito: alcance, plazo y presupuesto. No cambia salvo que pidas algo nuevo.
  3. Desarrollo e instalación. Pago en dos partes: al empezar y contra entrega.
  4. Entrega y 30 días de soporte. Te explico cómo se usa.

  Los datos son del negocio y se pueden exportar en cualquier momento.

  Si querés arrancar por la conversación, escribime por DM.
  ```
- **Hashtags:** `#pymes #gestiondenegocios #desarrollo #consultoria`
- **Respaldo:** `src/lib/offers.ts` (`process`, `faqs`, `contactCta`).

---

## 7. Bio y highlights sugeridos

**Bio:**
```
Sistemas para negocios chicos
Turnos online · pedidos y caja · sitios
.NET + React
Buenos Aires · remoto
```

**Highlights:**
- `Turnos` → piezas 1 y 2
- `Pedidos` → piezas 5 y 9
- `Sitios` → pieza 11
- `Cómo trabajo` → piezas 8 y 12
- `Proyectos` → piezas 3, 4, 7

## 8. Rutina de seguimiento

- Responder todos los DM y comentarios en las primeras 2 horas.
- Anotar a los 3 días impresiones y guardados. Si un carrusel supera los 500 guardados, repetir el tema con otro caso.
- Mantener el link del portafolio y el WhatsApp en la bio; un solo destino por pieza.
- Cada publicación debe poder responder: "¿esto le sirve a una barbería, peluquería o bar que hoy trabaja a mano?". Si no, es pieza para LinkedIn, no para esta cuenta.
