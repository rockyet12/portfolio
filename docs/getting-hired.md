# Cómo usar el portafolio para conseguir trabajo

> **Cifras vigentes (2026-12-11):** GiuCrew 840 tests (Core 365, Application 154, Web API 195,
> Blazor 126), JobHunter 358, RepoLens 39. Las plantillas de este documento pueden citar
> números anteriores; actualizalas antes de enviarlas.

Dos objetivos distintos, dos estrategias distintas. El error más común es hacer solo
el primero y esperar que llegue el segundo.

- **Anunciar** = hacer que el portafolio exista para otros.
- **Postularte** = usarlo como prueba cuando ya hay una oportunidad.

El anuncio sin postulaciones no da trabajo. Las postulaciones sin anuncio funcionan, pero
tardan más.

---

## Parte 1 — Anunciar

### 1.1 LinkedIn (lo que más rinde)

**Publicación de presentación** (el post que ya tenés en `linkedin-post.md`): cuenta cómo
corregiste los datos del portafolio. Funciona porque enseña algo, no porque pida trabajo.

**Lo que la gente no hace y debería:** publicar el portafolio **dos veces**, con dos ángulos.

| Cuándo | Ángulo | Ejemplo de apertura |
|---|---|---|
| Semana 1 | Técnico: un aprendizaje | "Mi portafolio decía 277 tests. Corrí los tests y eran 713." |
| Semana 3 | Práctico: qué podés resolver | "Seis decisiones de ingeniería que tomé y por qué las tomé." |

**En el perfil, tres cambios de cinco minutos:**

1. Titular con el servicio, no con el cargo:
   `Desarrollador Full Stack (.NET + React) · Arreglo y construyo sistemas que otros dejaron a medias · Remoto`

2. Sección **Destacados** con el portafolio y RepoLens. Es lo que se ve arriba del perfil.

3. Campo **Sitio web** con la URL. Es lo que un reclutador busca cuando algo le interesa.

### 1.2 GitHub

El perfil es la segunda cosa que miran. Tres ajustes:

- **Biografía:** `Full Stack .NET + React · 713 tests en verde en mi último proyecto`
- **Fijar repositorios:** RepoLens, GiuCrew, el portafolio. Se fijan desde el perfil → "Customize your pins".
- **README del perfil:** el repo `rockyet12/rockyet12` se muestra arriba del perfil. Es el mejor lugar para poner el link al portafolio.

### 1.3 Dónde más

- **CV en PDF:** descargalo desde `/cv` y usalo en cada postulación.
- **Firma de email:** una línea con el link.
- **Grupos y comunidades:** .NET Argentina, React BA, meetups de la zona. Un comentario útil con el perfil activo trae más que un post.

**Lo que no vale la pena:** pagar publicidad para un perfil junior. El retorno es casi nulo.

---

## Parte 2 — Postularte

### 2.1 La regla que cambia todo

**No mandes el link solo. Mandá el link con contexto.**

Quien recibe 80 CVs no va a leer tu portafolio. Va a leer el primer párrafo del mensaje.
Si en ese párrafo no hay algo que le sirva a él, no hace clic.

### 2.2 Mensaje de postulación (para LinkedIn o email)

```
Asunto: Desarrollador .NET + React — [nombre del puesto]

Hola [nombre]:

Vi la búsqueda de [puesto]. Trabajo con .NET y React, y me interesa
especialmente [algo concreto de la empresa: su producto, su stack, algo
que publicaron].

Un caso parecido al que necesitan: en GiuCrew construí el flujo de pagos
con dos métodos (efectivo y Mercado Pago) y estados separados por método,
para que un webhook duplicado no pudiera aprobar un pago que no se cobró.
713 tests en verde, cuatro proyectos de test.

Portafolio con el detalle: https://rockyet12.github.io/portfolio/

Trabajo 100% remoto, de tarde-noche: doy clases por la mañana.

¿Te sirve que te mande el CV?

Roque Rivas
```

**Por qué funciona:** tiene un problema concreto resuelto y un resultado medible. Nada
de "soy proactivo y me adapto".

### 2.3 Dónde postularte

En orden de retorno real para un junior:

1. **Contacto directo al que decide.** Buscá en LinkedIn a la persona de RRHH o al líder
   técnico de la empresa y escribile. Tasa de respuesta mucho más alta que por la web.
2. **Búsquedas de LinkedIn con "remoto" y "junior".** Filtrá por "menos de 10 postulantes"
   para llegar temprano.
3. **Compute de comunidades.** Muchos trabajos nunca se publican: se preguntan en un grupo.
4. **Freelance:** Workana, Upwork. Acá el portafolio pesa muchísimo porque no hay entrevista previa.

### 2.4 Cómo mencionar el portafolio en una entrevista

No digas "tengo un portafolio". Decí esto:

> "En el portafolio hay una sección que se llama «Cómo resuelvo problemas». Cada caso
> muestra el problema, la decisión, el tradeoff que asumí y el código. Si querés, te
> muestro el de los pagos, que es el que más se parece a lo que hace la empresa."

Eso cambia la conversación: pasás de pedir trabajo a explicar cómo pensás.

**La pregunta que te van a hacer:** "¿por qué elegiste esta tecnología?"
Tenés respuesta para cada decisión, con su costo asumido. Es exactamente lo que un
entrevistador técnico quiere escuchar.

---

## Parte 3 — Los números reales

Para que sepas qué esperar y no te desmotives:

| Acción | Respuesta esperada |
|---|---|
| 10 postulaciones por la web | 1 respuesta, con suerte |
| 10 mensajes directos a personas | 2 o 3 respuestas |
| 1 post técnico en LinkedIn | Alcance, pero no trabajo directo |

**La conclusión:** los mensajes directos tienen entre 3 y 5 veces más retorno que
postularse por formularios. Si tenés una hora por día, usá 40 minutos en mensajes.

---

## Orden concreto para esta semana

- [ ] Actualizar titular, Destacados y Sitio web en LinkedIn (15 min)
- [ ] Actualizar bio y repos fijados en GitHub (10 min)
- [ ] Publicar el post de `linkedin-post.md` (5 min)
- [ ] Elegir 10 empresas y escribir un mensaje personalizado a cada una (1 hora)
- [ ] Bajar el CV desde `/cv` y guardarlo en el teléfono (2 min)

**Lo más importante:** los 10 mensajes. El resto es preparación para que esos mensajes
se sostengan cuando alguien haga clic.

---

## Datos verificados que podés citar

- **713 tests** en GiuCrew, en cuatro proyectos (Core 320, Web API 156, Application 136, Blazor 101).
- **38 tests** en RepoLens, repositorio público con CI en verde.
- **17 entidades** de dominio con invariantes.
- **0 violaciones** de accesibilidad en el portafolio (axe-core, WCAG AA).
- Disponibilidad: **100% remoto, 14 a 22 hs (GMT-3)**.

Actualizados al 1 de diciembre de 2026, ejecutando los tests, no leyendo el README.
