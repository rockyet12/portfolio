export type Lang = "es" | "en";

export type L = Record<Lang, string>;

export const profile = {
  name: "Roque J. Rivas",
  handle: "rockyet12",
  role: {
    es: "Desarrollador Full Stack · Docente",
    en: "Full Stack Developer · Teacher",
  } satisfies L,
  location: {
    es: "Buenos Aires, Argentina · Remoto",
    en: "Buenos Aires, Argentina · Remote",
  } satisfies L,
  email: "rocky.tech7777@gmail.com",
  phone: "(54) 11 3793-1152",
  // PENDIENTE DE CONFIRMAR: WhatsApp en Argentina usa el formato móvil 54911...
  // Hoy el sitio arma wa.me/541137931152 con este número tal como está en el CV.
  // Si resulta ser una línea fija o el móvil sin el 9, actualizar acá (y verificar
  // que tel: siga funcionando). No se cambió a ciegas.
  phoneHref: "+541137931152",
  github: "https://github.com/rockyet12",
  githubHandle: "github.com/rockyet12",
  linkedin: "https://www.linkedin.com/in/roque-rivas-777-rg",
  instagram: "https://www.instagram.com/rocky.tech777",
  games: "https://rockyet12.github.io/rockyet-games/",
};

export type SocialLink = {
  key: "github" | "linkedin" | "instagram" | "games";
  label: string;
  href: string;
  handle?: string;
};

const allSocials: SocialLink[] = [
  { key: "github", label: "GitHub", href: profile.github, handle: "rockyet12" },
  { key: "linkedin", label: "LinkedIn", href: profile.linkedin, handle: "LinkedIn" },
  { key: "instagram", label: "Instagram", href: profile.instagram, handle: "@rocky.tech777" },
  { key: "games", label: "Rockyet Games", href: profile.games, handle: "Rockyet Games" },
];

export const socials: SocialLink[] = allSocials.filter((s) => Boolean(s.href));

export const nav = {
  about: { es: "Sobre mí", en: "About" } as L,
  services: { es: "Servicios", en: "Services" } as L,
  work: { es: "Proyectos", en: "Work" } as L,
  stack: { es: "Stack", en: "Stack" } as L,
  problems: { es: "Problemas", en: "Problems" } as L,
  lab: { es: "Código", en: "Code" } as L,
  teaching: { es: "Docencia", en: "Teaching" } as L,
  contact: { es: "Contacto", en: "Contact" } as L,
};

export type Service = {
  number: string;
  title: L;
  body: L;
  deliverables: L[];
  icon: "server" | "browser" | "layers" | "database";
};

export const services: Service[] = [
  {
    number: "01",
    icon: "server",
    title: { es: "Backend y APIs", en: "Backend & APIs" },
    body: {
      es: "Diseño y construyo APIs en .NET con las que otros equipos pueden trabajar: autenticación, roles, validación y datos bien modelados.",
      en: "I design and build .NET APIs other teams can work with: authentication, roles, validation and well-modelled data.",
    },
    deliverables: [
      { es: "APIs REST con Clean Architecture", en: "REST APIs with Clean Architecture" },
      { es: "Autenticación JWT y roles", en: "JWT auth and roles" },
      { es: "PostgreSQL / MySQL con EF Core", en: "PostgreSQL / MySQL with EF Core" },
      { es: "Tests automatizados", en: "Automated tests" },
    ],
  },
  {
    number: "02",
    icon: "browser",
    title: { es: "Frontends en React", en: "React frontends" },
    body: {
      es: "Interfaces con React, Next.js y TypeScript: rápidas, accesibles y responsivas, conectadas a tu API o a la que construyamos juntos.",
      en: "Interfaces with React, Next.js and TypeScript: fast, accessible and responsive, wired to your API or to one we build together.",
    },
    deliverables: [
      { es: "React 19 / Next.js", en: "React 19 / Next.js" },
      { es: "TypeScript de punta a punta", en: "End-to-end TypeScript" },
      { es: "Diseño responsivo y accesible", en: "Responsive and accessible UI" },
      { es: "Formularios validados", en: "Validated forms" },
    ],
  },
  {
    number: "03",
    icon: "layers",
    title: { es: "Mantenimiento y correcciones", en: "Maintenance & fixes" },
    body: {
      es: "Tomo proyectos que ya existen y los ordeno: arreglo bugs, agrego tests, mejoro el rendimiento y documento lo que faltaba.",
      en: "I take over existing projects and tidy them up: fix bugs, add tests, improve performance and document what was missing.",
    },
    deliverables: [
      { es: "Diagnóstico y plan de trabajo", en: "Diagnosis and work plan" },
      { es: "Corrección de bugs", en: "Bug fixing" },
      { es: "Tests de regresión", en: "Regression tests" },
      { es: "Documentación técnica", en: "Technical documentation" },
    ],
  },
  {
    number: "04",
    icon: "database",
    title: { es: "Integración con IA", en: "AI integration" },
    body: {
      es: "Sumo IA a productos que ya funcionan: búsqueda semántica, resúmenes automáticos o asistentes, con un alcance claro y medible.",
      en: "I add AI to products that already work: semantic search, automatic summaries or assistants, with a clear, measurable scope.",
    },
    deliverables: [
      { es: "OpenAI / Claude API", en: "OpenAI / Claude API" },
      { es: "RAG sobre tus datos", en: "RAG over your data" },
      { es: "Evaluación de resultados", en: "Result evaluation" },
      { es: "Costos bajo control", en: "Costs under control" },
    ],
  },
];


export type Project = {
  slug: string;
  name: string;
  tagline: L;
  summary: L;
  status: L;
  statusTone: "active" | "done" | "learning";
  stack: string[];
  highlights: L[];
  metrics?: { value: string; label: L }[];
  repo?: string;
  demo?: string;
  private?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "jobhunter",
    name: "JobHunter",
    tagline: {
      es: "Buscador de empleos remotos que puntúa cada oferta de 0 a 100 contra tu perfil real.",
      en: "Remote job finder that scores every listing from 0 to 100 against your real profile.",
    },
    summary: {
      es: "Buscador de empleos 100% remotos en .NET 10 con Clean Architecture: Domain, Application, Infrastructure y una Web con Minimal API más SPA estática. Consulta cinco bolsas de trabajo, filtra por región y puntúa cada aviso de 0 a 100 contra el perfil real del portfolio, enriquecido con GitHub y el export oficial de LinkedIn, sin inventar datos que el aviso no declara. Los resultados se guardan en SQLite y se exportan como reportes Markdown, HTML y JSON.",
      en: "A 100% remote job finder on .NET 10 with Clean Architecture: Domain, Application, Infrastructure and a Web layer with a Minimal API plus a static SPA. It queries five job boards, filters by region and scores each listing from 0 to 100 against the real portfolio profile, enriched with GitHub and the official LinkedIn export, never inventing data the listing does not declare. Results are stored in SQLite and exported as Markdown, HTML and JSON reports.",
    },
    status: {
      es: "Publicado · 358 tests en verde",
      en: "Published · 358 tests green",
    },
    statusTone: "active",
    stack: [".NET 10", "C#", "Clean Architecture", "Minimal APIs", "SQLite", "xUnit", "JavaScript"],
    highlights: [
      {
        es: "Cinco bolsas de trabajo (Remotive, Jobicy, Arbeitnow, Himalayas, Remote OK) con filtro remoto por región: LATAM, Americas, Worldwide y Argentina/Brasil. Lo on-site e híbrido se descarta.",
        en: "Five job boards (Remotive, Jobicy, Arbeitnow, Himalayas, Remote OK) with remote-by-region filtering: LATAM, Americas, Worldwide and Argentina/Brazil. On-site and hybrid roles are discarded.",
      },
      {
        es: "Score 0–100 determinístico en cinco dimensiones (skills, rol, remoto/región, seniority y frescura) con veredictos StrongFit, GoodFit y Stretch.",
        en: "Deterministic 0–100 score across five dimensions (skills, role, remote/region, seniority and freshness) with StrongFit, GoodFit and Stretch verdicts.",
      },
      {
        es: "El perfil sale del portfolio real y se enriquece con la API de GitHub y el export oficial de LinkedIn; nunca se scrapea LinkedIn.",
        en: "The profile comes from the real portfolio and is enriched with the GitHub API and the official LinkedIn export; LinkedIn is never scraped.",
      },
      {
        es: "358 tests en tres proyectos (Sources, Scoring y Web), con fixtures locales, sin red y en verde.",
        en: "358 tests across three projects (Sources, Scoring and Web), using local fixtures, no network, all green.",
      },
      {
        es: "Reportes accionables en Markdown, HTML y JSON, con SQLite para persistir avisos y un guion cuando el aviso no declara salario o fecha.",
        en: "Actionable Markdown, HTML and JSON reports, SQLite to persist listings, and a dash when a listing does not declare salary or date.",
      },
    ],
    metrics: [
      { value: "358", label: { es: "tests", en: "tests" } },
      { value: "5", label: { es: "fuentes", en: "sources" } },
      { value: "5", label: { es: "dimensiones", en: "dimensions" } },
    ],
    repo: "https://github.com/rockyet12/JobHunter",
    featured: true,
  },
  {
    slug: "repolens",
    name: "RepoLens",
    tagline: {
      es: "Auditoría determinística de repositorios de GitHub: un score 0–100 con hallazgos accionables.",
      en: "Deterministic auditing for GitHub repositories: a 0–100 score with actionable findings.",
    },
    summary: {
      es: "Herramienta que analiza cualquier repositorio de GitHub y le asigna un puntaje sobre 100 en seis dimensiones: testing, estructura, documentación, automatización, dependencias e higiene. El score lo produce un motor de reglas que corre sin red, así que el mismo repositorio siempre obtiene el mismo número. Una capa opcional de IA escribe un resumen, pero nunca altera el puntaje: la nota queda auditable. Backend en .NET 10 con Clean Architecture y frontend en React 19 + TypeScript.",
      en: "A tool that analyses any GitHub repository and scores it out of 100 across six dimensions: testing, structure, documentation, automation, dependencies and hygiene. The score comes from a rule engine that runs offline, so the same repository always gets the same number. An optional AI layer writes a summary but never changes the score: the result stays auditable. .NET 10 backend with Clean Architecture and a React 19 + TypeScript frontend.",
    },
    status: {
      es: "Publicado · CI en verde · 39 tests",
      en: "Published · CI green · 39 tests",
    },
    statusTone: "active",
    stack: [".NET 10", "ASP.NET Core", "Clean Architecture", "React 19", "TypeScript", "Docker", "GitHub Actions", "OpenAI"],
    highlights: [
      {
        es: "Motor de reglas determinístico: mismo repositorio, mismo score. La IA escribe prosa y nunca suma puntos.",
        en: "Deterministic rule engine: same repository, same score. The AI writes prose and never adds points.",
      },
      {
        es: "39 tests sobre reglas, evaluador, parser y caso de uso con dobles de prueba, sin tocar la red.",
        en: "39 tests across rules, evaluator, parser and the use case, using test doubles and no network.",
      },
      {
        es: "Clean Architecture con dependencias hacia adentro: el dominio no referencia ningún framework.",
        en: "Clean Architecture with inward dependencies: the domain references no framework.",
      },
      {
        es: "Cliente de GitHub con reintentos y backoff, más un modo demo offline que funciona sin token.",
        en: "GitHub client with retries and backoff, plus an offline demo mode that needs no token.",
      },
      {
        es: "Docker y CI en GitHub Actions verificados: imagen construida y contenedor probado de punta a punta.",
        en: "Docker and GitHub Actions verified: image built and container tested end to end.",
      },
    ],
    metrics: [
      { value: "39", label: { es: "tests", en: "tests" } },
      { value: "6", label: { es: "dimensiones", en: "dimensions" } },
      { value: "100", label: { es: "puntos", en: "points" } },
    ],
    repo: "https://github.com/rockyet12/RepoLens",
    featured: true,
  },
  {
    slug: "gius-crew",
    name: "GiuCrew",
    tagline: {
      es: "Plataforma de pedidos para una hamburguesería, con lógica de negocio bien modelada.",
      en: "Ordering platform for a burger shop, with well-modelled business logic.",
    },
    summary: {
      es: "Aplicación completa en .NET 10 con Clean Architecture y DDD: dominio, Web API y frontend Blazor WebAssembly, más contratos compartidos. El dominio modela pedidos, pagos, reembolsos, comprobantes y un programa de puntos con invariantes propias. Cada regla se cubre con pruebas antes de avanzar, y las transiciones de estado se validan por método de pago.",
      en: "A complete .NET 10 application with Clean Architecture and DDD: domain, Web API and a Blazor WebAssembly frontend, plus shared contracts. The domain models orders, payments, refunds, receipts and a loyalty program with its own invariants. Every rule is covered by tests before moving on, and state transitions are validated per payment method.",
    },
    status: {
      es: "Dominio, API y Blazor · 840 tests en verde",
      en: "Domain, API and Blazor · 840 tests green",
    },
    statusTone: "active",
    stack: [".NET 10", "C#", "Clean Architecture", "DDD", "Blazor WASM", "xUnit", "Moq", "PostgreSQL"],
    highlights: [
      {
        es: "17 entidades de dominio con validaciones encapsuladas e invariantes protegidas.",
        en: "17 domain entities with encapsulated validation and protected invariants.",
      },
      {
        es: "840 pruebas automatizadas en cuatro proyectos de test: dominio, aplicación, Web API con integración y Blazor, todas en verde.",
        en: "840 automated tests across four test projects: domain, application, Web API integration and Blazor, all green.",
      },
      {
        es: "Patrón Result para modelar errores sin usar excepciones como flujo de control.",
        en: "Result pattern to model errors without using exceptions as control flow.",
      },
      {
        es: "Un handler por caso de uso y contratos de persistencia desacoplados de la infraestructura.",
        en: "One handler per use case and persistence contracts decoupled from infrastructure.",
      },
      {
        es: "Ciclo de vida de pagos separado del estado del pedido, con historial de transiciones.",
        en: "Payment lifecycle kept separate from order state, with a full transition history.",
      },
    ],
    metrics: [
      { value: "17", label: { es: "entidades", en: "entities" } },
      { value: "840", label: { es: "tests", en: "tests" } },
      { value: "71", label: { es: "commits", en: "commits" } },
    ],
    // Repositorio privado (rockyet12/platform). Se pide el código por email.
    private: true,
    featured: true,
  },
  {
    slug: "gunter-bar",
    name: "Gunter Bar",
    tagline: {
      es: "Sistema de gestión para un bar: catálogo, carrito, pedidos y panel de vendedor.",
      en: "Bar management system: catalog, cart, orders and a seller dashboard.",
    },
    summary: {
      es: "Aplicación full-stack con API en .NET 9 y dos frontends en React 19 + TypeScript: uno para clientes y otro para vendedores. La API sigue Clean Architecture con un patrón de casos de uso, autenticación JWT con refresh tokens, validación con FluentValidation y persistencia en MySQL. Incluye health checks y métricas con Prometheus, y todo se levanta con Docker Compose.",
      en: "Full-stack application with a .NET 9 API and two React 19 + TypeScript frontends: one for customers and one for sellers. The API follows Clean Architecture with a use-case pattern, JWT authentication with refresh tokens, FluentValidation and MySQL persistence. It includes health checks and Prometheus metrics, and everything runs with Docker Compose.",
    },
    status: { es: "Funcional · en pulido", en: "Working · being polished" },
    statusTone: "active",
    stack: [".NET 9", "ASP.NET Core", "Casos de uso", "EF Core", "MySQL", "JWT", "React 19", "TypeScript", "Vite", "Docker"],
    highlights: [
      {
        es: "API en cuatro capas (Domain, Application, Infrastructure, Presentation) con 7 controladores.",
        en: "Four-layer API (Domain, Application, Infrastructure, Presentation) with 7 controllers.",
      },
      {
        es: "Autenticación JWT con refresh tokens, validación con FluentValidation y manejo de errores centralizado.",
        en: "JWT authentication with refresh tokens, FluentValidation and centralized error handling.",
      },
      {
        es: "Dos aplicaciones React 19 independientes según el rol del usuario, sobre la misma API.",
        en: "Two independent React 19 apps by user role, both consuming the same API.",
      },
      {
        es: "Health checks y métricas de Prometheus para pedidos, latencia y errores.",
        en: "Health checks and Prometheus metrics for orders, latency and errors.",
      },
      {
        es: "Docker Compose con MySQL, API y ambos frontends listos para levantar con un comando.",
        en: "Docker Compose with MySQL, the API and both frontends running with a single command.",
      },
    ],
    metrics: [
      { value: "14k", label: { es: "líneas C#", en: "C# lines" } },
      { value: "7", label: { es: "controladores", en: "controllers" } },
      { value: "2", label: { es: "frontends", en: "frontends" } },
    ],
    // Repositorio privado (rockyet12/Gunter-Bar). Se pide el código por email.
    private: true,
    featured: true,
  },
  {
    slug: "blazor-jwt",
    name: "BlazorJwtDemo",
    tagline: {
      es: "Autenticación JWT completa en .NET 10 con Blazor y panel de administración.",
      en: "Complete JWT authentication on .NET 10 with Blazor and an admin panel.",
    },
    summary: {
      es: "Demo full-stack que implementa el ciclo de vida completo de los tokens: access token de 15 minutos, refresh de 7 días con rotación y detección de reutilización, hash SHA-256 en base de datos y bloqueo de cuentas. Incluye API con Minimal APIs, interfaz Blazor y panel de administración por roles.",
      en: "Full-stack demo implementing the full token lifecycle: 15-minute access tokens, 7-day refresh tokens with rotation and reuse detection, SHA-256 hashing in the database and account lockout. It ships an API built with Minimal APIs, a Blazor UI and a role-based admin panel.",
    },
    status: { es: "Completo · código a pedido", en: "Complete · code on request" },
    statusTone: "done",
    stack: [".NET 10", "Blazor", "Minimal APIs", "Identity", "JWT", "EF Core", "SQLite", "Scalar", "xUnit"],
    highlights: [
      {
        es: "Rotación de refresh tokens con detección de reutilización.",
        en: "Refresh token rotation with reuse detection.",
      },
      {
        es: "Bloqueo de cuenta tras 5 intentos fallidos y rate limiting por IP.",
        en: "Account lockout after 5 failed attempts and per-IP rate limiting.",
      },
      {
        es: "Panel de administración con métricas, búsqueda paginada y gestión de roles.",
        en: "Admin panel with metrics, paginated search and role management.",
      },
      {
        es: "Rate limiting por IP con ventana fija para proteger login y registro.",
        en: "Per-IP fixed-window rate limiting protecting login and registration.",
      },
      {
        es: "Documentación interactiva de la API con OpenAPI y Scalar.",
        en: "Interactive API documentation with OpenAPI and Scalar.",
      },
    ],
    private: true,
    featured: true,
  },
  {
    slug: "agua-vida",
    name: "AguaVida",
    tagline: {
      es: "Reporte ciudadano de problemas de agua con mapa, fotos y geolocalización.",
      en: "Citizen reporting of water issues with a map, photos and geolocation.",
    },
    summary: {
      es: "Aplicación web para reportar fugas y problemas de suministro. Backend en Node.js con Firebase (Auth y Firestore), frontend en HTML, CSS y JavaScript con Bootstrap, y un mapa interactivo con Leaflet y OpenStreetMap. Incluye subida de hasta cinco fotos por reporte y una API REST documentada.",
      en: "Web app to report leaks and supply problems. Node.js backend with Firebase (Auth and Firestore), an HTML/CSS/JavaScript frontend with Bootstrap, and an interactive map built on Leaflet and OpenStreetMap. It supports up to five photos per report and a documented REST API.",
    },
    status: { es: "Desplegado y operativo", en: "Deployed and running" },
    statusTone: "done",
    stack: ["Node.js", "Express", "Firebase Auth", "Firestore", "Leaflet", "Bootstrap", "JavaScript"],
    highlights: [
      {
        es: "Autenticación con Firebase Auth y persistencia en Firestore.",
        en: "Authentication with Firebase Auth and Firestore persistence.",
      },
      {
        es: "Mapa interactivo y geolocalización de cada reporte.",
        en: "Interactive map and geolocation for every report.",
      },
      {
        es: "Subida de imágenes con validación de tamaño y tipo.",
        en: "Image uploads with size and type validation.",
      },
      {
        es: "API REST con más de 12 endpoints documentados y probados.",
        en: "REST API with 12+ documented and tested endpoints.",
      },
    ],
    repo: "https://github.com/rockyet12/AguaVida-",
    demo: "https://aguavida.vercel.app",
    featured: true,
  },
  {
    slug: "cocina",
    name: "Cocina",
    tagline: {
      es: "API de recetas con REST y GraphQL sobre Clean Architecture.",
      en: "Recipe API with REST and GraphQL on top of Clean Architecture.",
    },
    summary: {
      es: "Proyecto pensado para enseñar cómo se estructura una solución .NET en capas: dominio, aplicación con validadores y DTOs, infraestructura con EF Core y MySQL, y presentación MVC. Expone los mismos datos por REST y por GraphQL con HotChocolate.",
      en: "A project built to teach how a layered .NET solution is structured: domain, application with validators and DTOs, infrastructure with EF Core and MySQL, and an MVC presentation layer. The same data is exposed through REST and GraphQL with HotChocolate.",
    },
    status: { es: "Completo · material de clase", en: "Complete · class material" },
    statusTone: "done",
    stack: [".NET", "ASP.NET Core MVC", "HotChocolate", "GraphQL", "EF Core", "MySQL"],
    highlights: [
      {
        es: "Cinco proyectos separados por responsabilidad.",
        en: "Five projects split by responsibility.",
      },
      {
        es: "REST y GraphQL (queries y mutations) sobre el mismo dominio.",
        en: "REST and GraphQL (queries and mutations) over the same domain.",
      },
      {
        es: "EF Core con MySQL y validadores en la capa de aplicación.",
        en: "EF Core with MySQL and validators in the application layer.",
      },
    ],
    private: true,
    featured: true,
  },
  {
    slug: "vuelos-tsukuyomi",
    name: "Vuelos Tsukuyomi",
    tagline: {
      es: "E-commerce de viajes full-stack con roles y panel de ventas.",
      en: "Full-stack travel e-commerce with roles and a sales dashboard.",
    },
    summary: {
      es: "Aplicación completa con backend en ASP.NET Core y frontend en React. Tres roles con permisos distintos —cliente, vendedor y gerente—, autenticación JWT con contraseñas hasheadas, carrito de compras y un reporte de ventas para el gerente.",
      en: "Full application with an ASP.NET Core backend and a React frontend. Three roles with distinct permissions — customer, seller and manager —, JWT authentication with hashed passwords, a shopping cart and a sales report for managers.",
    },
    status: { es: "Funcional · proyecto académico", en: "Working · academic project" },
    statusTone: "done",
    stack: ["ASP.NET Core", "C#", "EF Core", "JWT", "React", "JavaScript"],
    highlights: [
      {
        es: "Autorización por roles validada en el backend, no solo en la interfaz.",
        en: "Role-based authorization enforced in the backend, not just the UI.",
      },
      {
        es: "Carrito de compras con alta, baja y modificación de ítems.",
        en: "Shopping cart with add, remove and update operations.",
      },
      {
        es: "Panel de reportes de ventas para el rol gerente.",
        en: "Sales reporting dashboard for the manager role.",
      },
    ],
    repo: "https://github.com/rockyet12/Vuelos-Tsukuyomi",
    featured: true,
  },
];

export type OtherProject = {
  name: string;
  description: L;
  stack: string[];
  repo?: string;
  demo?: string;
  instagram?: string;
  private?: boolean;
};

export const otherProjects: OtherProject[] = [
  {
    name: "Rancho Salvaje",
    description: {
      es: "Mi juego en desarrollo para Roblox: lanzás bestias y la distancia decide su rareza. La web de Rockyet Games tiene novedades y una mini demo jugable.",
      en: "My game in development for Roblox: you fling beasts and distance decides their rarity. The Rockyet Games site (in Spanish) has news and a playable mini demo.",
    },
    stack: ["Roblox", "Luau", "JavaScript", "Canvas"],
    // El repo público es el de la web; el del juego es privado.
    repo: "https://github.com/rockyet12/rockyet-games",
    demo: "https://rockyet12.github.io/rockyet-games/games/fling-ranch/",
    instagram: "https://www.instagram.com/rocky.games7777/",
  },
  {
    name: "SportStyle",
    description: {
      es: "Sistema de e-commerce deportivo en .NET con cuatro capas (Domain, Application, Infrastructure, Presentation), 21 entidades de dominio y EF Core con migraciones. Lo armé para las Olimpiadas de Informática.",
      en: "Sports e-commerce system in .NET with four layers (Domain, Application, Infrastructure, Presentation), 21 domain entities and EF Core migrations. Built for the Informatics Olympiad.",
    },
    stack: [".NET", "C#", "Clean Architecture", "EF Core", "SQL Server"],
    // Repositorio privado (rockyet12/Olimpiada-inet). Se pide el código por email.
    private: true,
  },
  {
    name: "Proyecto-LOG",
    description: {
      es: "API de usuarios con Minimal APIs en .NET, separada por funcionalidad. Uno de mis primeros proyectos de backend.",
      en: "User API with .NET Minimal APIs, split by feature. One of my first backend projects.",
    },
    stack: [".NET", "Minimal APIs", "C#"],
    repo: "https://github.com/rockyet12/Proyecto-LOG",
  },
  {
    name: "Tienda don Pedro",
    description: {
      es: "API CRUD de productos con REST, Swagger y GraphQL (HotChocolate) sobre EF Core y MySQL. Proyecto guía para POO.",
      en: "Product CRUD API with REST, Swagger and GraphQL (HotChocolate) on EF Core and MySQL. A guide project for OOP classes.",
    },
    stack: ["ASP.NET Core", "REST", "GraphQL", "Swagger", "EF Core"],
    repo: "https://github.com/rockyet12/Tienda-don-Pedro",
  },
  {
    name: "Vida Agua",
    description: {
      es: "Formulario web en Next.js 16, TypeScript y Tailwind para reportar problemas de cañerías. Desplegado en Vercel.",
      en: "Web form built with Next.js 16, TypeScript and Tailwind to report pipe problems. Deployed on Vercel.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind"],
    repo: "https://github.com/rockyet12/Vida-agua",
    demo: "https://vida-agua.vercel.app",
  },
  {
    name: "Inventario",
    description: {
      es: "API de inventario organizada en capas (Domain, Application, Infrastructure) para practicar separación de responsabilidades.",
      en: "Inventory API organized in layers (Domain, Application, Infrastructure) to practice separation of concerns.",
    },
    stack: [".NET", "C#", "Clean Architecture"],
  },
  {
    name: "css-animation",
    description: {
      es: "Experimentos de animaciones con CSS puro, sin librerías.",
      en: "Experiments with pure CSS animations, no libraries.",
    },
    stack: ["CSS", "HTML"],
    repo: "https://github.com/rockyet12/css-animation",
    demo: "https://css-animation-nine-nu.vercel.app",
  },
  {
    name: "BD-cine",
    description: {
      es: "Primer proyecto de base de datos relacional con C#, de mis inicios en 2023.",
      en: "My first relational database project with C#, from 2023.",
    },
    stack: ["C#", "SQL"],
    repo: "https://github.com/rockyet12/BD-cine",
  },
];

export type SkillGroup = {
  title: L;
  icon: string;
  items: string[];
  note: L;
  learning?: boolean;
};

export const skills: SkillGroup[] = [
  {
    title: { es: "Backend", en: "Backend" },
    icon: "server",
    items: [
      "C#",
      ".NET 9 / 10",
      "ASP.NET Core",
      "Minimal APIs",
      "Controllers",
      "EF Core",
      "LINQ",
      "GraphQL",
      "REST",
      "JWT",
      "Identity",
      "Rate limiting",
    ],
    note: {
      es: "APIs en capas, autenticación con tokens, autorización por roles y acceso a datos con EF Core.",
      en: "Layered APIs, token authentication, role-based authorization and data access with EF Core.",
    },
  },
  {
    title: { es: "Frontend", en: "Frontend" },
    icon: "browser",
    items: [
      "React 19",
      "Next.js 16",
      "TypeScript",
      "JavaScript",
      "React Router",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "React Hook Form",
      "Axios",
      "Lucide",
      "Blazor",
    ],
    note: {
      es: "Interfaces con React y Next.js, formularios validados y animaciones; más Blazor en el ecosistema .NET.",
      en: "Interfaces with React and Next.js, validated forms and animations; plus Blazor in the .NET ecosystem.",
    },
  },
  {
    title: { es: "Arquitectura y pruebas", en: "Architecture & testing" },
    icon: "layers",
    items: [
      "Clean Architecture",
      "DDD",
      "SOLID",
      "Repository",
      "Unit of Work",
      "Result pattern",
      "Casos de uso",
      "xUnit",
      "Moq",
      "FluentAssertions",
    ],
    note: {
      es: "Separación por capas, agregados con invariantes y 840 tests automatizados en el proyecto principal.",
      en: "Layered separation, aggregates with invariants and 840 automated tests on the main project.",
    },
  },
  {
    title: { es: "Datos", en: "Data" },
    icon: "database",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "SQLite",
      "EF Core Migrations",
      "Fluent API",
      "Npgsql",
      "Pomelo",
      "SQL",
    ],
    note: {
      es: "Modelado relacional, configuraciones con Fluent API, migraciones y consultas traducidas por EF Core.",
      en: "Relational modelling, Fluent API configuration, migrations and EF Core-translated queries.",
    },
  },
  {
    title: { es: "IA y LLMs", en: "AI & LLMs" },
    icon: "spark",
    items: [
      "OpenAI API",
      "Anthropic Claude",
      "Prompt engineering",
      "RAG",
      "Embeddings",
      "Ollama",
      "MCP",
      "Agentes de código",
    ],
    note: {
      es: "Formación AI-Native en Generación T y uso diario de LLMs para programar, revisar y documentar.",
      en: "AI-Native training at Generación T and daily use of LLMs to code, review and document.",
    },
    learning: true,
  },
  {
    title: { es: "Infraestructura y herramientas", en: "Infrastructure & tooling" },
    icon: "terminal",
    items: [
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Linux",
      "Vercel",
      "Swagger / OpenAPI",
      "Scalar",
      "Health checks",
      "Prometheus",
      "Serilog",
      "FluentValidation",
      "Redis",
    ],
    note: {
      es: "Contenedores, documentación de API, validación y observabilidad con métricas y health checks.",
      en: "Containers, API documentation, validation and observability with metrics and health checks.",
    },
  },
];

export const teaching = {
  role: {
    es: "Docente de Laboratorio de POO y Redes",
    en: "Teacher of OOP Lab and Networking",
  },
  place: {
    es: "Escuela Técnica N.° 24 D.E. 17 «Defensa de Buenos Aires» · CABA",
    en: "Technical School No. 24 D.E. 17 «Defensa de Buenos Aires» · Buenos Aires",
  },
  intro: {
    es: "Enseñar me obliga a entender de verdad. Explicar Clean Architecture, JWT o el modelo TCP/IP a alguien que recién empieza es la mejor forma de consolidar lo que aprendo programando.",
    en: "Teaching forces me to truly understand. Explaining Clean Architecture, JWT or the TCP/IP model to someone just starting out is the best way to consolidate what I learn by building.",
  },
  stats: [
    { value: "126", label: { es: "materiales en PDF", en: "PDF materials" } },
    { value: "20", label: { es: "clases de POO", en: "OOP classes" } },
    { value: "9", label: { es: "módulos de Redes", en: "network modules" } },
  ],
  blocks: [
    {
      art: "oop" as const,
      title: { es: "Programación Orientada a Objetos", en: "Object-Oriented Programming" },
      body: {
        es: "Programa completo con 10 clases teóricas y 10 prácticas, más una serie de materiales explicativos sobre APIs, REST, SQL, EF Core, Swagger y CRUD. Cada tema termina en un proyecto que se ejecuta.",
        en: "A full syllabus with 10 theory and 10 practice classes, plus a series of explainers on APIs, REST, SQL, EF Core, Swagger and CRUD. Every topic ends in a project students actually run.",
      },
      tags: ["C#", ".NET", "APIs", "EF Core", "SQL"],
    },
    {
      art: "redes" as const,
      title: { es: "Redes", en: "Networking" },
      body: {
        es: "Trayecto con Cisco Packet Tracer y Wireshark: topologías, direccionamiento IP, interconexión con routers, análisis de tráfico y seguridad con ACL y port security. Cierra con un trabajo práctico final con ejemplo resuelto.",
        en: "A track using Cisco Packet Tracer and Wireshark: topologies, IP addressing, router interconnection, traffic analysis and security with ACLs and port security. It closes with a final assignment including a solved example.",
      },
      tags: ["Packet Tracer", "Wireshark", "TCP/IP", "ACL", "Seguridad"],
    },
    {
      art: "material" as const,
      title: { es: "Material propio", en: "Original materials" },
      body: {
        es: "Escribí más de 120 documentos de clase, con enunciados, ejemplos resueltos y criterios de corrección, para que los alumnos puedan estudiar sin depender de apuntes externos.",
        en: "I wrote more than 120 class documents, with assignments, solved examples and grading criteria, so students can study without relying on external notes.",
      },
      tags: ["Documentación", "Didáctica", "Evaluación"],
    },
  ],
};

export type Experience = {
  role: L;
  org: L;
  period: L;
  current?: boolean;
  bullets: L[];
  kind: "dev" | "tech" | "service" | "teaching";
};

export const experience: Experience[] = [
  {
    role: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
    org: { es: "Proyectos personales", en: "Personal projects" },
    period: { es: "2023 — Actualidad", en: "2023 — Present" },
    current: true,
    kind: "dev",
    bullets: [
      {
        es: "Desarrollo de aplicaciones web full stack con .NET (ASP.NET Core / Web API) y React + TypeScript.",
        en: "Full stack web application development with .NET (ASP.NET Core / Web API) and React + TypeScript.",
      },
      {
        es: "Implementación de Clean Architecture, principios SOLID y código limpio.",
        en: "Clean Architecture, SOLID principles and clean code.",
      },
      {
        es: "Diseño y documentación de APIs REST con Swagger / OpenAPI.",
        en: "REST API design and documentation with Swagger / OpenAPI.",
      },
      {
        es: "Modelado y optimización de consultas en PostgreSQL y MySQL.",
        en: "Data modelling and query optimisation on PostgreSQL and MySQL.",
      },
      {
        es: "Testing manual (funcional, regresión e integración) y validación de endpoints.",
        en: "Manual testing (functional, regression and integration) plus endpoint validation.",
      },
    ],
  },
  {
    role: {
      es: "Docente — Laboratorio de POO y Redes",
      en: "Teacher — OOP Lab & Networking",
    },
    org: {
      es: "Escuela Técnica N.° 24 D.E. 17 «Defensa de Buenos Aires» · CABA",
      en: "Technical School No. 24 D.E. 17 «Defensa de Buenos Aires» · Buenos Aires",
    },
    period: { es: "Actualidad", en: "Present" },
    current: true,
    kind: "teaching",
    bullets: [
      {
        es: "Dictado del laboratorio de Programación Orientada a Objetos con C# y .NET: clases, ejercicios y corrección de proyectos.",
        en: "Taught the Object-Oriented Programming lab with C# and .NET: classes, exercises and project reviews.",
      },
      {
        es: "Dictado de Redes con Cisco Packet Tracer y Wireshark: topologías, direccionamiento IP, routing, análisis de tráfico y seguridad con ACL.",
        en: "Taught networking with Cisco Packet Tracer and Wireshark: topologies, IP addressing, routing, traffic analysis and ACL security.",
      },
      {
        es: "Autoría de más de 120 materiales de estudio con enunciados, ejemplos resueltos y criterios de corrección.",
        en: "Authored 120+ study materials with assignments, solved examples and grading criteria.",
      },
      {
        es: "Acompañamiento de alumnos en la resolución de problemas y en la defensa de sus trabajos prácticos.",
        en: "Supported students in problem solving and in defending their coursework.",
      },
    ],
  },
  {
    role: { es: "Técnico Informático Freelance", en: "Freelance IT Technician" },
    org: { es: "Trabajo independiente", en: "Self-employed" },
    period: { es: "2020 — Actualidad", en: "2020 — Present" },
    current: true,
    kind: "tech",
    bullets: [
      {
        es: "Diagnóstico, ensamblaje y configuración de equipos informáticos (hardware y software).",
        en: "Diagnostics, assembly and configuration of computer equipment (hardware and software).",
      },
      {
        es: "Reducción del 60% en tiempos de reparación mediante un diagnóstico eficiente.",
        en: "Reduced repair times by 60% through efficient diagnostics.",
      },
      {
        es: "Soporte técnico remoto y resolución de incidencias en Windows y Linux.",
        en: "Remote technical support and incident resolution on Windows and Linux.",
      },
    ],
  },
];

export type Education = {
  title: L;
  org: L;
  period: L;
  detail?: L;
  link?: string;
  status: "done" | "ongoing";
};

export const education: Education[] = [
  {
    title: {
      es: "Desarrollo Full Stack (AI-Native)",
      en: "Full Stack Development (AI-Native)",
    },
    org: { es: "Generación T · generaciont.org", en: "Generación T · generaciont.org" },
    period: { es: "2025 — 2026", en: "2025 — 2026" },
    detail: {
      es: "Formación práctica en desarrollo full stack con enfoque en tecnologías actuales e inteligencia artificial como herramienta de desarrollo. Construcción de proyectos reales (frontend, backend y APIs).",
      en: "Hands-on full stack training focused on current technologies and artificial intelligence as a development tool. Building real projects (frontend, backend and APIs).",
    },
    link: "https://generaciont.org",
    status: "ongoing",
  },
  {
    title: { es: "Técnico en Computación", en: "Computer Technician" },
    org: {
      es: "ET12 DEI «Libertador Gral. José de San Martín» (CABA)",
      en: "ET12 DEI «Libertador Gral. José de San Martín» (Buenos Aires)",
    },
    period: { es: "2019 — 2025", en: "2019 — 2025" },
    status: "done",
  },
];

export const languages: { name: L; level: L }[] = [
  { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" } },
  { name: { es: "Guaraní", en: "Guaraní" }, level: { es: "Nativo", en: "Native" } },
  {
    name: { es: "Inglés", en: "English" },
    level: {
      es: "Técnico · lectura de documentación y comunicación básica",
      en: "Technical · reads documentation, basic communication",
    },
  },
];

export const softSkills: L[] = [
  { es: "Atención al detalle", en: "Attention to detail" },
  { es: "Comunicación clara", en: "Clear communication" },
  { es: "Responsabilidad", en: "Responsibility" },
  { es: "Adaptabilidad", en: "Adaptability" },
  { es: "Trabajo en equipo", en: "Teamwork" },
  { es: "Resolución de problemas", en: "Problem solving" },
  { es: "Orientación al cliente", en: "Customer focus" },
];

export const about = {
  lead: {
    es: "Desarrollador full stack y docente técnico en Buenos Aires. Construyo aplicaciones con C# y .NET sobre Clean Architecture; también frontends con React, Next.js y TypeScript. Llevo más de seis años trabajando con personas: enseñando, resolviendo problemas y cumpliendo lo que prometo.",
    en: "Full stack developer and technical teacher in Buenos Aires. I build applications with C# and .NET on Clean Architecture; I also build frontends with React, Next.js and TypeScript. Over six years working with people: teaching, solving problems and delivering what I commit to.",
  },
  body: {
    es: "Trabajo el backend por capas, con pruebas que cubren las reglas de negocio. En GiuCrew modelé 17 entidades de dominio con 840 pruebas. En Gunter Bar armé una API con dos frontends sobre Docker Compose. Con RepoLens publiqué una herramienta propia: un motor de reglas determinístico, con IA opcional. Tiene 39 tests y CI en verde. Doy clases de laboratorio de POO y Redes. Además, trabajo como técnico informático freelance desde 2020. Hoy curso la formación AI-Native de Generación T. Busco un equipo donde aportar desde el primer día.",
    en: "I work the backend in layers, with tests covering the business rules. In GiuCrew I modelled 17 domain entities with 840 tests. In Gunter Bar I built an API with two frontends on Docker Compose. With RepoLens I shipped my own tool: a deterministic rule engine with optional AI. It has 39 tests and green CI. I teach the OOP lab and Networking. I also work as a freelance IT technician, and have done so since 2020. I'm currently in Generación T's AI-Native program. I'm looking for a team where I can contribute from day one.",
  },
  facts: [
    {
      label: { es: "Base", en: "Base" },
      value: { es: "Buenos Aires · Remoto", en: "Buenos Aires · Remote" },
    },
    {
      label: { es: "Enfoque", en: "Focus" },
      value: { es: ".NET + React", en: ".NET + React" },
    },
    {
      label: { es: "Experiencia", en: "Experience" },
      value: { es: "6+ años", en: "6+ years" },
    },
    {
      label: { es: "Disponibilidad", en: "Availability" },
      value: { es: "Inmediata", en: "Immediate" },
    },
  ],
  values: [
    {
      title: { es: "Criterio de ingeniería", en: "Engineering judgment" },
      body: {
        es: "Separo responsabilidades, cubro las reglas de negocio con pruebas y evito atajos que después se pagan.",
        en: "I separate concerns, cover business rules with tests and avoid shortcuts that cost more later.",
      },
    },
    {
      title: { es: "Comunicación clara", en: "Clear communication" },
      body: {
        es: "Más de seis años frente a alumnos y clientes: explico decisiones técnicas sin ruido y aviso los riesgos a tiempo.",
        en: "Over six years in front of students and clients: I explain technical decisions plainly and flag risks early.",
      },
    },
    {
      title: { es: "Autonomía con seguimiento", en: "Autonomy, with follow-through" },
      body: {
        es: "Me hago cargo del trabajo de punta a punta y mantengo informado al equipo, sin que tengan que repetirme las cosas.",
        en: "I take ownership end to end and keep the team informed, without needing things repeated.",
      },
    },
  ],
};

export const ui = {
  available: { es: "Disponible para proyectos", en: "Available for projects" },
  heroKicker: {
    es: "Desarrollo Full Stack · Remoto",
    en: "Full Stack Development · Remote",
  },
  heroTitleA: { es: "Listo para sumar", en: "Ready to join" },
  heroTitleB: { es: "a tu equipo.", en: "your team." },
  heroSub: {
    es: "Turnos, pedidos y sistemas a medida para negocios, con .NET y React. También arreglo los que otro dejó a medias.",
    en: "Booking, ordering and custom systems for businesses, built with .NET and React. I also fix the ones someone else left half-done.",
  },
  ctaWork: { es: "Ver proyectos", en: "See projects" },
  ctaServices: { es: "Ver servicios", en: "See services" },
  ctaCv: { es: "Descargar CV (PDF)", en: "Download CV (PDF)" },
  ctaCvView: { es: "Ver CV", en: "View CV" },
  ctaContact: { es: "Hablemos", en: "Get in touch" },
  aboutLabel: { es: "Sobre mí", en: "About" },
  servicesLabel: { es: "Servicios", en: "Services" },
  servicesIntro: {
    es: "En qué te puedo ayudar. Si tu caso no encaja en ninguna, escribime igual: lo evaluamos juntos.",
    en: "Where I can help. If your case doesn't fit any of these, write anyway: we'll figure it out together.",
  },
  workLabel: { es: "Proyectos seleccionados", en: "Selected work" },
  workIntro: {
    es: "Una selección de lo que construí. En cada tarjeta indico el estado real del proyecto, sin inflar lo que falta.",
    en: "A selection of what I've built. Each card states the project's real status — no inflating what's missing.",
  },
  stackLabel: { es: "Stack técnico", en: "Technical stack" },
  stackIntro: {
    es: "Las herramientas que uso para construir y probar, agrupadas por área.",
    en: "The tools I use to build and test, grouped by area.",
  },
  teachingLabel: { es: "Docencia", en: "Teaching" },
  labLabel: { es: "Bajo el capó · código real", en: "Under the hood · real code" },
  labIntro: {
    es: "No alcanza con la lista de tecnologías. Elegí un tema y mirá el código que escribí en mis proyectos: cada fragmento sale de un archivo real del repositorio, no de un ejemplo de manual.",
    en: "A list of technologies isn't enough. Pick a topic and read the code I actually wrote: every snippet comes from a real file in the repository, not a textbook example.",
  },
  otherLabel: { es: "Otros proyectos", en: "Other projects" },
  contactLabel: { es: "Contacto", en: "Contact" },
  contactTitle: {
    es: "¿Tenés un proyecto en mente?",
    en: "Got a project in mind?",
  },
  contactBody: {
    es: "Contame qué necesitás: un sistema nuevo, algo que hay que arreglar o una integración con IA. Te respondo con un alcance claro y un presupuesto, sin vueltas. Trabajo 100% remoto.",
    en: "Tell me what you need: a new system, something to fix, or an AI integration. I reply with a clear scope and a quote, no runaround. Fully remote.",
  },
  contactReply: {
    es: "Respondo en menos de 24 h hábiles.",
    en: "I reply within 24 business hours.",
  },
  emailMe: { es: "Escribime", en: "Email me" },
  codeOnRequest: { es: "Código a pedido", en: "Code on request" },
  viewRepo: { es: "Repositorio", en: "Repository" },
  viewDemo: { es: "Demo", en: "Live demo" },
  status: { es: "Estado", en: "Status" },
  highlights: { es: "Qué hice", en: "What I built" },
  footerNote: {
    es: "Diseñado y construido con Next.js, TypeScript y Tailwind CSS.",
    en: "Designed and built with Next.js, TypeScript and Tailwind CSS.",
  },
  backToTop: { es: "Volver arriba", en: "Back to top" },
  langToggle: { es: "EN", en: "ES" },
  langToggleLabel: { es: "Switch to English", en: "Cambiar a español" },
  printHint: { es: "Se abre el diálogo de impresión: elegí «Guardar como PDF».", en: "Your print dialog opens — choose “Save as PDF”." },
};

export const availability = {
  title: { es: "Disponibilidad", en: "Availability" },
  items: [
    {
      label: { es: "Modalidad", en: "Work mode" },
      value: { es: "100% remoto", en: "100% remote" },
    },
    {
      label: { es: "Franja horaria", en: "Time window" },
      value: {
        es: "14 a 22 hs (GMT-3), de lunes a viernes",
        en: "2 pm–10 pm (GMT-3), Monday to Friday",
      },
    },
    {
      label: { es: "Zona horaria", en: "Time zone" },
      value: { es: "GMT-3 · solapamiento con LATAM, EE. UU. y Europa", en: "GMT-3 · overlaps LATAM, US and Europe" },
    },
    {
      label: { es: "Inicio", en: "Start" },
      value: { es: "Inmediato · part-time o full-time", en: "Immediate · part-time or full-time" },
    },
  ],
  note: {
    es: "Por la mañana doy clases en colegios técnicos. El resto del día lo dedico a desarrollo, así que un puesto remoto de tarde o noche encaja perfecto con mi rutina.",
    en: "I teach at technical schools in the morning. The rest of the day goes to development, so a remote afternoon or evening role fits perfectly with my routine.",
  },
};

export const terminal = {
  es: {
    whoami: "Roque J. Rivas — Desarrollador Full Stack & Docente",
    stack: "C# · .NET · ASP.NET Core · EF Core · React 19 · Next.js 16 · TypeScript",
    stack2: "Clean Architecture · DDD · xUnit · Docker · PostgreSQL · OpenAI / Claude",
    projects: "gius-crew/   gunter-bar/   blazor-jwt/   agua-vida/",
    closing: "Abierto a mi primera oportunidad como desarrollador.",
  },
  en: {
    whoami: "Roque J. Rivas — Full Stack Developer & Teacher",
    stack: "C# · .NET · ASP.NET Core · EF Core · React 19 · Next.js 16 · TypeScript",
    stack2: "Clean Architecture · DDD · xUnit · Docker · PostgreSQL · OpenAI / Claude",
    projects: "gius-crew/   gunter-bar/   blazor-jwt/   agua-vida/",
    closing: "Open to my first opportunity as a developer.",
  },
};
