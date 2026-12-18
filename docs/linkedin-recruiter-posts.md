# Serie LinkedIn — 10 posts de posicionamiento (full stack + docente)

Diez publicaciones nuevas para el perfil de Roque J. Rivas (https://www.linkedin.com/in/roque-rivas-777-rg),
escritas sobre el posicionamiento que ya está actualizado en el perfil:

> Desarrollador Full Stack (.NET + React) · Docente de POO y Redes · Construyo y ordeno sistemas que otros dejaron a medias · Remoto

Serie complementaria a `docs/linkedin-posts.md` (12 posts). Los temas se reparten entre los dos
documentos; cuando se repite un proyecto, el ángulo y el hook son distintos. Este documento es la
fuente de verdad de esta serie: si una cifra no está acá ni en `src/lib/content.ts` o `src/lib/decisions.ts`,
no se publica.

Búsqueda activa que sostiene la serie: primer rol remoto con .NET y React, 14 a 22 hs (GMT-3),
inicio inmediato, part-time o full-time.

---

## Reglas de uso

**Cadencia.** Dos publicaciones por semana, martes y jueves. Diez posts son cinco semanas de
contenido y una sexta semana de buffer. No publicar dos el mismo día para recuperar terreno: el
alcance de un post se come al del otro. Si una semana se cae, se corre el calendario.

**El link va en el primer comentario.** Nunca en el cuerpo del post: si el texto termina con una
URL, LinkedIn reparte menos alcance. El comentario se pega pegado en el momento de publicar, no
después.

**Primeras 2 horas.** Responder todos los comentarios, sin excepción. Es la ventana en la que
LinkedIn mide conversación temprana. Si no hay dos horas disponibles, no se publica ese día.

**Formato.** Texto plano. LinkedIn no renderiza markdown: nada de asteriscos, almohadillas,
negritas, guiones bajos ni listas con viñeta dentro del cuerpo del post. Los bloques de este
documento están listos para copiar tal cual. La primera línea va sola, porque es lo único que se
ve antes del «ver más», y el post tiene que cumplir lo que esa línea promete.

**Una idea por post.** Si un tema necesita dos hooks, son dos posts. El hook no se repite entre
publicaciones de la serie.

**Tono.** Sin emojis, sin frases motivacionales, sin tono de coach. Primera persona, español
rioplatense neutro, el mismo registro de `docs/linkedin-posts.md`. Se habla de trabajo propio; no
se citan clientes, empresas ni resultados de terceros, ni se hacen afirmaciones de contacto
comercial que no existan en los repos. El posicionamiento actual es full stack y docente; las
etapas anteriores de trabajo fuera del desarrollo no forman parte de la serie.

**Cifras.** Solo las del banco habilitado (más abajo). Si un tema pide un número que no está,
se cambia el tema antes que estimar.

**Cierre.** Un CTA concreto y de bajo compromiso. Nunca «dale like si te sirvió».

**Antes de arrancar.** El titular ya está actualizado. Conviene revisar que la sección Destacados
tenga el portafolio y RepoLens, y que la sección Experiencia muestre la docencia con el número
(120+ materiales).

**Medición.** A los 3 días, impresiones por post. Si un post pasa las 500, ese formato se repite
con otro tema. La semana 6 del calendario se usa para eso.

---

## Banco de cifras habilitadas

| Dato | Fuente |
| --- | --- |
| Posicionamiento y titular actuales (full stack .NET + React, docente, sistemas que otros dejaron a medias, remoto) | Perfil de LinkedIn actualizado |
| Disponibilidad: 100% remoto, 14 a 22 hs (GMT-3) de lunes a viernes, inicio inmediato, part-time o full-time, solapamiento con LATAM, EE. UU. y Europa | `src/lib/content.ts`, bloque `availability` |
| Docencia: Laboratorio de POO y Redes en Escuela Técnica N.° 24 D.E. 17 «Defensa de Buenos Aires» (CABA); 20 clases de POO (10 teóricas + 10 prácticas); 9 módulos de Redes con Packet Tracer y Wireshark; trabajo práctico final con ejemplo resuelto; 120+ materiales con enunciado, ejemplo resuelto y criterio de corrección | `src/lib/content.ts`, bloque `teaching` |
| GiuCrew: .NET 10, Clean Architecture, DDD, Blazor WASM, 17 entidades de dominio, 840 tests en 4 proyectos (dominio 365, aplicación 154, Web API 195, Blazor 126), patrón Result, un handler por caso de uso, ciclo de pago separado del pedido con historial de transiciones | `src/lib/content.ts` (proyecto `gius-crew`) |
| GiuCrew, decisiones: unicidad de dirección predeterminada en la capa de aplicación con índice único parcial; validación monetaria compartida y `decimal` nunca `float`; máquinas de estado por método de pago y webhook duplicado (Mercado Pago pasa sí o sí por Processing); la tarjeta nunca se guarda: id opaco del proveedor, últimos 4 dígitos y marca | `src/lib/decisions.ts` (`invariant-owner`, `money-decimal`, `webhook-order`, `pci-scope`) |
| RepoLens: 39 tests con dobles de prueba y sin red, score 0–100 en 6 dimensiones (testing, estructura, documentación, automatización, dependencias, higiene), IA solo en la prosa y nunca en el puntaje, auditoría devuelta aunque la IA falle, techo por categoría y recorte final del evaluador (`Math.Clamp` 0–100), cliente de GitHub con reintentos y backoff, modo demo offline sin token, Docker y CI en GitHub Actions verificados, backend .NET 10 con Clean Architecture, frontend React 19 + TypeScript | `src/lib/content.ts` (proyecto `repolens`) + `src/lib/decisions.ts` (`ai-garnish`) |
| JobHunter: 358 tests en tres proyectos (Sources, Scoring, Web) con fixtures locales y sin red, 5 fuentes (Remotive, Jobicy, Arbeitnow, Himalayas, Remote OK), filtro remoto por región (LATAM, Americas, Worldwide, Argentina/Brasil), descarte de on-site e híbrido, score 0–100 en 5 dimensiones (skills, rol, remoto/región, seniority, frescura) con veredictos StrongFit / GoodFit / Stretch, perfil desde el portafolio real más API de GitHub y export oficial de LinkedIn, nunca scraping de LinkedIn, SQLite, exportes Markdown / HTML / JSON, guion cuando el aviso no declara salario o fecha | `src/lib/content.ts` (proyecto `jobhunter`) |
| Gunter Bar: API .NET 9 en 4 capas (Domain, Application, Infrastructure, Presentation), 7 controladores, 2 frontends React 19 + TypeScript por rol, JWT con refresh tokens, FluentValidation, manejo de errores centralizado, MySQL con EF Core, health checks y métricas de Prometheus (pedidos, latencia, errores), Docker Compose con MySQL + API + ambos frontends, 14k líneas C# | `src/lib/content.ts` (proyecto `gunter-bar`) |
| BlazorJwtDemo: .NET 10, access token de 15 minutos, refresh de 7 días con rotación y detección de reuso, hash SHA-256 en base, `RandomNumberGenerator.GetBytes(64)`, revocación de todos los tokens activos del usuario ante reuso, bloqueo a los 5 intentos fallidos, rate limiting por IP con ventana fija en login y registro, panel de administración por roles, OpenAPI y Scalar, código a pedido (repo privado) | `src/lib/content.ts` (proyecto `blazor-jwt`) + `src/lib/code-samples.ts` (muestra `jwt`) |
| Portafolio: 21 elementos con contraste insuficiente en el primer audit, el peor en 1.35:1, 0 violaciones de axe-core tras la corrección, WCAG AA | `README.md` + `docs/linkedin-post.md` |
| Formación: Desarrollo Full Stack (AI-Native) en Generación T, 2025–2026, IA como herramienta de desarrollo, proyectos reales de frontend, backend y APIs. Skills de IA: OpenAI API, Anthropic Claude, prompt engineering, RAG, embeddings, Ollama, MCP, agentes de código; uso diario de LLMs para programar, revisar y documentar | `src/lib/content.ts`, bloque `education` y grupo de skills «IA y LLMs» |
| Trayectoria: desarrollo full stack en proyectos personales desde 2023; docencia en la Escuela Técnica N.° 24 D.E. 17 (actualidad); técnico informático freelance desde 2020; más de seis años trabajando con personas | `src/lib/content.ts`, bloques `experience` y `about` |

Dato estándar citado sin fuente propia: 4.5:1 es el mínimo de WCAG AA para texto normal. Es la
norma, no una medición de este proyecto.

---

## Calendario de publicación (6 semanas)

| Semana | Martes | Jueves |
| --- | --- | --- |
| 1 | Post 1 — nueva etapa: full stack y docente | Post 2 — docencia como ventaja de ingeniería |
| 2 | Post 3 — GiuCrew: dónde vive cada regla | Post 4 — RepoLens: el número y el texto por caminos distintos |
| 3 | Post 5 — JobHunter: el veredicto Stretch | Post 6 — Gunter Bar: saber si el sistema está sano |
| 4 | Post 7 — JWT: qué hacés cuando te roban un token | Post 8 — axe-core: 21 → 0 en el portafolio |
| 5 | Post 9 — formación AI-Native: dónde pongo el criterio | Post 10 — búsqueda abierta: qué busco y con qué |
| 6 | Buffer: recuperar el post que se cayó | Medición y mensajes: leer impresiones, repetir el mejor formato, mandar mensajes |

Semana 6, en detalle: si se cayó una publicación de las cinco semanas anteriores, se recupera ahí
y se corre el resto. Si no se cayó nada, la semana se usa para leer impresiones a 3 días, repetir
con otro tema el formato que mejor rindió y mandar mensajes directos. Publicar sin mandar mensajes
construye audiencia, no oportunidades.

---

# Los 10 posts

## Post 1 — Nueva etapa: full stack y docente en el mismo titular

- **Ángulo:** presentación del posicionamiento actualizado. Las dos mitades del titular no son un plan B: son la misma semana de trabajo.
- **Formato sugerido:** texto plano, sin imagen. Alternativa: una captura del encabezado nuevo del perfil.
- **Hook (primera línea, sola):** "Cambié el titular de mi perfil: desarrollo full stack con .NET y React, y doy clases en una escuela técnica de Buenos Aires."
- **Palabras:** 221 (sin hashtags)

**Texto listo para publicar**

```
Cambié el titular de mi perfil: desarrollo full stack con .NET y React, y doy clases en una escuela técnica de Buenos Aires.

Las dos mitades son la misma cosa. Por la mañana doy el laboratorio de POO y Redes en la Escuela Técnica N.° 24 D.E. 17, en CABA. El resto del día construyo: backend en .NET, frontends en React, y sistemas que otros dejaron a medias.

Lo que tengo para mostrar se puede correr:

GiuCrew, plataforma de pedidos en .NET 10 con DDD: 17 entidades de dominio y 840 tests en cuatro proyectos.
RepoLens, herramienta que audita repositorios de GitHub: 39 tests, CI en verde y un puntaje determinístico que la IA no puede tocar.
JobHunter, buscador de empleo remoto: 358 tests y cinco bolsas de trabajo.
Gunter Bar, API .NET 9 en cuatro capas con dos frontends en React 19, catorce mil líneas de C# y todo levantado con Docker Compose.

En docencia van más de 120 materiales escritos, 20 clases de POO (10 teóricas y 10 prácticas) y 9 módulos de Redes.

Hoy busco mi primer rol remoto con .NET y React. Trabajo de 14 a 22 (GMT-3), 100% remoto, y puedo empezar de inmediato, part-time o full-time.

Si tu equipo necesita a alguien que programe y que además pueda explicar lo que hizo, escribime por mensaje.
```

- **CTA:** "Si tu equipo necesita a alguien que programe y que además pueda explicar lo que hizo, escribime por mensaje."
- **Primer comentario:** "Portafolio, con el detalle de cada proyecto: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #dotnet #react #desarrolloweb #remoto
- **Dato que lo respalda:** titular y posicionamiento actuales del perfil; `availability` (14 a 22 GMT-3, 100% remoto, inicio inmediato, part-time o full-time); `teaching` (Escuela Técnica N.° 24 D.E. 17, 120+ materiales, 20 clases, 9 módulos); proyectos en `content.ts` (840 tests y 17 entidades; 39 tests y CI en verde de RepoLens; 358 tests y 5 fuentes; 4 capas, 2 frontends y 14k líneas C#); la JA no puede tocar el puntaje, `decisions.ts` (`ai-garnish`).

---

## Post 2 — Docencia como ventaja de ingeniería

- **Ángulo:** qué hace la docencia con el criterio técnico. No es una pieza sobre documentación: es sobre separar lo que sabés de lo que repetís. Distinto del Post 10 de `docs/linkedin-posts.md`, que trataba sobre escribir 120 materiales.
- **Formato sugerido:** texto plano. Alternativa: captura de dos páginas del material de clase, sin nombres ni datos de alumnos.
- **Hook (primera línea, sola):** "Doy 20 clases de POO y 9 módulos de Redes. Ese es el mejor entrenamiento de ingeniería que hice."
- **Palabras:** 243 (sin hashtags)

**Texto listo para publicar**

```
Doy 20 clases de POO y 9 módulos de Redes. Ese es el mejor entrenamiento de ingeniería que hice.

Son 10 clases teóricas y 10 prácticas de POO con C# y .NET, más 9 módulos de Redes con Packet Tracer y Wireshark que cierran con un trabajo práctico y su ejemplo resuelto. Cada tema de POO termina en un proyecto que se ejecuta.

Enseñar tiene un efecto que no esperaba: te obliga a separar lo que sabés de lo que repetís. Explicar por qué una respuesta está mal es la misma operación que escribir un criterio de aceptación antes de que exista la solución. Si no puedo decir con precisión qué hace que algo esté bien, tampoco puedo programarlo con precisión.

También cambia cómo leo un bug. Un alumno que pregunta «¿y si ese dato no existe?» está haciendo la pregunta de un caso de borde. Escribo más de 120 materiales con enunciado, ejemplo resuelto y criterio de corrección, y ese formato es el mismo que uso para documentar un caso de uso.

Escribo los apuntes para alguien que no me puede preguntar. Esa es la vara que le pido a mi documentación técnica: que se entienda sin el autor al lado.

El costo es tiempo que no va a código. Lo asumo, porque me devuelve criterio para escribir código que se entiende.

Si buscás a alguien que además de programar sepa explicar decisiones técnicas, eso es lo que hago todas las mañanas.
```

- **CTA:** "Si buscás a alguien que además de programar sepa explicar decisiones técnicas, eso es lo que hago todas las mañanas."
- **Primer comentario:** "La sección de docencia del portafolio: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #docencia #dotnet #desarrolloweb #documentacion
- **Dato que lo respalda:** `teaching` en `content.ts`: 20 clases de POO (10 teóricas y 10 prácticas), 9 módulos de Redes con Packet Tracer y Wireshark, trabajo práctico final con ejemplo resuelto, cada tema de POO termina en un proyecto ejecutable, 120+ materiales con enunciado, ejemplo resuelto y criterio de corrección; `availability.note`: clases por la mañana, desarrollo el resto del día.

---

## Post 3 — GiuCrew: dónde vive cada regla del dominio y del pago

- **Ángulo:** propiedad de las reglas. No todas van en la entidad y el motivo importa. Cubre dominio, pagos y webhook desde el lugar donde se decide, distinto del Post 4 de `docs/linkedin-posts.md`, que contaba la anécdota del webhook duplicado.
- **Formato sugerido:** texto plano. Alternativa: captura del método `Approve` de `Payment.cs` o del índice único parcial en la configuración de EF Core.
- **Hook (primera línea, sola):** "En GiuCrew hay reglas que no viven en la entidad. No es un descuido: es la decisión."
- **Palabras:** 285 (sin hashtags)

**Texto listo para publicar**

```
En GiuCrew hay reglas que no viven en la entidad. No es un descuido: es la decisión.

La regla era que un cliente no puede tener más de una dirección predeterminada. Lo natural parecía ponerla en Address. Pero una Address aislada no conoce a sus hermanas, así que no puede garantizarlo. La dejé en la capa de aplicación, que es la que ve el conjunto, respaldada por un índice único parcial. Address valida lo que sí puede saber de sí misma.

Cuesta: la regla queda en dos lugares y hay que testearla en los dos. La alternativa, darle a la entidad una colección de hermanas, la acoplaba a un agregado que no le corresponde.

Con el dinero pasó lo mismo. Product y OrderItem validaban «mayor a cero y hasta dos decimales» cada uno por su lado. Extraje la validación a una sola pieza compartida y el importe se guarda como decimal con dos decimales, nunca como float.

Lo que decide sobre el pago vive en Payment, no en el controlador. Las transiciones de estado están separadas por método: efectivo va de pendiente a aprobado directo porque lo confirma una persona, y Mercado Pago está obligado a pasar por un estado de procesamiento, así un webhook duplicado o fuera de orden no cierra un cobro que no ocurrió. La entidad tampoco guarda el número de tarjeta: solo un identificador opaco del proveedor, los últimos cuatro dígitos y la marca.

Son 17 entidades de dominio y 840 tests en cuatro proyectos: dominio 365, aplicación 154, Web API 195 y Blazor 126.

Si tenés una regla de negocio repartida entre controladores, preguntate qué capa puede verificar lo que la regla afirma. La respuesta no siempre es la entidad.
```

- **CTA:** "Si tenés una regla de negocio repartida entre controladores, preguntate qué capa puede verificar lo que la regla afirma."
- **Primer comentario:** "El proyecto, con el dominio y los 840 tests: https://github.com/rockyet12/Burguer-GIU"
- **Hashtags:** #dotnet #ddd #arquitectura #backend
- **Dato que lo respalda:** `decisions.ts`: `invariant-owner` (unicidad de dirección predeterminada en aplicación con índice único parcial, costo de testearla en ambos lados), `money-decimal` (validación monetaria compartida, `decimal` y no `float`), `webhook-order` (máquinas de estado por método, Processing obligatorio para Mercado Pago), `pci-scope` (id opaco, últimos 4 dígitos y marca; el número y el CVV no tocan la base). `content.ts`: 17 entidades, 840 tests en 4 proyectos (365 / 154 / 195 / 126), patrón Result, un handler por caso de uso, ciclo de pago separado del pedido con historial de transiciones, .NET 10 con Clean Architecture y DDD.

---

## Post 4 — RepoLens: el número y el texto viajan por caminos distintos

- **Ángulo:** la garantía es de arquitectura, no del prompt. Separa el camino del puntaje (sin red) del camino de la prosa (opcional y descartable). Distinto del Post 5 de `docs/linkedin-posts.md`, centrado en «la IA no toca el score».
- **Formato sugerido:** texto plano. Alternativa: captura de un informe con el desglose por dimensión y el resumen en prosa al lado, para que se vea que uno no depende del otro.
- **Hook (primera línea, sola):** "En RepoLens el número y el texto viajan por caminos distintos. Uno no necesita internet; el otro es opcional."
- **Palabras:** 263 (sin hashtags)

**Texto listo para publicar**

```
En RepoLens el número y el texto viajan por caminos distintos. Uno no necesita internet; el otro es opcional.

El puntaje sale de un motor de reglas determinístico que corre sin red: seis dimensiones (testing, estructura, documentación, automatización, dependencias e higiene), de 0 a 100, y el mismo repositorio da siempre el mismo número. La capa de IA escribe el resumen del informe y nunca suma ni resta puntos. Si el modelo falla o no hay token, la auditoría se devuelve igual: hay un modo demo offline que funciona sin credenciales.

Dos topes, además. Cada regla no puede pasarse del techo de su categoría, y el evaluador vuelve a recortar el total: una regla con un bug no puede empujar la nota por encima de 100.

Lo caro de mantener es el resto. El cliente de GitHub tiene reintentos con backoff. Los 39 tests corren con dobles de prueba y snapshots guardados, sin tocar la red, así que un rojo significa que rompí algo y no que GitHub estaba lento. Hay Docker y CI en GitHub Actions, con la imagen construida y el contenedor probado de punta a punta.

El costo asumido es que el puntaje no entiende el contexto del código. A cambio, cada punto se rastrea hasta una regla legible y la nota sirve para comparar repositorios entre sí. Backend en .NET 10 con Clean Architecture, frontend en React 19 con TypeScript.

Si vas a sumar IA a un producto, definí qué parte del resultado no puede tocar, y que eso lo garantice la arquitectura, no la buena voluntad del prompt.
```

- **CTA:** "Si vas a sumar IA a un producto, definí qué parte del resultado no puede tocar, y que eso lo garantice la arquitectura."
- **Primer comentario:** "El repo, con CI pública: https://github.com/rockyet12/RepoLens"
- **Hashtags:** #ia #dotnet #arquitectura #testing
- **Dato que lo respalda:** `decisions.ts` `ai-garnish` (reglas determinísticas sin red, IA solo en prosa, auditoría devuelta aunque la IA falle, techo por categoría y `Math.Clamp` del evaluador 0–100) y `content.ts` proyecto `repolens` (6 dimensiones 0–100, 39 tests con dobles sin red, cliente de GitHub con reintentos y backoff, modo demo offline sin token, Docker y CI verificados, .NET 10 + React 19 + TypeScript).

---

## Post 5 — JobHunter: el veredicto que más sirve es Stretch

- **Ángulo:** un puntaje honesto tiene que poder decirte que no. Distinto del Post 7 de `docs/linkedin-posts.md`, que se centraba en las cinco fuentes y en no scrapear LinkedIn.
- **Formato sugerido:** texto plano. Alternativa: captura de un reporte exportado en Markdown con el desglose de dimensiones y el veredicto, con datos del aviso tapados.
- **Hook (primera línea, sola):** "JobHunter me dice StrongFit, GoodFit o Stretch. El veredicto que más me sirvió es Stretch."
- **Palabras:** 245 (sin hashtags)

**Texto listo para publicar**

```
JobHunter me dice StrongFit, GoodFit o Stretch. El veredicto que más me sirvió es Stretch.

Es un buscador de empleos 100% remotos que puntúa cada aviso de 0 a 100 en cinco dimensiones: skills, rol, remoto y región, seniority y frescura. Consulta cinco bolsas de trabajo (Remotive, Jobicy, Arbeitnow, Himalayas y Remote OK), descarta lo on-site y lo híbrido y filtra por región: LATAM, Americas, Worldwide y Argentina/Brasil.

El perfil contra el que puntúa no lo inventé: sale de mi portafolio real y se enriquece con la API de GitHub y el export oficial de LinkedIn. Preferí una fuente menos, sostenida con datos que puedo verificar. LinkedIn no se scrapea.

Lo más honesto del diseño son las dos cosas que no hace. No completa con un promedio los avisos que no declaran salario o fecha: muestra un guion. Y no me dice que todo encaja: para las ofertas que no llego a cubrir hay un veredicto, y se llama Stretch.

Una herramienta que solo te confirma lo que querés leer no te ordena la búsqueda. Te la decora.

Los resultados se guardan en SQLite y se exportan en Markdown, HTML y JSON. Son 358 tests en tres proyectos (Sources, Scoring y Web), con fixtures locales y sin red. .NET 10 con Clean Architecture y Minimal API, más una SPA estática.

Si estás filtrando avisos remotos, el problema no suele ser la cantidad. Es el orden en que los leés y quién te dice que no.
```

- **CTA:** "Si estás filtrando avisos remotos, el problema no suele ser la cantidad. Es el orden en que los leés y quién te dice que no."
- **Primer comentario:** "El repo, con las cinco fuentes y los 358 tests: https://github.com/rockyet12/JobHunter"
- **Hashtags:** #dotnet #busquedalaboral #remoto #producto
- **Dato que lo respalda:** `content.ts` proyecto `jobhunter`: cinco fuentes nombradas, filtro por región, score 0–100 en cinco dimensiones, veredictos StrongFit / GoodFit / Stretch, perfil desde el portafolio real más API de GitHub y export oficial de LinkedIn, nunca scraping, guion cuando falta salario o fecha, SQLite, exportes Markdown / HTML / JSON, 358 tests en tres proyectos con fixtures locales y sin red, .NET 10 con Clean Architecture y Minimal API más SPA estática.

---

## Post 6 — Gunter Bar: saber si el sistema está sano sin abrir un log

- **Ángulo:** observabilidad y operación como parte de estar terminado. Distinto del Post 8 de `docs/linkedin-posts.md`, que trataba de los dos frontends por rol.
- **Formato sugerido:** texto plano. Alternativa: captura de `docker compose up` con los servicios arriba o del endpoint de métricas con los contadores de pedidos, latencia y errores.
- **Hook (primera línea, sola):** "En Gunter Bar puedo ver cuántos pedidos entraron, cuánto tardaron y cuántos fallaron sin abrir un log."
- **Palabras:** 236 (sin hashtags)

**Texto listo para publicar**

```
En Gunter Bar puedo ver cuántos pedidos entraron, cuánto tardaron y cuántos fallaron sin abrir un log.

La API expone health checks y métricas de Prometheus para pedidos, latencia y errores. No fue lo último que agregué por prolijidad: fue lo que me dejó saber si el sistema estaba sano sin leer archivos de texto con forma de laberinto.

El resto del proyecto: API en .NET 9 en cuatro capas (dominio, aplicación, infraestructura y presentación) con 7 controladores y catorce mil líneas de C#. Autenticación JWT con refresh tokens, validación con FluentValidation, manejo de errores centralizado y MySQL con EF Core. Arriba, dos frontends en React 19 con TypeScript: uno para el cliente y otro para el vendedor, sobre la misma API.

La autorización se valida en el backend. Que el frontend del cliente no muestre el panel de vendedor es comodidad; que la API rechace la petición es la seguridad.

Y todo levanta con un comando: Docker Compose arranca MySQL, la API y los dos frontends. Si alguien clona el repo y no lo puede correr en cinco minutos, para mí no está terminado.

Cuesta mantener dos aplicaciones en vez de una. A cambio, cada rol tiene una interfaz con lo que puede hacer y el backend no crece a base de condicionales por tipo de usuario.

Si tenés una API en producción y no sabés cuánto tarda el endpoint más lento, empezaría por ahí.
```

- **CTA:** "Si tenés una API en producción y no sabés cuánto tarda el endpoint más lento, empezaría por ahí."
- **Primer comentario:** "El proyecto, con el compose, los dos frontends y las métricas: https://github.com/rockyet12/Gunter-Bar"
- **Hashtags:** #dotnet #observabilidad #docker #backend
- **Dato que lo respalda:** `content.ts` proyecto `gunter-bar`: .NET 9 en cuatro capas, 7 controladores, 14k líneas C#, dos frontends React 19 + TypeScript por rol, JWT con refresh tokens, FluentValidation, manejo de errores centralizado, MySQL con EF Core, health checks y métricas de Prometheus para pedidos, latencia y errores, Docker Compose con MySQL, API y ambos frontends.

---

## Post 7 — JWT: qué hacés cuando aparece un token que ya se usó

- **Ángulo:** el ciclo de vida del token como decisión de riesgo, con el costo asumido a la vista. Distinto del Post 9 de `docs/linkedin-posts.md`, que explicaba el mecanismo (hash, rotación, bloqueo).
- **Formato sugerido:** texto plano, sin captura. Es un post para guardar y releer.
- **Hook (primera línea, sola):** "Un access token de 15 minutos y un refresh de 7 días son una decisión sobre qué hacés cuando te roban un token."
- **Palabras:** 273 (sin hashtags)

**Texto listo para publicar**

```
Un access token de 15 minutos y un refresh de 7 días son una decisión sobre qué hacés cuando te roban un token.

Todo el mundo implementa el login. Casi nadie define qué pasa después. En el demo de autenticación que armé con .NET 10 y Blazor, el access token vive 15 minutos, el refresh 7 días y se rota en cada uso. El refresh en claro no toca la base: se guarda su SHA-256, generado con RandomNumberGenerator y 64 bytes de entropía, no con Random, que es predecible.

La parte que cambia el diseño es la detección de reuso. Si un refresh que ya se usó vuelve a aparecer, alguien tiene una copia. En ese caso el sistema revoca todos los tokens activos de ese usuario y lo obliga a loguearse de nuevo. Prefiero eso a que un token robado viva siete días.

Después hay dos capas que se confunden y son problemas distintos. El bloqueo de cuenta a los 5 intentos fallidos frena la fuerza bruta contra una cuenta. El rate limiting por IP con ventana fija en login y registro frena la fuerza bruta contra el servidor. Cada una necesita su propia defensa.

El costo es real: si un cliente pierde la respuesta del refresh, se queda afuera. Lo asumí a cambio de poder detectar un token robado antes de que expiren los siete días.

El demo incluye panel de administración por roles, métricas y documentación con OpenAPI y Scalar. El código lo paso a quien lo pida.

Si estás por implementar refresh tokens, decidí primero qué hacés cuando aparece uno usado. El resto del diseño sale de esa respuesta.
```

- **CTA:** "Si estás por implementar refresh tokens, decidí primero qué hacés cuando aparece uno usado."
- **Primer comentario:** "El detalle del proyecto está en el portafolio; si querés el código del demo, escribime: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #seguridad #jwt #dotnet #backend
- **Dato que lo respalda:** `content.ts` proyecto `blazor-jwt`: .NET 10, access 15 minutos, refresh 7 días con rotación y detección de reutilización, hash SHA-256, bloqueo tras 5 intentos fallidos, rate limiting por IP con ventana fija en login y registro, panel de administración por roles con métricas y búsqueda paginada, OpenAPI y Scalar, código a pedido (repo privado). `code-samples.ts` muestra `jwt`: `RandomNumberGenerator.GetBytes(64)` y `HashRefreshToken` con SHA-256; revocación de todos los tokens activos ante reuso.

---

## Post 8 — axe-core sobre el portafolio: 21 → 0

- **Ángulo:** el audit como paso de entrega y la misma disciplina de siempre: si no se puede correr, no es un dato. Distinto del Post 2 de `docs/linkedin-posts.md`, que se quedaba en el contraste 1.35:1.
- **Formato sugerido:** texto plano. Alternativa: captura del reporte de axe-core en 0 violaciones.
- **Hook (primera línea, sola):** "Corro axe-core sobre mi portafolio antes de mostrarlo. Tarda un minuto y reemplaza una discusión."
- **Palabras:** 210 (sin hashtags)

**Texto listo para publicar**

```
Corro axe-core sobre mi portafolio antes de mostrarlo. Tarda un minuto y reemplaza una discusión.

La primera vez dio 21 elementos con contraste insuficiente. WCAG AA pide 4.5:1 para texto normal, y el peor de los míos estaba en 1.35:1: los números de línea del bloque de código. En mi pantalla se leían. Ese es exactamente el problema.

El ojo del que diseña no es una medición. Corregí la paleta, volví a correr el audit y quedó en 0 violaciones: el sitio pasa WCAG AA, y cualquiera lo puede verificar corriendo la misma herramienta.

Lo que me interesa del episodio no es el color. Es que es la misma regla que uso en el resto del trabajo: un número que se puede correr vale más que una afirmación. Los 840 tests de GiuCrew, los 358 de JobHunter, los 39 de RepoLens y el 0 de axe-core son la misma clase de dato. Una afirmación sin comando detrás es una preferencia.

Un sitio accesible no es un sitio lindo. Es uno donde la información no desaparece para parte de la gente que lo usa.

Si tenés un sitio para entregar, corré el audit antes de mostrarlo. Si te da 0, tenés algo que mostrar. Si te da 21, tenés trabajo concreto.
```

- **CTA:** "Si tenés un sitio para entregar, corré el audit antes de mostrarlo."
- **Primer comentario:** "El sitio, para que lo corras vos con la misma herramienta: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #accesibilidad #a11y #frontend #desarrolloweb
- **Dato que lo respalda:** 21 elementos con falla de contraste, peor caso 1.35:1, 0 violaciones de axe-core tras la corrección y WCAG AA, en `README.md` y `docs/linkedin-post.md`; 840 tests de GiuCrew, 358 de JobHunter y 39 de RepoLens, en `content.ts`. El 4.5:1 es la norma WCAG AA para texto normal.

---

## Post 9 — Formación AI-Native: dónde pongo el criterio

- **Ángulo:** qué cambió en el método de trabajo con IA, con las herramientas y la formación que lo sostienen. Distinto del Post 11 de `docs/linkedin-posts.md`, centrado en qué le deja decidir a la IA.
- **Formato sugerido:** texto plano. Alternativa: captura de un informe de RepoLens donde se vean el resumen en prosa y el desglose por reglas, uno al lado del otro.
- **Hook (primera línea, sola):** "Estoy cursando una formación full stack AI-Native y lo que más me cambió no fue pedirle código al modelo."
- **Palabras:** 213 (sin hashtags)

**Texto listo para publicar**

```
Estoy cursando una formación full stack AI-Native y lo que más me cambió no fue pedirle código al modelo.

Es la formación de Desarrollo Full Stack (AI-Native) de Generación T, 2025 a 2026: proyectos reales de frontend, backend y APIs, con la IA como herramienta de desarrollo. Uso modelos todos los días para programar, revisar y documentar.

Las herramientas que uso tienen nombre: la API de OpenAI, Claude de Anthropic, prompt engineering, RAG, embeddings, Ollama para correr modelos locales, MCP y agentes de código. La lista es corta a propósito. La parte que cuesta no es pedir: es revisar la salida.

Lo que cambió en mi forma de trabajar es dónde pongo el criterio. El modelo propone; el test decide. En RepoLens, la IA escribe la prosa del informe y el puntaje sale de reglas determinísticas que corren sin red: si el modelo falla, la auditoría se devuelve igual. No es desconfianza del modelo, es saber qué parte del resultado tengo que poder defender.

Y una regla que me sirve: si no puedo explicar una línea, no la subo. Aplica al código que escribo y al que me sugiere el modelo.

Si te estás formando con IA, la pregunta útil no es cuántas herramientas usás. Es qué hacés cuando el modelo se equivoca.
```

- **CTA:** "Si te estás formando con IA, la pregunta útil no es cuántas herramientas usás. Es qué hacés cuando el modelo se equivoca."
- **Primer comentario:** "El portafolio, con el stack completo y la formación: https://rockyet12.github.io/portfolio/"
- **Hashtags:** #ia #dotnet #aprendizaje #desarrolloweb
- **Dato que lo respalda:** `content.ts` bloque `education` (Desarrollo Full Stack (AI-Native), Generación T, 2025–2026, IA como herramienta de desarrollo, proyectos reales) y grupo de skills «IA y LLMs» (OpenAI API, Anthropic Claude, prompt engineering, RAG, embeddings, Ollama, MCP, agentes de código; uso diario de LLMs para programar, revisar y documentar). El límite de RepoLens sale de `decisions.ts` (`ai-garnish`).

---

## Post 10 — Búsqueda abierta: qué busco, con qué horario y con qué respaldo

- **Ángulo:** cierre de la serie con el pedido explícito y las condiciones reales, sin rodeos. Distinto del Post 12 de `docs/linkedin-posts.md`, que cerraba la serie anterior recién con los doce posts y sin la parte de docencia como propuesta.
- **Formato sugerido:** texto plano, sin imagen. Es el único post de la serie con pedido explícito.
- **Hook (primera línea, sola):** "Busco mi primer rol remoto con .NET y React: 14 a 22 (GMT-3), inicio inmediato, part-time o full-time."
- **Palabras:** 249 (sin hashtags)

**Texto listo para publicar**

```
Busco mi primer rol remoto con .NET y React: 14 a 22 (GMT-3), inicio inmediato, part-time o full-time.

Lo digo derecho: no tengo seniority. Prefiero que el filtro pase acá y no en la tercera entrevista. Lo que tengo es código con tests, documentación y la costumbre de avisar cuando algo no cierra.

Lo que puedo mostrar hoy, y todo se puede correr:

GiuCrew: 17 entidades de dominio y 840 tests en cuatro proyectos, en .NET 10 con DDD.
RepoLens: 39 tests, CI en verde y un puntaje de 0 a 100 en seis dimensiones que la IA no puede tocar.
JobHunter: 358 tests sobre cinco bolsas de trabajo.
Gunter Bar: API .NET 9 en cuatro capas con dos frontends en React 19, catorce mil líneas de C# y Docker Compose para levantar todo junto.
Portafolio propio con 0 violaciones de axe-core: pasa WCAG AA.

Sumo la docencia: laboratorio de POO y Redes en la Escuela Técnica N.° 24 D.E. 17, con más de 120 materiales escritos, 20 clases de POO y 9 módulos de Redes. Y más de seis años trabajando con personas: docencia, soporte técnico y clientes.

Doy clases por la mañana; el resto del día lo dedico a desarrollo. Trabajo 100% remoto, de lunes a viernes de 14 a 22 (GMT-3), una franja que solapa con LATAM, Estados Unidos y Europa.

Si tenés una búsqueda abierta o un sistema que necesita manos, escribime por mensaje y te paso el portafolio y el repo que te interese.
```

- **CTA:** "Si tenés una búsqueda abierta o un sistema que necesita manos, escribime por mensaje."
- **Primer comentario:** "Portafolio: https://rockyet12.github.io/portfolio/ — RepoLens, con CI pública: https://github.com/rockyet12/RepoLens"
- **Hashtags:** #dotnet #react #remoto #opentowork
- **Dato que lo respalda:** `availability` (100% remoto, 14 a 22 GMT-3 de lunes a viernes, solapamiento con LATAM, EE. UU. y Europa, inicio inmediato, part-time o full-time); `teaching` (escuela, 120+ materiales, 20 clases, 9 módulos); `about` (más de seis años trabajando con personas) y `experience` (desarrollo full stack 2023–actualidad, docencia actualidad, técnico freelance desde 2020); cifras de GiuCrew, RepoLens, JobHunter y Gunter Bar en `content.ts`; 0 violaciones de axe-core en `README.md`.

---

# Notas de verificación

- Los diez posts se apoyan en `src/lib/content.ts`, `src/lib/decisions.ts`, `src/lib/code-samples.ts`,
  `README.md` y `docs/linkedin-post.md`. Ninguna cifra nueva se agregó para esta serie.
- No se citan clientes, empresas ni resultados de terceros. No hay afirmaciones de contacto ni de
  respuestas que no existan en los documentos de origen.
- El único dato estándar citado sin fuente propia es el 4.5:1 de WCAG AA para texto normal.
- Los cuerpos de los posts no contienen markdown: ni asteriscos, ni títulos con almohadilla,
  ni viñetas. Los hashtags van en su línea aparte, al final del post. El único carácter # que
  aparece dentro de un cuerpo es parte de «C#».
- Los hooks de esta serie no repiten los de los 12 posts de `docs/linkedin-posts.md` ni los del
  banco de 20 hooks de ese documento.
