# Publicaciones de proyectos — LinkedIn

Cuatro publicaciones, una por proyecto, con imagen en `docs/social/proyectos/`.
Cada una explica el problema, por qué se hizo y cómo se resolvió. El link va en el primer comentario.

---

## 01 · GiuCrew — `01-giucrew.png`

```
Mi proyecto más grande no es una demo: es la plataforma de pedidos de una hamburguesería, con 840 tests en verde.

El problema que resolvía: un local que tomaba pedidos por varios canales necesitaba estados de pedido, pagos en efectivo y Mercado Pago, reembolsos, comprobantes y un programa de puntos. Todo eso convive en el mismo lugar, y si una regla se escapa de la capa que le corresponde, la caja termina improvisando.

Por qué lo hice: quería aprender a modelar un negocio real de punta a punta. No una colección de CRUDs: un dominio con 17 entidades y reglas que se puedan defender en una entrevista o en producción.

Cómo lo resolví:
- .NET 10 con Clean Architecture y DDD.
- Máquinas de estado de pago separadas por método: un webhook duplicado de Mercado Pago no puede aprobar un pago que todavía no se cobró.
- Patrón Result para modelar errores sin usar excepciones como flujo.
- Validación del dinero en un solo lugar, en decimal, nunca en float.
- Backend con API y frontend en Blazor WebAssembly.

840 tests en cuatro proyectos: dominio, aplicación, Web API y Blazor. No probé solo el camino feliz.

Si estás construyendo un sistema con pagos o reglas de negocio que ya no entran en la cabeza, escribime. Me interesa el problema.

#dotnet #arquitectura #ddd #backend
```

**Primer comentario:** `Repo: https://github.com/rockyet12/Burguer-GIU · Portfolio: https://rockyet12.github.io/portfolio/`

---

## 02 · RepoLens — `02-repolens.png`

```
En RepoLens la IA escribe el resumen de la auditoría y no puede tocar el puntaje. A propósito.

El problema: casi todas las herramientas que miden la salud de un repositorio son una caja negra. Te dan un número, pero no podés ver de dónde salió. Y si el modelo de lenguaje decide parte de la nota, el número cambia entre ejecuciones. Un puntaje que no se puede reproducir no sirve para comparar repositorios ni para defender una mejora.

Por qué lo hice: quería una auditoría honesta. Cada punto rastreable hasta una regla que se pueda leer, que corra sin red y que no dependa de que un proveedor de IA responda.

Cómo lo resolví:
- Puntaje de 0 a 100 en 6 dimensiones: testing, estructura, documentación, automatización, dependencias e higiene.
- Todas las reglas corren offline. Con el modo demo no necesitás ni token de GitHub para probarlo.
- La IA es opcional: redacta el resumen en prosa y nunca suma ni resta puntos. Si falla, la auditoría se devuelve igual.
- Cada categoría tiene techo y el evaluador vuelve a recortar el total, así una regla con un bug no empuja la nota por encima de 100.
- Backend .NET 10 con Clean Architecture, frontend React 19 + TypeScript, Docker y CI en verde.

39 tests. Mismo repositorio, mismo número.

Si usás herramientas que te dan un score y no sabés cómo lo calculan, contame qué te gustaría poder auditar.

#dotnet #react #testing #ia
```

**Primer comentario:** `Repo con CI pública: https://github.com/rockyet12/RepoLens · Portfolio: https://rockyet12.github.io/portfolio/`

---

## 03 · JobHunter — `03-jobhunter.png`

```
Me cansé de leer ofertas de trabajo remotas en desorden. Por eso armé JobHunter.

El problema: cuando buscás trabajo remoto, el problema no es la cantidad de avisos. Es que la mayoría no encaja con tu perfil, está en otra región o pide presencial, y los vas descubriendo de a uno cuando ya perdiste media tarde.

Por qué lo hice: nació de mi propia búsqueda. Quería que cada oferta compitiera por mi atención con un número claro, no con una sensación.

Cómo lo resolví:
- Consulta 5 bolsas de trabajo remotas: Remotive, Jobicy, Arbeitnow, Himalayas y Remote OK.
- Descarta lo on-site e híbrido y filtra por región: LATAM, Americas, Worldwide y Argentina/Brasil.
- Puntúa cada aviso de 0 a 100 en 5 dimensiones: skills, rol, remoto/región, seniority y frescura.
- Devuelve veredictos StrongFit, GoodFit y Stretch. El que más me sirvió es Stretch: también te dice cuándo no.
- Guarda los resultados en SQLite y exporta reportes en Markdown, HTML y JSON.
- No scrapea LinkedIn: usa mi portfolio real más la API de GitHub y el export oficial de LinkedIn. Si un aviso no declara salario o fecha, el reporte pone un guion en vez de inventar un promedio.

358 tests en tres proyectos, con fixtures locales y sin red.

Si estás buscando remoto, ¿cuántas ofertas leíste esta semana sin saber si valían la pena?

#dotnet #remoto #busquedalaboral #producto
```

**Primer comentario:** `Repo: https://github.com/rockyet12/JobHunter · Portfolio: https://rockyet12.github.io/portfolio/`

---

## 04 · Gunter Bar — `04-gunterbar.png`

```
Gunter Bar tiene dos frontends distintos y una sola API detrás. Esa fue la decisión más importante del proyecto.

El problema: en un bar, el cliente y el vendedor necesitan cosas distintas del mismo sistema. Si los dos roles conviven en una sola interfaz, el código se llena de condicionales por tipo de usuario y la pantalla que ve el cliente termina mostrando botones que no debería.

Por qué lo hice: fue mi proyecto educativo full stack en la escuela técnica. Quería llevar arquitectura limpia, seguridad y operación a un caso real, no a un CRUD de ejemplo.

Cómo lo resolví:
- API en .NET 9 con 4 capas: dominio, aplicación, infraestructura y presentación.
- Dos frontends React + TypeScript independientes: uno para clientes (catálogo, carrito, pedidos) y otro para vendedores (gestión de productos y pedidos).
- La autorización se valida en el backend, no solo en la interfaz: si alguien llama al endpoint desde Postman, la regla sigue estando del lado del servidor.
- Autenticación JWT con refresh tokens, validación con FluentValidation y MySQL con EF Core.
- Health checks y métricas de Prometheus para pedidos, latencia y errores.
- Docker Compose levanta MySQL, la API y los dos frontends con un comando.

Costo asumido: dos aplicaciones para mantener. Beneficio: cada rol tiene una interfaz que solo muestra lo que puede hacer. Si no levanta con un comando, para mí no está terminado.

#dotnet #react #docker #arquitectura
```

**Primer comentario:** `Repo: https://github.com/rockyet12/Gunter-Bar · Portfolio: https://rockyet12.github.io/portfolio/`
