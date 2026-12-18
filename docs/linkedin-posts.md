# Serie de LinkedIn — 12 posts listos para publicar

Doce publicaciones para el perfil de Roque J. Rivas (https://www.linkedin.com/in/roque-rivas-777-rg).
Cada una se apoya en un proyecto, un caso o una cifra que existe en los repositorios y se puede
verificar corriendo los tests, no leyendo un README.

Este documento es la fuente de verdad de la serie. Si una cifra no está acá, no se publica.

---

## Reglas de uso

**Cadencia.** Dos publicaciones por semana, martes y jueves. Doce posts son seis semanas.
No adelantar el calendario: el alcance se construye con continuidad, no con ráfagas.

**Formato.** Texto plano, sin imagen. LinkedIn no renderiza markdown: nada de asteriscos,
almohadillas, negritas ni guiones bajos dentro del texto. Los bloques de este documento
están listos para copiar tal cual.

**El link va en el primer comentario.** Nunca en el cuerpo. Si el post termina con una URL,
LinkedIn reparte menos alcance. Dejá el comentario pegado en cuanto publiques.

**Primeras 2 horas.** Respondé todos los comentarios, sin excepción. Es la ventana en la
que LinkedIn mide conversación temprana. Si no podés cubrir dos horas, no publiques.

**Cifras.** Solo las del banco de abajo. Si un tema necesita otro número, cambiá de tema
antes que estimar. Nada de clientes, empresas ni resultados inventados.

**Tono.** Sin emojis, sin frases motivacionales, sin tono de coach. Un tema por post.
Primera línea sola, porque es lo único que se ve antes del "ver más".

**Cierre de cada post.** Un CTA concreto y de bajo compromiso. Nunca "dale like si te sirvió".

**Medición.** A los 3 días mirá impresiones. Si el post superó las 500, el formato funciona
y conviene repetirlo con otro tema.

**Antes de la primera publicación**, diez minutos de perfil: titular con el servicio, sección
Destacados con el portafolio y RepoLens. El sitio web, cargado. Un post bueno con un perfil
vacío se pierde.

---

## Banco de cifras habilitadas

| Dato | Fuente en el repo |
| --- | --- |
| GiuCrew: 17 entidades, 840 tests en 4 proyectos, DDD, patrón Result, .NET 10 | `src/lib/content.ts` (proyecto gius-crew) |
| Desglose 840: Core 365, Application 154, Web API 195, Blazor 126 | Verificado con `dotnet test` el 2026-12-11 |
| Pagos con estados separados por método y webhook duplicado (Mercado Pago) | `src/lib/decisions.ts` (decisión `webhook-order`) |
| RepoLens: 39 tests, score 0-100 en 6 dimensiones, IA que nunca altera el puntaje, CI en verde, Docker, React 19 | `src/lib/content.ts` + `src/lib/decisions.ts` (`ai-garnish`) |
| JobHunter: 358 tests, 5 fuentes, score en 5 dimensiones, SQLite, sin scraping de LinkedIn | `src/lib/content.ts` (proyecto jobhunter) |
| Gunter Bar: API .NET 9 en 4 capas, 7 controladores, 2 frontends React 19, JWT con refresh, FluentValidation, Prometheus, Docker Compose, 14k líneas C# | `src/lib/content.ts` (proyecto gunter-bar) |
| BlazorJwtDemo: access 15 min, refresh 7 días con rotación y detección de reuso, hash SHA-256, bloqueo a los 5 intentos, rate limiting por IP | `src/lib/content.ts` + `src/lib/code-samples.ts` (muestra `jwt`) |
| Docencia: 120+ materiales, 20 clases de POO (10 teóricas y 10 prácticas), 9 módulos de Redes | `src/lib/content.ts` (bloque `teaching`) |
| Portafolio: 0 violaciones de axe-core, WCAG AA, contraste en 1.35:1 corregido, 21 elementos con falla de contraste | `README.md` + `docs/linkedin-post.md` |
| 713 tests congelados en el sitio frente a 840 reales, dos proyectos públicos faltantes, snippets desactualizados, un bloque de tests de integración caído por base de test sucia | Verificado el 2026-12-11 + `docs/linkedin-post.md` |
| Disponibilidad: 100% remoto, 14 a 22 hs (GMT-3), inicio inmediato, part-time o full-time | `src/lib/content.ts` (bloque `availability`) |
| Formación AI-Native en Generación T (2025-2026), uso diario de LLMs | `src/lib/content.ts` (bloque `education` y grupo de skills "IA y LLMs") |

Nota sobre docencia: `content.ts` cuenta 126 PDFs y el texto de los bloques dice "más de 120
documentos". Los posts usan **120+**, que es la cifra que sostienen las dos fuentes.

---

# Los 12 posts

## Post 1 — Presentación y progreso, con números

- **Pilar:** presentación / progreso general
- **Formato sugerido:** texto plano, sin imagen. Se puede publicar sin captura.
- **Hook (primera línea, sola):** "Me llamo Roque Rivas. Escribo C# y React, y doy clases en una escuela técnica de Buenos Aires."
- **Palabras:** 206 (sin hashtags)

**Texto listo para publicar**

```
Me llamo Roque Rivas. Escribo C# y React, y doy clases en una escuela técnica de Buenos Aires.

Trabajo como desarrollador full stack. También doy el laboratorio de POO y Redes en una escuela técnica. Doy clases por la mañana; desarrollo de tarde y noche.

Lo que tengo para mostrar son proyectos con números que se pueden verificar corriendo los tests:

GiuCrew, plataforma de pedidos en .NET 10 con DDD: 17 entidades de dominio y 840 tests en cuatro proyectos (dominio 365, aplicación 154, Web API 195, Blazor 126).

RepoLens, herramienta que audita repositorios de GitHub: 39 tests, CI en verde y un puntaje que sale de reglas determinísticas, no de una IA.

JobHunter, buscador de empleo remoto: 358 tests y cinco bolsas de trabajo consultadas.

Gunter Bar, API .NET 9 en cuatro capas con dos frontends en React 19 y todo levantado con Docker Compose.

En docencia llevo más de 120 materiales escritos, 20 clases de POO y 9 módulos de Redes.

Estoy buscando mi primer rol remoto con .NET y React. Trabajo 100% remoto, de 14 a 22 (GMT-3). Puedo empezar de inmediato.

Si tu equipo necesita a alguien que además de programar sepa explicar lo que hizo, escribime. El portafolio queda en el primer comentario.

#dotnet #react #desarrolloweb #remoto
```

- **Cierre / CTA:** "Si tu equipo necesita a alguien que además de programar sepa explicar lo que hizo, escribime."
- **Primer comentario:** "Portafolio con el detalle de cada proyecto: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #dotnet #react #desarrolloweb #remoto
- **Dato que lo respalda:** 840 tests en 4 proyectos y 17 entidades, `content.ts` y `getting-hired.md`; 39 tests y CI en verde de RepoLens, `content.ts`; 358 tests y 5 fuentes de JobHunter, `content.ts`; 7 controladores y 2 frontends de Gunter Bar, `content.ts`; 120+ materiales, 20 clases y 9 módulos, bloque `teaching`; disponibilidad 14-22 GMT-3, bloque `availability`.

---

## Post 2 — El contraste 1.35:1 y WCAG AA

- **Pilar:** accesibilidad / verificación con herramientas
- **Formato sugerido:** texto plano. Si querés imagen, una captura del audit de axe-core en 0 violaciones.
- **Hook (primera línea, sola):** "El texto gris de mi portafolio tenía 1.35:1 de contraste. WCAG AA pide 4.5:1 para texto normal."
- **Palabras:** 188 (sin hashtags)

**Texto listo para publicar**

```
El texto gris de mi portafolio tenía 1.35:1 de contraste. WCAG AA pide 4.5:1 para texto normal.

Corrí axe-core sobre el sitio. No lo hice por prolijo: lo hice porque quería decir que el portafolio era accesible y no tenía con qué respaldarlo.

El audit marcó 21 elementos con contraste insuficiente. El peor no era un título ni un botón: eran los números de línea del bloque de código, en 1.35:1. Prácticamente invisibles.

Para mí estaba bien. Diseñé ese bloque sobre fondo oscuro y en mi pantalla se leía. Ahí está el problema: el ojo del que diseña no es una medición. Un contraste bajo no molesta, simplemente hace que cierta información deje de existir para parte de la gente.

Corregí la paleta y subí el gris de los números de línea. Volví a correr el audit: ahora axe-core da 0 violaciones, así que el sitio pasa WCAG AA.

Me quedó una costumbre: antes de mostrar un sitio, corro el audit. Tarda un minuto y evita discutir opiniones sobre algo que se mide.

Si tenés un bloque de código o texto secundario en gris claro, ese es el primer lugar donde mirar.

#accesibilidad #a11y #desarrolloweb #frontend
```

- **Cierre / CTA:** "Si tenés un bloque de código o texto secundario en gris claro, ese es el primer lugar donde mirar."
- **Primer comentario:** "El sitio, para que lo corras vos: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #accesibilidad #a11y #desarrolloweb #frontend
- **Dato que lo respalda:** 1.35:1 de contraste, 21 elementos con falla y 0 violaciones finales, `docs/linkedin-post.md` y `README.md` (sección Accesibilidad). El 4.5:1 es el mínimo de WCAG AA para texto normal, no un dato del proyecto.

---

## Post 3 — Por qué el portafolio decía 713 tests cuando el repo ya tenía 840

- **Pilar:** verificación de datos propios / oficio
- **Formato sugerido:** texto plano. Funciona mejor sin imagen: la historia se sostiene sola.
- **Hook (primera línea, sola):** "Mi portafolio decía 713 tests en verde. Corrí los tests y eran 840."
- **Palabras:** 204 (sin hashtags)

**Texto listo para publicar**

```
Mi portafolio decía 713 tests en verde. Corrí los tests y eran 840.

El número estaba escrito a mano en el contenido del sitio y había quedado congelado semanas atrás. El proyecto creció a 840 tests en cuatro proyectos: dominio 365, aplicación 154, Web API 195 y Blazor 126. La web seguía mostrando 713.

Ese fue el primero de varios. Revisando cada dato del sitio contra los repositorios aparecieron dos proyectos públicos que no estaban listados, y el laboratorio de código citaba archivos que ya no existían después de un refactor.

En la misma revisión, un bloque entero de tests de integración falló de golpe. No era el código: la base de datos de test había quedado sucia por corridas anteriores interrumpidas. La recreé y volvieron a pasar. Perdí un rato largo entendiéndolo, porque el mensaje de error no decía eso.

Lo que saqué en limpio: una cifra escrita a mano envejece sin avisar; verificar es correr, no leer el README; y un portafolio que miente es peor que no tener portafolio, porque el que lo revisa lo descubre en dos minutos.

Si mostrás métricas, que se puedan correr. Las que no se pueden correr son decoración. El sitio corregido queda en el primer comentario.

#portafolio #dotnet #testing #desarrolloweb
```

- **Cierre / CTA:** "Si mostrás métricas, que se puedan correr. Las que no se pueden correr son decoración."
- **Primer comentario:** "El sitio con las cifras corregidas: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #portafolio #dotnet #testing #desarrolloweb
- **Dato que lo respalda:** 713 en el sitio contra 840 reales, dos proyectos faltantes, snippets de archivos inexistentes y un bloque de tests caído por base sucia, todos en `docs/linkedin-post.md`. El desglose 365/154/195/126 se verificó corriendo `dotnet test` el 2026-12-11.

---

## Post 4 — GiuCrew: pagos con estados por método y el webhook duplicado

- **Pilar:** backend / modelado de dominio
- **Formato sugerido:** texto plano. Alternativa: una captura del método `Approve` de `Payment.cs`.
- **Hook (primera línea, sola):** "Un webhook duplicado de Mercado Pago podía aprobar un pago que todavía no se había cobrado."
- **Palabras:** 205 (sin hashtags)

**Texto listo para publicar**

```
Un webhook duplicado de Mercado Pago podía aprobar un pago que todavía no se había cobrado.

El problema no era el webhook: era mi máquina de estados. Si el pago podía pasar de pendiente a aprobado en un solo salto, cualquier aviso viejo o repetido lo daba por cobrado. Y Mercado Pago notifica de forma asíncrona: puede repetir y puede desordenar.

La decisión fue separar las transiciones por método de pago.

Efectivo va de pendiente a aprobado directo, porque lo confirma una persona en el local. Mercado Pago está obligado a pasar por un estado de procesamiento. El webhook solo vale desde ahí. Si llega un evento duplicado o fuera de orden, la transición falla; el pago no se cierra.

El costo: un estado adicional, además de más tests sobre las transiciones inválidas. El beneficio: un evento que llega dos veces no puede cobrar nada que no se haya cobrado.

En GiuCrew esas reglas viven en la entidad Payment, no en el controlador, así que ningún endpoint puede saltearlas. El proyecto tiene 17 entidades de dominio y 840 tests.

Si integrás pagos, la pregunta no es si el webhook va a llegar dos veces. Es qué hace tu sistema cuando pasa.

#dotnet #backend #pagos #arquitectura
```

- **Cierre / CTA:** "Si integrás pagos, la pregunta no es si el webhook va a llegar dos veces. Es qué hace tu sistema cuando pasa."
- **Primer comentario:** "El caso completo, con el código de la transición: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #dotnet #backend #pagos #arquitectura
- **Dato que lo respalda:** `src/lib/decisions.ts`, decisión `webhook-order`: contexto asíncrono de Mercado Pago, separación de máquinas de estado por método, costo de un estado extra y tests de transiciones inválidas. Reglas en `Payment.cs`, no en el controlador. 17 entidades y 840 tests, `content.ts`.

---

## Post 5 — RepoLens: la IA que no toca el score

- **Pilar:** IA aplicada con criterio / determinismo
- **Formato sugerido:** texto plano. Alternativa: captura de un informe con el desglose por dimensión.
- **Hook (primera línea, sola):** "En RepoLens la IA escribe el resumen de la auditoría y no puede tocar el puntaje."
- **Palabras:** 211 (sin hashtags)

**Texto listo para publicar**

```
En RepoLens la IA escribe el resumen de la auditoría y no puede tocar el puntaje.

La tentación al armarla era dejar que el modelo decidiera parte de la nota. Parecía razonable: un repositorio bien escrito merece que algo lo note.

El problema es el uso. Si el número cambia entre ejecuciones, no sirve para comparar repositorios ni para defender que una mejora funcionó. Un puntaje que no se puede reproducir es una opinión con formato de métrica.

Entonces el puntaje sale solo de reglas determinísticas que corren sin red. La IA redacta la prosa del informe y no suma ni resta puntos. Si la IA falla, la auditoría se devuelve igual.

Agregué un tope doble: cada regla no puede pasarse del techo de su categoría, y el evaluador vuelve a recortar el total. Una regla con un bug no puede empujar la nota por encima de 100.

El costo asumido: la nota no entiende el contexto del código. A cambio, el mismo repositorio siempre da el mismo número. Cada punto se rastrea hasta una regla legible. Son seis dimensiones, de 0 a 100, con 39 tests y CI en verde.

Si vas a sumar IA a un producto, definí primero qué parte no puede tocar. Después escribí el test que lo garantice.

#ia #dotnet #arquitectura #testing
```

- **Cierre / CTA:** "Si vas a sumar IA a un producto, definí primero qué parte no puede tocar. Después escribí el test que lo garantice."
- **Primer comentario:** "El repo, con CI pública: https://github.com/rockyet12/RepoLens"
- **Hashtags:** #ia #dotnet #arquitectura #testing
- **Dato que lo respalda:** `src/lib/decisions.ts`, decisión `ai-garnish`: reglas determinísticas sin red, IA solo en prosa, auditoría devuelta aunque la IA falle, techo por categoría y recorte final del evaluador. 6 dimensiones, 0-100, 39 tests y CI en verde, `content.ts`.

---

## Post 6 — 39 tests sin red, con dobles de prueba

- **Pilar:** testing / decisiones de diseño testeables
- **Formato sugerido:** texto plano. Alternativa: captura del job de CI en verde.
- **Hook (primera línea, sola):** "Los 39 tests de RepoLens corren sin internet. Ni una llamada a GitHub."
- **Palabras:** 203 (sin hashtags)

**Texto listo para publicar**

```
Los 39 tests de RepoLens corren sin internet. Ni una llamada a GitHub.

El cliente que habla con la API de GitHub está detrás de una interfaz. En los tests se reemplaza por un doble que devuelve snapshots guardados de repositorios con distintas características.

Con eso, los 39 tests cubren las reglas, el evaluador, el parser y el caso de uso completo sin salir a la red.

Lo que cambia en el día a día: un test en rojo significa que rompí algo. Antes, cuando un test dependía de la red, un rojo podía ser un límite de peticiones, un token vencido o que GitHub estaba lento. Tres causas distintas, un solo color.

También sirve para lo incómodo: los reintentos y el backoff se prueban con el doble, en vez de esperar a que GitHub falle de verdad.

El costo es real: los fixtures envejecen. Si la API cambia el formato de respuesta, mi doble sigue mintiendo hasta que lo actualizo. Es el precio de tener tests que dependen de mi código y no del clima.

Si tenés tests que fallan un martes cualquiera y nadie tocó nada, revisá si están saliendo a la red.

#testing #dotnet #calidaddesoftware #backend
```

- **Cierre / CTA:** "Si tenés tests que fallan un martes cualquiera y nadie tocó nada, revisá si están saliendo a la red."
- **Primer comentario:** "RepoLens, con los tests y el CI a la vista: https://github.com/rockyet12/RepoLens"
- **Hashtags:** #testing #dotnet #calidaddesoftware #backend

- **Dato que lo respalda:** `content.ts` (proyecto repolens): 39 tests sobre reglas, evaluador, parser y caso de uso, con dobles de prueba y sin tocar la red; cliente de GitHub con reintentos y backoff; modo demo offline sin token.

---

## Post 7 — JobHunter: puntuar ofertas y no scrapear LinkedIn

- **Pilar:** producto propio / criterio con los datos
- **Formato sugerido:** texto plano. Alternativa: captura de un reporte exportado en Markdown.
- **Hook (primera línea, sola):** "JobHunter puntúa cada oferta remota de 0 a 100 y no scrapea LinkedIn."
- **Palabras:** 214 (sin hashtags)

**Texto listo para publicar**

```
JobHunter puntúa cada oferta remota de 0 a 100 y no scrapea LinkedIn.

Consulta cinco bolsas de trabajo: Remotive, Jobicy, Arbeitnow, Himalayas y Remote OK. Descarta lo on-site e híbrido y filtra por región: LATAM, Americas, Worldwide y Argentina/Brasil.

El puntaje se arma en cinco dimensiones: skills, rol, remoto y región, seniority, frescura. Da un veredicto de StrongFit, GoodFit o Stretch. Los resultados se guardan en SQLite y se exportan en Markdown, HTML y JSON.

Sobre LinkedIn: no lo scrapeo. El perfil sale de mi portafolio real. Se enriquece con la API de GitHub y el export oficial de LinkedIn. Scrapear traería datos que no puedo verificar, además de una cuenta en riesgo. Prefiero una fuente menos, con cada dato sostenido.

Cuando un aviso no declara salario o fecha, el reporte muestra un guion. No completo el hueco con un promedio, porque un promedio inventado ordena mal la lista.

358 tests en tres proyectos, con fixtures locales y sin red. El orden de las ofertas importa más que la cantidad: con cinco fuentes ya tengo más de lo que puedo leer.

Si estás buscando remoto, el problema no suele ser la cantidad de avisos. Es el orden en que los leés.

#dotnet #busquedalaboral #remoto #producto
```

- **Cierre / CTA:** "Si estás buscando remoto, el problema no suele ser la cantidad de avisos. Es el orden en que los leés."
- **Primer comentario:** "El repo, con las cinco fuentes y los 358 tests: https://github.com/rockyet12/JobHunter"
- **Hashtags:** #dotnet #busquedalaboral #remoto #producto
- **Dato que lo respalda:** `content.ts` (proyecto jobhunter): cinco fuentes nombradas, filtro por región, score en cinco dimensiones con veredictos StrongFit/GoodFit/Stretch, SQLite, exportes Markdown, HTML y JSON, perfil desde portafolio más API de GitHub y export oficial de LinkedIn, nunca scraping, guion cuando falta el dato, 358 tests en tres proyectos con fixtures locales.

---

## Post 8 — Gunter Bar: dos frontends sobre una API

- **Pilar:** arquitectura full stack / operación
- **Formato sugerido:** texto plano. Alternativa: captura de `docker compose up` con los servicios arriba.
- **Hook (primera línea, sola):** "Gunter Bar tiene dos frontends distintos y una sola API detrás."
- **Palabras:** 209 (sin hashtags)

**Texto listo para publicar**

```
Gunter Bar tiene dos frontends distintos y una sola API detrás.

Uno es para el cliente: catálogo, carrito, pedidos. El otro es para el vendedor: gestión de productos y de pedidos. Los dos están hechos en React 19 con TypeScript y consumen la misma API en .NET 9.

La API está en cuatro capas (dominio, aplicación, infraestructura y presentación) con 7 controladores, autenticación JWT con refresh tokens, validación con FluentValidation y MySQL con EF Core.

La autorización se valida en el backend. Que el frontend del cliente no muestre el panel de vendedor es comodidad; que la API rechace la petición es la seguridad. Si alguien llama al endpoint desde Postman, la regla sigue estando del lado del servidor.

Sumé health checks y métricas de Prometheus para pedidos, latencia y errores. También un Docker Compose que levanta MySQL, la API y los dos frontends con un comando. Si alguien clona el repo y no lo puede correr, para mí no está terminado.

El costo: dos aplicaciones que mantener en vez de una. El beneficio: cada rol tiene una interfaz que solo muestra lo que puede hacer. El backend no crece a base de condicionales por tipo de usuario.

Si tenés backoffice y front público peleando en el mismo código, separarlos por rol es más barato de lo que parece.

#dotnet #react #docker #arquitectura
```

- **Cierre / CTA:** "Si tenés backoffice y front público peleando en el mismo código, separarlos por rol es más barato de lo que parece."
- **Primer comentario:** "El proyecto, con el compose y los dos frontends: https://github.com/rockyet12/Gunter-Bar"
- **Hashtags:** #dotnet #react #docker #arquitectura
- **Dato que lo respalda:** `content.ts` (proyecto gunter-bar): .NET 9, cuatro capas, 7 controladores, dos frontends React 19 + TypeScript por rol, JWT con refresh, FluentValidation, MySQL con EF Core, health checks y métricas de Prometheus, Docker Compose con MySQL, API y ambos frontends. 14k líneas C#.

---

## Post 9 — JWT con rotación de refresh y detección de reuso, explicado simple

- **Pilar:** seguridad / autenticación
- **Formato sugerido:** texto plano, sin captura. Es un post para guardar y releer.
- **Hook (primera línea, sola):** "El refresh token no se guarda en la base. Se guarda su hash."
- **Palabras:** 194 (sin hashtags)

**Texto listo para publicar**

```
El refresh token no se guarda en la base. Se guarda su hash.

Access token de 15 minutos, refresh de 7 días. Cuando el cliente pide uno nuevo, el servidor emite otro y marca el anterior como usado: eso es rotación.

El token en claro nunca toca la base: se guarda un SHA-256. Se genera con RandomNumberGenerator y 64 bytes de entropía, no con Random, que es predecible.

La parte que casi nadie implementa es la detección de reuso. Si un refresh que ya se usó vuelve a aparecer, alguien tiene una copia. En ese caso el sistema revoca todos los tokens activos de ese usuario y lo obliga a loguearse de nuevo.

Sumé bloqueo de cuenta a los 5 intentos fallidos. También rate limiting por IP en login y registro. Son dos capas distintas: una frena la fuerza bruta contra una cuenta, la otra contra el servidor.

El costo es comodidad: si el cliente pierde la respuesta del refresh, se queda afuera. Lo asumí a cambio de poder detectar un token robado antes de que viva 7 días.

El diseño entero se ordena con una pregunta: qué hacés cuando ves un token que ya se usó.

#seguridad #jwt #dotnet #backend
```

- **Cierre / CTA:** "El diseño entero se ordena con una pregunta: qué hacés cuando ves un token que ya se usó."
- **Primer comentario:** "Si querés ver el código del TokenService, escribime y te paso el repo del demo."
- **Hashtags:** #seguridad #jwt #dotnet #backend
- **Dato que lo respalda:** `content.ts` (proyecto blazor-jwt): access 15 minutos, refresh 7 días con rotación y detección de reuso, hash SHA-256, bloqueo a los 5 intentos, rate limiting por IP. `code-samples.ts` (muestra `jwt`): `RandomNumberGenerator.GetBytes(64)` codificado en Base64Url y `HashRefreshToken` con SHA-256; revocación de todos los tokens activos del usuario ante reuso.

---

## Post 10 — Docencia como ventaja de ingeniería

- **Pilar:** docencia / documentación
- **Formato sugerido:** texto plano. Alternativa: captura de dos páginas del material de clase, sin datos de alumnos.
- **Hook (primera línea, sola):** "Escribí más de 120 materiales de clase. Es lo que más me ordenó la cabeza como desarrollador."
- **Palabras:** 195 (sin hashtags)

**Texto listo para publicar**

```
Escribí más de 120 materiales de clase. Es lo que más me ordenó la cabeza como desarrollador.

Doy el laboratorio de POO y Redes en una escuela técnica de Buenos Aires. Son 20 clases de POO: 10 teóricas, 10 prácticas. A eso se suman 9 módulos de Redes con Packet Tracer, Wireshark y un trabajo práctico final con ejemplo resuelto.

Los materiales no son apuntes sueltos: cada uno tiene enunciado, ejemplo resuelto y criterio de corrección, para que un alumno pueda estudiar sin depender de lo que yo diga en clase.

Eso se traslada directo al código. Un criterio de corrección es un criterio de aceptación escrito antes de que exista la solución. Si no puedo explicar por qué una respuesta está mal, no entendí el problema lo suficiente para programarlo.

Y hay una prueba concreta: si un pibe de 17 puede seguir el material solo, un dev que entra nuevo puede seguir el README solo. Escribo las dos cosas con la misma vara.

El costo es tiempo que no va a código. Lo tengo claro y lo asumo.

Si buscás a alguien que documente lo que construye, eso es lo que hago todas las mañanas.

#docencia #documentacion #desarrolloweb #dotnet
```

- **Cierre / CTA:** "Si buscás a alguien que documente lo que construye, eso es lo que hago todas las mañanas."
- **Primer comentario:** "El detalle de la docencia y los proyectos, acá: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #docencia #documentacion #desarrolloweb #dotnet
- **Dato que lo respalda:** `content.ts`, bloque `teaching`: 126 PDFs contados y textos que dicen "más de 120 documentos" (los posts usan 120+); 20 clases de POO, 10 teóricas y 10 prácticas; 9 módulos de Redes con Packet Tracer y Wireshark y trabajo práctico con ejemplo resuelto; materiales con enunciado, ejemplo resuelto y criterio de corrección.

---

## Post 11 — Aprender AI-Native y usarlo sin depender de la IA

- **Pilar:** formación continua / IA en el proceso
- **Formato sugerido:** texto plano. Alternativa: captura de un informe de RepoLens donde se vea el resumen en prosa junto al desglose por reglas.
- **Hook (primera línea, sola):** "Uso IA todos los días para programar. La diferencia está en qué le dejo decidir."
- **Palabras:** 184 (sin hashtags)

**Texto listo para publicar**

```
Uso IA todos los días para programar. La diferencia está en qué le dejo decidir.

Estoy cursando la formación full stack AI-Native de Generación T. Uso modelos a diario para armar estructura repetitiva, leer código que no escribí, hacer una primera pasada de revisión y documentar.

Lo que no delego es el criterio. En RepoLens la IA escribe el resumen del informe y el puntaje sale de reglas determinísticas que corren sin red: si el modelo se equivoca o no responde, la auditoría se devuelve igual. La IA no aprueba un repositorio, lo describe.

La regla que me puse es simple: si no puedo explicar una línea, no la subo. Y cuando el modelo propone algo, la pregunta no es si parece razonable, es qué test lo demuestra. Un test en rojo me dice más que un párrafo convincente.

Aprender a pedir es la parte fácil. La parte que cuesta es revisar la salida con criterio y animarse a tirar lo que no cierra.

Si te estás formando con IA, la pregunta no es si la usás. Es qué hacés cuando se equivoca.

#ia #dotnet #aprendizaje #desarrolloweb
```

- **Cierre / CTA:** "Si te estás formando con IA, la pregunta no es si la usás. Es qué hacés cuando se equivoca."
- **Primer comentario:** "Dónde se ve el límite en un producto real: https://github.com/rockyet12/RepoLens"
- **Hashtags:** #ia #dotnet #aprendizaje #desarrolloweb
- **Dato que lo respalda:** `content.ts`, bloque `education`: formación "Desarrollo Full Stack (AI-Native)" en Generación T, 2025-2026, y grupo de skills "IA y LLMs" con uso diario de LLMs para programar, revisar y documentar. El caso de RepoLens sale de `decisions.ts` (`ai-garnish`).

---

## Post 12 — Cierre de serie: qué busca

- **Pilar:** cierre / búsqueda laboral
- **Formato sugerido:** texto plano, sin imagen. Es el único post de la serie con pedido explícito.
- **Hook (primera línea, sola):** "Cierro la serie con lo que busco, en una línea: mi primer rol remoto con .NET y React."
- **Palabras:** 200 (sin hashtags)

**Texto listo para publicar**

```
Cierro la serie con lo que busco, en una línea: mi primer rol remoto con .NET y React.

Estos doce posts salieron de proyectos que existen y se pueden revisar. GiuCrew: 17 entidades de dominio y 840 tests en cuatro proyectos. RepoLens: 39 tests, CI en verde y un puntaje determinístico. JobHunter: 358 tests sobre cinco fuentes de ofertas. Gunter Bar: API .NET 9 en cuatro capas con dos frontends en React 19 y Docker Compose.

Sumo docencia: más de 120 materiales escritos, 20 clases de POO y 9 módulos de Redes. Y un portafolio sin violaciones de accesibilidad según axe-core.

Busco un puesto junior con .NET y React, 100% remoto, en la franja de 14 a 22 (GMT-3). Zona horaria que solapa con LATAM, Estados Unidos y Europa. Puedo empezar de inmediato, part-time o full-time.

Lo que no tengo es seniority. Lo digo acá porque prefiero que el filtro pase ahora y no en la tercera entrevista. Lo que sí tengo es código con tests, documentación y la costumbre de avisar cuando algo no cierra.

Si tenés una búsqueda abierta o un sistema que necesita manos, escribime por mensaje. El portafolio y el repo de RepoLens quedan en el primer comentario.

#dotnet #react #remoto #opentowork
```

- **Cierre / CTA:** "Si tenés una búsqueda abierta o un sistema que necesita manos, escribime por mensaje."
- **Primer comentario:** "Portafolio: https://rockyet12.github.io/portfolio/ — RepoLens, con CI pública: https://github.com/rockyet12/RepoLens"
- **Hashtags:** #dotnet #react #remoto #opentowork
- **Dato que lo respalda:** cifras de proyectos, `content.ts`; disponibilidad 14-22 GMT-3, 100% remoto, inicio inmediato y solapamiento con LATAM, EE. UU. y Europa, bloque `availability`; 0 violaciones de axe-core, `README.md`.

---

# Calendario sugerido (6 semanas)

| Semana | Martes | Jueves |
| --- | --- | --- |
| 1 | Post 1 — presentación | Post 2 — contraste 1.35:1 |
| 2 | Post 3 — 713 contra 840 | Post 4 — webhook duplicado |
| 3 | Post 5 — la IA no toca el score | Post 6 — 39 tests sin red |
| 4 | Post 7 — JobHunter | Post 8 — dos frontends |
| 5 | Post 9 — refresh con rotación | Post 10 — docencia |
| 6 | Post 11 — AI-Native | Post 12 — cierre y búsqueda |

Si una semana se cae, corré el calendario una semana. No publiques dos el mismo día para
recuperar terreno: el alcance de cada post se come al del otro.

---

# 10 comentarios listos para dejar en posts de otros

Regla: dos o tres líneas, un aporte concreto, cero halago. Si el comentario sirve para
cualquier post, no sirve para ninguno: elegí el que encaje y cambiale una línea.

1. En .NET el costo de un estado extra se paga una vez; el de una transición mal permitida se paga en producción. Armé una tabla de transiciones válidas por método de pago y ahí se ve todo junto.

2. Un detalle que me cambió el orden de trabajo: si el test necesita red, no es un test unitario, es una integración con suerte. Con dobles de prueba el rojo siempre significa algo.

3. Sobre documentar: escribir el criterio de aceptación antes del código es lo que más retrabajo me ahorró. Es lo mismo que hago con los criterios de corrección de mis alumnos.

4. Implementé rotación de refresh tokens y el detalle que casi nadie cubre es la detección de reuso. Sin eso, un token robado vive hasta que expira.

5. Si el puntaje de una herramienta cambia entre ejecuciones, no se puede comparar nada. Separar las reglas determinísticas de la prosa de la IA es lo que vuelve auditable el número.

6. Un contraste de 1.35:1 se ve bien en la pantalla de quien lo diseñó. axe-core no opina, mide. Correrlo tarda un minuto y evita explicaciones después.

7. En APIs con varios consumidores el contrato se rompe antes por un campo que pasó a nulo que por un endpoint nuevo. Los DTO explícitos me evitaron la mitad de esos bugs.

8. Docker Compose cambia la conversación con quien va a levantar el proyecto: si no arranca con un comando, no está terminado.

9. Lo que más me sirvió para ordenar capas fue preguntar qué capa conoce a quién. Si el dominio referencia un framework, la respuesta ya está mal.

10. Sobre dar clases: explicar el mismo concepto tres veces seguidas te muestra qué parte de tu explicación era humo. Es el mismo ejercicio que hacer un code review de tu propio código.

---

# Banco de 20 hooks de primera línea

Reutilizables. La regla es que el post cumpla lo que el hook promete en la primera línea,
sin antesala.

1. Un webhook duplicado podía cobrar un pedido que nunca se pagó.
2. Mi portafolio decía 713 tests. Corrí los tests y eran 840.
3. El texto de mi propio sitio tenía 1.35:1 de contraste.
4. La IA escribe el resumen de mis auditorías y no puede cambiar el puntaje.
5. 39 tests que corren sin internet, a propósito.
6. El refresh token no se guarda: se guarda su hash.
7. Dos frontends, una API, y una razón para no unificarlos.
8. Escribí más de 120 materiales de clase y me ordenaron más que cualquier curso.
9. Un número que cambia entre ejecuciones no sirve para comparar nada.
10. Un bloque de tests falló de golpe. No era el código.
11. El puntaje sale de reglas que corren sin red. La IA solo redacta.
12. Un test que necesita internet no es un test, es una moneda al aire.
13. Si no puedo explicar una línea, no la subo.
14. El estado del pago lo decide el método de pago, no el controlador.
15. Consulto cinco bolsas de trabajo y ninguna es LinkedIn, a propósito.
16. Me llevó más tiempo entender por qué fallaba el test que arreglarlo.
17. Una regla de negocio estaba en la capa equivocada y la entidad no podía hacer nada.
18. Mi portafolio tiene cifras que podés correr en tu máquina.
19. Busco mi primer rol remoto y no voy a decir que tengo diez años de experiencia.
20. Documenté 120 clases para alumnos de 17 años. Es el mejor entrenamiento de escritura técnica que hice.

---

# Notas de verificación

- Todas las cifras se contrastaron contra `src/lib/content.ts`, `src/lib/decisions.ts`,
  `src/lib/code-samples.ts`, `docs/getting-hired.md`, `docs/linkedin-post.md` y `README.md`.
- No se citan clientes, empresas ni resultados de terceros. Todo lo que aparece es trabajo
  propio, publicado o verificable en un repositorio.
- El perfil de LinkedIn no se pudo leer: requiere sesión. Ningún post depende de lo que
  haya publicado antes.
- El único dato estándar citado sin fuente propia es el 4.5:1 de WCAG AA para texto normal,
  que es la norma, no una medición de este proyecto.
