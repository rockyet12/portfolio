# Contenido para "cazar" oportunidades — LinkedIn + Instagram

Objetivo: salir del modo "presentación" y entrar en modo "captura": piezas pensadas para
que un reclutador, un líder técnico o un cliente potencial haga clic, comente o escriba.
Las cifras salen de `src/lib/content.ts`, `decisions.ts`, `code-samples.ts` y `README.md`.
No se publica nada que no esté respaldado por el repo.

Complementa `docs/linkedin-recruiter-posts.md` (10 posts de posicionamiento). Este archivo
es para probar formatos más directos: lanzamiento, opinión, carrusel, video y mensajes.

---

## Reglas rápidas

- Publicar 2 veces por semana (martes y jueves), texto plano, sin markdown.
- El link va en el primer comentario, nunca en el cuerpo.
- Responder todo en las primeras 2 horas.
- Medir a las 48 h: impresiones, comentarios, clics al portafolio, mensajes nuevos.
- Si una pieza supera las 500 impresiones, repetir el formato con otro tema.
- CTA de bajo compromiso: "escribime", "te paso el repo", "lo vemos en 20 minutos".

---

## Pieza estrella — Post de lanzamiento (publicar primero)

**Por qué funciona:** cuenta un cambio real (perfil nuevo), muestra evidencia y pide una
acción concreta. Un reclutador entiende en 10 segundos qué hacés y qué buscás.

**Hook (primera línea, sola):**

```
Cambié mi perfil de LinkedIn por completo. Lo que más me costó fue sacar la parte vieja.
```

**Cuerpo listo para copiar:**

```
Cambié mi perfil de LinkedIn por completo. Lo que más me costó fue sacar la parte vieja.

Antes me presentaba como alguien que buscaba su primer empleo en soporte técnico. Eso ya no es lo que soy.

Hoy trabajo como desarrollador full stack con .NET y React, y doy clases de Programación Orientada a Objetos y Redes en una escuela técnica de Buenos Aires. Las dos cosas me mantienen del mismo lado: construir sistemas y explicar por qué funcionan.

Lo que tengo para mostrar, con números que se pueden correr:

GiuCrew: plataforma de pedidos en .NET 10 con Clean Architecture y DDD. 17 entidades de dominio y 840 tests en cuatro proyectos.

RepoLens: auditoría determinística de repositorios de GitHub. Score de 0 a 100 en 6 dimensiones; la IA escribe el resumen y nunca altera el puntaje. 39 tests y CI en verde.

JobHunter: buscador de empleo remoto que puntúa cada oferta de 0 a 100 contra un perfil real. 358 tests sobre 5 fuentes.

Gunter Bar: API .NET 9 en cuatro capas con dos frontends en React 19 y Docker Compose.

En docencia: más de 120 materiales escritos, 20 clases de POO y 9 módulos de Redes.

Busco mi primer rol remoto con .NET y React. Franja de 14 a 22 (GMT-3), inicio inmediato, part-time o full-time. Si tu equipo necesita a alguien que además de programar sepa explicar lo que hizo, escribime.

El portafolio completo queda en el primer comentario.
```

**Primer comentario:**

```
Portafolio con el detalle de cada proyecto y los tests: https://rockyet12.github.io/portfolio/
```

**Hashtags:** `#dotnet #react #desarrolloweb #remoto`

**Respaldo:** perfil y proyectos en `content.ts`; 840/358/39 tests; 120+ materiales, 20 clases y 9 módulos; disponibilidad 14–22 GMT-3.

---

## Variante A — Historia corta (para jueves)

**Hook:**

```
Mi primer proyecto de base de datos es de 2023. Hoy el que más me importa tiene 17 entidades y 840 tests.
```

**Cuerpo:**

```
Mi primer proyecto de base de datos es de 2023. Hoy el que más me importa tiene 17 entidades y 840 tests.

La diferencia no es el número de entidades. Es que ahora puedo cambiar una regla de pago un sábado a la noche y saber si rompí algo sin abrir la aplicación.

Aprender a escribir tests me llevó más tiempo que aprender C#. También me ahorró más noches que cualquier framework.

Si estás empezando y todavía no te engancha testear: no empieces por el test. Empezá por escribir una regla de negocio en un método que puedas llamar sin levantar la base.

El portafolio con el detalle queda en el primer comentario.
```

**Primer comentario:** `https://rockyet12.github.io/portfolio/`
**Hashtags:** `#dotnet #testing #backend #desarrolloweb`
**Respaldo:** BD-cine de 2023 (`otherProjects`), GiuCrew 17 entidades y 840 tests.

---

## Variante B — Opinión técnica (para generar comentarios)

**Hook:**

```
Un test que necesita internet no es un test. Es una moneda al aire.
```

**Cuerpo:**

```
Un test que necesita internet no es un test. Es una moneda al aire.

Los 39 tests de RepoLens corren sin red. El cliente de GitHub está detrás de una interfaz y en los tests se reemplaza por un doble que devuelve snapshots locales.

Eso cambia el significado del color rojo.

Antes, un test en rojo podía ser un límite de peticiones, un token vencido o GitHub lento. Tres causas, un solo color.

Ahora un rojo significa que rompí algo.

El costo es real: los fixtures envejecen y hay que actualizarlos cuando cambia la API. Es el precio de que el test dependa de mi código y no del clima.

Si tenés tests que fallan un martes cualquiera y nadie tocó nada, revisá si están saliendo a la red.

RepoLens con los tests y el CI a la vista queda en el primer comentario.
```

**Primer comentario:** `https://github.com/rockyet12/RepoLens`
**Hashtags:** `#testing #dotnet #calidaddesoftware #backend`

---

## Variante C — Para clientes (servicios)

**Hook:**

```
Tres señales de que tu sistema .NET necesita un rescate y no una reescritura.
```

**Cuerpo:**

```
Tres señales de que tu sistema .NET necesita un rescate y no una reescritura.

1. El dominio no compila sin la base de datos. Si la regla de negocio vive en el controlador o en el SQL, cada cambio es una apuesta.

2. Nadie sabe si un cambio rompe algo. No porque el equipo no quiera: porque no hay tests de las reglas que importan.

3. Levantar el proyecto localmente es una tarde. Si no arranca con un comando, el problema no es tu equipo: es cómo está armado.

Trabajo con proyectos que ya existen justamente ahí. Ordeno por capas, agrego tests sobre las reglas de negocio, documento lo que faltaba y dejo el proyecto levantando con Docker Compose.

Gunter Bar arranca con un comando y tiene health checks y métricas de Prometheus. GiuCrew tiene 840 tests y las reglas de pago separadas por método. No es magia: es decidir dónde va cada cosa.

Si tenés un sistema así y querés un diagnóstico, escribime y lo vemos en 20 minutos.

Más detalle en el primer comentario.
```

**Primer comentario:** `https://rockyet12.github.io/portfolio/`
**Hashtags:** `#dotnet #arquitectura #desarrollodesoftware #pymes`
**Nota:** este post no habla de un cliente real ni inventa resultados. Habla de señales técnicas y de proyectos propios publicados.

---

## Carrusel — 6 placas (LinkedIn documento / Instagram)

**Título:** "Cómo se ve un proyecto .NET que podés defender"

**Placa 1:**
```
Un dominio que no conoce la base.
GiuCrew tiene 17 entidades.
El dominio no referencia ningún framework.
```

**Placa 2:**
```
Las reglas viven donde dice la regla.
Transiciones de pago separadas por método de pago.
Un webhook duplicado de Mercado Pago no puede aprobar un pago que no se cobró.
```

**Placa 3:**
```
840 tests en cuatro proyectos.
Dominio 365, Aplicación 154, Web API 195, Blazor 126.
Todos en verde.
```

**Placa 4:**
```
Errores sin excepciones como flujo.
Patrón Result en los casos de uso.
El error es un valor, no una interrupción.
```

**Placa 5:**
```
Dos frontends, una API.
Gunter Bar: React 19 para clientes y React 19 para vendedores.
La autorización se valida en el backend.
```

**Placa 6:**
```
Si no levanta con un comando, no está terminado.
Docker Compose + health checks + Prometheus.
El portafolio con todo: rockyet12.github.io/portfolio/
```

**Texto de acompañamiento:**

```
No necesito un proyecto perfecto para mostrar cómo trabajo. Necesito que cada decisión se pueda explicar.

GiuCrew: 840 tests y 17 entidades de dominio.
Gunter Bar: API .NET 9, dos frontends React 19, Docker Compose.
RepoLens: 39 tests, score determinístico y CI en verde.

Si te sirve el formato, escribime y te paso el detalle.
```

---

## Guion de video corto (20–30 s) — para Instagram / video de LinkedIn

**Objetivo:** mostrar que el portafolio es real y verificable.

| Tiempo | Plano | Texto en pantalla / voz |
| --- | --- | --- |
| 0–3 s | Pantalla del portafolio en el navegador | "Este es mi portafolio. Lo hice yo, del diseño al deploy." |
| 3–8 s | Scroll a la sección de proyectos | "Cuatro proyectos con tests que se pueden correr." |
| 8–13 s | Terminal corriendo los tests de GiuCrew | "840 tests en verde. No es una captura: es el comando." |
| 13–18 s | RepoLens auditando un repo | "39 tests y un score que sale de reglas, no de una IA." |
| 18–23 s | Sección de docencia | "Y doy clases de POO y Redes en una escuela técnica." |
| 23–28 s | Cierre con el link | "Portafolio y repos en la bio. Busco mi primer rol remoto." |

**Caption:**

```
No alcanza con decir "tengo un portafolio".
En este video corro los tests que sostienen cada número del sitio.

GiuCrew: 840 tests. RepoLens: 39 tests y CI en verde. JobHunter: 358 tests.
Y 120 materiales de clase que se usan todas las mañanas.

Portafolio: https://rockyet12.github.io/portfolio/
```

---

## Comentarios para dejar en posts de otros (aportar, no promocionar)

1. "Lo que más me cambió en .NET fue dejar de preguntar en qué capa va una clase y empezar a preguntar en qué capa vive la regla. Si el dominio referencia el framework, la respuesta ya está mal."
2. "Para mí el test más útil no es el que cubre el camino feliz. Es el que reproduce el bug que te costó un sábado."
3. "Un refresh token rotativo sin detección de reuso es medias. Si un token robado puede vivir siete días, la rotación no te salvó."
4. "En APIs con más de un consumidor, el contrato se rompe antes por un campo que pasó a nulo que por un endpoint nuevo."
5. "Si tu app no arranca con un comando, el README no es documentación: es una lista de deseos."

---

## Seguimiento de 48 horas (cómo convertir una pieza en conversación)

### Tabla de métricas (anotar a las 48 h)

| Métrica | Meta mínima | Qué hacer si no llega |
| --- | --- | --- |
| Impresiones | 500 | Cambiar el hook, no el tema |
| Comentarios | 5 | Hacer una pregunta concreta al final del cuerpo |
| Clics al portafolio | 10 | Revisar que el link del primer comentario esté pegado |
| Mensajes nuevos | 2 | Mandar 10 mensajes directos (parte 2) |

### Mensaje directo a reclutador (después de una publicación)

```
Hola [nombre]:

Vi que buscás [puesto]. Trabajo con .NET y React y tengo un portafolio con proyectos
que se pueden revisar: GiuCrew (840 tests) y RepoLens (CI en verde).

Trabajo 100% remoto, de 14 a 22 (GMT-3). Doy clases por la mañana.

¿Te sirve que te mande el CV?
```

### Mensaje a cliente potencial

```
Hola [nombre]:

Vi [algo concreto de su negocio]. Trabajo con .NET y React y me especializo en
tomar sistemas que ya existen y dejarlos ordenados: bugs, tests, documentación.

Te puedo dar un diagnóstico en una llamada de 20 minutos, sin costo.
```

---

## Orden sugerido

1. Publicar la **Pieza estrella** un martes a la mañana y pegar el primer comentario en el momento.
2. Jueves: **Variante B** (opinión) para disparar comentarios.
3. Semana siguiente: **Variante A** (historia) y **Variante C** (clientes).
4. En paralelo: 10 comentarios por semana en posts de tu rubro y 10 mensajes directos.
5. A las dos semanas: revisar qué hook tuvo más impresiones y repetir el formato con otro proyecto.
