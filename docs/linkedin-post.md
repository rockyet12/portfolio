# Publicación para LinkedIn

> **Documento histórico (2026-12-11).** Las cifras de este archivo quedaron desactualizadas.
> Verificado hoy: GiuCrew 840 tests (Core 365, Application 154, Web API 195, Blazor 126),
> JobHunter 358, RepoLens 39. Para publicar, usá `docs/linkedin-posts.md`, que ya tiene los
> números vigentes y el texto actualizado.

Versión lista para copiar y pegar. Todas las cifras salen de correr los tests y los
audits, no de leer un README.

---

## Opción A — La que recomiendo (historia técnica con resultado)

Se publica como **texto plano, sin imagen**. LinkedIn favorece el texto que se lee
sin hacer clic.

```
Mi portafolio decía "277 tests en verde". Corrí los tests y eran 713.

Ese fue el primer bug que encontré, y estaba en mi propio portfolio.

Me puse a revisar cada número que mostraba el sitio contra el código real. Lo que apareció:

→ El proyecto había crecido de 277 a 713 tests, en cuatro proyectos de test (dominio, aplicación, Web API con integración y Blazor). La cifra del sitio estaba congelada hace meses.

→ Dos proyectos públicos de mi GitHub no estaban listados. Uno de ellos, un e-commerce en .NET con cuatro capas y 21 entidades de dominio.

→ El laboratorio de código citaba archivos que ya no existían después de un refactor. Los snippets mostraban código viejo que ya no coincidía con el repositorio.

→ Un audit de accesibilidad marcó 21 elementos con contraste insuficiente. Los números de línea del bloque de código tenían 1.35:1, o sea, prácticamente invisibles. Ahora pasa WCAG AA con 0 violaciones.

Y el más incómodo: los 156 tests de integración empezaron a fallar 150 de golpe. No era el código, era la base de datos de test que había quedado sucia por corridas anteriores interrumpidas. La recreé y volvieron a pasar los 156. Pero me llevó un rato entenderlo, porque el error real estaba escondido detrás de un mensaje genérico.

Lo que aprendí:

1. Un portafolio que miente es peor que no tener portafolio. Si un reclutador corre los tests y el número no coincide, perdiste la entrevista antes de empezar.

2. Las cifras se verifican ejecutando, no leyendo. Mi propio README tenía datos viejos y yo los estaba repitiendo.

3. La accesibilidad no es un extra. Un contraste de 1.35:1 se ve "bien" para quien lo diseñó y es ilegible para cualquiera más.

El sitio quedó con una sección nueva que muestra seis decisiones de ingeniería reales, cada una con su problema, la decisión, el tradeoff que asumí y el código que lo respalda.

Portafolio: https://rockyet12.github.io/portfolio/

#desarrollo #dotnet #react #portafolio #accesibilidad
```

---

## Opción B — Corta (para testear qué funciona)

```
Mi portafolio decía 277 tests. Corrí los tests y eran 713.

Así que revisé cada número del sitio contra el código real y encontré cuatro cosas mal:

- La cifra de tests estaba congelada hace meses
- Dos proyectos públicos no estaban listados
- El laboratorio de código mostraba archivos que ya no existen
- 21 elementos no pasaban contraste (uno estaba en 1.35:1)

Un portafolio que miente es peor que no tener portafolio.

Ahora el sitio pasa WCAG AA con 0 violaciones y cada cifra se puede verificar corriendo los tests.

https://rockyet12.github.io/portfolio/
```

---

## Opción C — Enfocada en el problema, no en mí

```
Publiqué un portafolio que decía tener 277 tests.

Cuando los corrí, eran 713.

El problema no era el número: era que llevaba meses sin verificar nada de lo que mostraba el sitio. Estaba repitiendo datos de un README viejo.

Esto es lo que cambié:

→ Cada cifra del portafolio ahora se obtiene ejecutando los tests, no leyendo documentación.

→ Agregué una sección donde cada proyecto muestra el problema que resolvía, la decisión que tomé, el costo de esa decisión y el código real.

→ Corrí un audit de accesibilidad. 21 elementos fallaban contraste, el peor en 1.35:1. Ahora pasa WCAG AA completo.

Por qué cuento esto: si vas a mostrar métricas en un portafolio, tienen que poder verificarse. Si no, no son métricas, son decoración.

https://rockyet12.github.io/portfolio/
```

---

## Cuál publicar

**Publicá la A.** La B sirve para dentro de dos semanas si querés comparar qué formato genera
más respuesta. La C es más "opinión" y funciona mejor una vez que tengas algo de audiencia.

---

## Antes de publicar: arreglar el perfil

Un post sin perfil preparado se pierde. Cinco minutos antes:

1. **Titular:** `Desarrollador Full Stack (.NET + React) · Arreglo y construyo sistemas que otros dejaron a medias · Remoto`

2. **Acerca de** (primeras tres líneas, que es todo lo que se ve sin "ver más"):

```
Arreglo y construyo sistemas .NET + React que otros dejaron a medias.

713 tests en verde en mi último proyecto. Docente de programación y desarrollador.

Trabajo 100% remoto, en horario de tarde-noche: doy clases por la mañana y desarrollo después.
```

3. **Destacado:** el portafolio y el repo de RepoLens.

4. **Sitio web:** `https://rockyet12.github.io/portfolio/`

---

## Después de publicar

- **Primeras 2 horas:** respondé cada comentario. LinkedIn mide la conversación temprana.
- **Mismo día:** comentá 10 publicaciones de gente de tu rubro. Trae más visitas que el post.
- **A los 3 días:** revisá las métricas. Si el post tuvo más de 500 impresiones, el formato funciona.

---

## Nota de verificación

Los datos citados se comprobaron en esta sesión: `dotnet test` en GiuCrew da 713 tests
en 4 proyectos; RepoLens da 38; el audit de axe-core pasa de 21 nodos con falla a 0
violaciones; el contraste del bloque de código estaba en 1.35:1.
