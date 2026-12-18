# Estrategia de contenido — Instagram y LinkedIn

> **Cifras vigentes (2026-12-11):** GiuCrew 840 tests, JobHunter 358, RepoLens 39.
> Este documento es anterior a esa corrida y puede citar números viejos; para publicar,
> usá `docs/linkedin-posts.md`.

Objetivo: conseguir clientes de desarrollo (freelance) y, en paralelo, visibilidad para un puesto remoto.
Este documento no es teoría: cada pieza se apoya en un proyecto y unas métricas que ya existen y se pueden verificar.

---

## 1. Posicionamiento

No compitas como "desarrollador junior que busca trabajo". Competí como alguien que resuelve un problema concreto:

> **"Arreglo y construyo sistemas .NET + React que otros equipos dejaron a medias."**

Por qué funciona:
- Hay mercado para "terminar lo que otro empezó" y casi nadie se posiciona así.
- Tus servicios ya están redactados en esa línea: backend, frontends, mantenimiento y correcciones, integración de IA.
- Te diferencia de los cientos de perfiles "Full Stack Developer | React | Node" que son intercambiables.

Tres clientes ideales, en orden de facilidad:

| Cliente | Qué necesita | Qué le mostrás |
| --- | --- | --- |
| Pyme o comercio | Un sistema interno que anda mal o a medias | Giu's Crew, Gunter Bar |
| Agencia chica | Reforzar backend .NET o un frontend React | RepoLens, Gunter Bar |
| Emprendedor técnico | Validar una idea rápido con IA | RepoLens (motor de reglas + IA opcional) |

---

## 2. Instagram (@rocky.tech777)

### Qué publicar
Cuatro formatos, en este orden de esfuerzo/retorno:

1. **Carrusel "cómo lo resolví"** (el que más convierte). Un problema real y la decisión técnica, en 5–7 placas.
2. **Reel de 20–40 segundos** grabando la pantalla: el sitio funcionando, el test pasando en verde, o el audit subiendo de score.
3. **Captura + texto** de un error y su arreglo. Barato de producir, alto en credibilidad.
4. **Antes/después** de una UI o de un audit de accesibilidad.

### Cuentas que sí funcionan, y por qué
- **Cuenta de proceso, no de resultado.** "Así lo hice" gana a "mirá lo lindo que quedó".
- **Mostrar el error primero.** Un bug y cómo lo encontraste retiene más que un logro.
- **Sin emojis de fuego ni frases motivacionales.** El público técnico las detecta como ruido.

### Cadencia realista
Con tus clases, 2 publicaciones por semana es sostenible. 3 es el techo antes de abandonar.
- Martes: una pieza técnica (carrusel o captura).
- Viernes: un Reel corto o un avance del portafolio.

### Estructura de un carrusel que funciona
1. **Placa 1:** el problema en una frase. "Este test estaba en verde y mentía."
2. **Placa 2:** el contexto. Qué se esperaba que hiciera.
3. **Placa 3:** el hallazgo. El código o el output real.
4. **Placa 4:** la decisión. Por qué elegiste ese arreglo y no otro.
5. **Placa 5:** el resultado. Test en verde, captura, número.
6. **Placa 6:** qué aprendiste, en una línea.
7. **Placa 7:** CTA suave. "Si tenés un sistema así, escribime."

---

## 3. Primeras 10 piezas (listas para producir)

Cada una sale de algo que ya pasó en tus repos. No hay que inventar nada.

| # | Formato | Tema | Gancho (primera línea) |
| --- | --- | --- | --- |
| 1 | Carrusel | El bug del `BindingFlags` en Giu's Crew | "Un test pasaba y no probaba nada. El flag ignoraba el método estático." |
| 2 | Reel | Recorrido del portafolio en 30 s | "Este es mi portafolio. Lo hice yo, del diseño al deploy." |
| 3 | Captura | 277 tests en verde | "277 tests. Los corrí antes de decir que funcionaba." |
| 4 | Carrusel | Patrón Result explicado simple | "Dejé de usar excepciones para todo. Esto es lo que hice." |
| 5 | Reel | RepoLens auditando un repo | "Pego una URL y me dice en 3 segundos qué le falta al repo." |
| 6 | Carrusel | Clean Architecture sin humo | "Qué capa va dónde, y por qué el dominio no conoce la base." |
| 7 | Captura | El audit de accesibilidad: 21 → 0 | "Mi sitio tenía 1.35:1 de contraste. Ahora pasa WCAG AA." |
| 8 | Carrusel | JWT con rotación de refresh | "El token no se guarda: se guarda su hash. Y si lo reusás, te deslogueo." |
| 9 | Reel | La API de Giu's Crew en Swagger | "Así se ve un caso de uso por endpoint." |
| 10 | Carrusel | Docencia como ventaja | "Dar clases me obliga a entender. Explicar Clean Architecture a un pibe de 17 te ordena la cabeza." |

---

## 4. LinkedIn

### Perfil (en este orden)
1. **Titular:** `Desarrollador Full Stack (.NET + React) · Arreglo y construyo sistemas que otros dejaron a medias · Remoto`
2. **Acerca de:** las tres primeras líneas son lo único que se ve sin "ver más". Poné ahí el posicionamiento y un número real: "713 tests en verde en mi último proyecto".
3. **Destacado:** el portafolio (https://rockyet12.github.io/portfolio/) y RepoLens (tu pieza más fuerte, con CI pública).
4. **Experiencia:** los tres puestos reales. En docencia, poné el número: 120+ materiales.
5. **Habilidades:** solo las que podés defender. C# , .NET, ASP.NET Core, EF Core, React, TypeScript, PostgreSQL, Docker, xUnit.

### Qué publicar
LinkedIn premia lo que enseña, no lo que presume.

- **1 publicación por semana**, texto plano, sin imagen o con una sola captura.
- Formato que rinde: "Hice X. Esto es lo que aprendí." + 3 bullets concretos.
- Comentá 10 publicaciones de gente de tu rubro por semana. El comentario trae más tráfico que la publicación.

---

## 5. El mensaje de contacto (lo que cierra un cliente)

Sin esto, ninguna red social sirve. Plantilla para mandar por LinkedIn o mail:

```
Asunto: ¿Tenés un sistema que necesita orden?

Hola [nombre]:

Vi que [algo concreto de su negocio o publicación]. Trabajo con .NET y React
y me especializo en tomar proyectos que ya existen y dejarlos andando:
bugs, tests, documentación.

Lo último que publiqué fue RepoLens: una herramienta que audita repos de
GitHub con un score determinístico. 38 tests y CI en verde, público:
github.com/rockyet12/RepoLens

Si tenés algo pendiente, te puedo dar un diagnóstico en una llamada de 20
minutos, sin costo.

Roque Rivas
rockyet12.github.io/portfolio
```

Reglas: un párrafo por idea, un link solo, cero "espero que estés bien".

---

## 6. Orden de ejecución

1. Pulir el perfil de LinkedIn (2 h) y pegarlo al portafolio.
2. Publicar las piezas 1, 3 y 7 (las que ya tenés hechas en los repos).
3. Mandar 10 mensajes con la plantilla a pymes y agencias.
4. Recién después, sostener la cadencia semanal.

El error más común es empezar publicando y nunca mandar mensajes. Publicar construye audiencia; **el mensaje consigue el cliente**.

---

## Notas de verificación

- No pude leer tu Instagram: requiere sesión y bloquea el acceso automatizado. Las recomendaciones de la sección 2 son de formato y estrategia, no un diagnóstico de lo que ya publicaste. Cuando quieras, mirá tu propio perfil y ajustamos.
- Todas las cifras citadas (38 tests de RepoLens, 277 de Giu's Crew, 120+ materiales, 21→0 violaciones de accesibilidad) se verificaron ejecutando los tests y los audits, no leyendo el README.
