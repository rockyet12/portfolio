import type { L } from "@/lib/content";

export type Offer = {
  id: string;
  number: string;
  audience: L;
  title: L;
  body: L;
  includes: L[];
  delivery: L;
};

export const offersIntro = {
  kicker: { es: "Servicios", en: "Services" },
  lead: {
    es: "Trabajo con negocios chicos que manejan turnos, pedidos o consultas a mano. Diseño el sistema, lo instalo funcionando y explico cómo se usa. El alcance y el presupuesto se acuerdan antes de empezar.",
    en: "I work with small businesses that handle bookings, orders or enquiries by hand. I design the system, install it working and explain how to use it. Scope and budget are agreed before starting.",
  },
  note: {
    es: "Cada negocio es distinto, así que el presupuesto se arma después de una primera conversación. Lo que sigue es qué incluye cada tipo de trabajo.",
    en: "Every business is different, so the budget is worked out after a first conversation. What follows is what each type of work includes.",
  },
};

export const offers: Offer[] = [
  {
    id: "turnos",
    number: "01",
    audience: {
      es: "Barberías, peluquerías, consultorios",
      en: "Barbershops, salons, clinics",
    },
    title: { es: "Turnos online", en: "Online booking" },
    body: {
      es: "La agenda queda en un solo lugar y el cliente reserva solo, desde el celular. El profesional ve su día, el dueño ve el local completo, y cada turno nuevo genera un aviso. Deja de depender de coordinar por mensaje.",
      en: "The schedule lives in one place and clients book on their own, from their phone. Each professional sees their day, the owner sees the whole shop, and every new booking sends a notification. It stops depending on coordinating over chat.",
    },
    includes: [
      { es: "Agenda por profesional, con duración y precio de cada servicio", en: "Per-professional schedule, with duration and price per service" },
      { es: "Reserva desde el celular, a cualquier hora", en: "Booking from a phone, at any hour" },
      { es: "Panel para el dueño y para cada profesional", en: "Panel for the owner and for each professional" },
      { es: "Tu nombre, tu logo y tus colores", en: "Your name, logo and colours" },
      { es: "Recordatorio del turno por WhatsApp", en: "Appointment reminder via WhatsApp" },
    ],
    delivery: { es: "Instalación en 7 días", en: "Installed in 7 days" },
  },
  {
    id: "pedidos",
    number: "02",
    audience: {
      es: "Hamburgueserías, bares, rotiserías",
      en: "Burger joints, bars, delis",
    },
    title: { es: "Pedidos y caja", en: "Orders and cash register" },
    body: {
      es: "Menú online, carrito y checkout. El pedido entra a una pantalla con sus estados —pendiente, en preparación, listo— y el cierre de caja del día se calcula solo. Se cobra con Mercado Pago o en efectivo, y el comprobante queda disponible para el cliente.",
      en: "Online menu, cart and checkout. Orders land on a screen with their states — pending, preparing, ready — and the day's cash close calculates itself. Payment is by Mercado Pago or cash, and the receipt stays available to the customer.",
    },
    includes: [
      { es: "Menú con categorías, fotos y productos destacados", en: "Menu with categories, photos and featured products" },
      { es: "Carrito y checkout con retiro o envío", en: "Cart and checkout with pickup or delivery" },
      { es: "Pantalla de pedidos para el mostrador", en: "Order screen for the counter" },
      { es: "Pagos con Mercado Pago y efectivo", en: "Mercado Pago and cash payments" },
      { es: "Puntos para clientes habituales", en: "Points for regular customers" },
      { es: "Reporte de ventas por día y forma de pago", en: "Sales report by day and payment method" },
    ],
    delivery: { es: "Instalación en 10 a 14 días", en: "Installed in 10 to 14 days" },
  },
  {
    id: "sitio",
    number: "03",
    audience: {
      es: "Negocios que hoy solo tienen redes sociales",
      en: "Businesses that only have social media today",
    },
    title: { es: "Sitio del negocio", en: "Business website" },
    body: {
      es: "Una página propia con los servicios, los horarios, la ubicación y un botón para escribir por WhatsApp. Carga rápido, se lee bien en el celular y aparece en las búsquedas. Sirve como dirección fija del negocio, además de las redes.",
      en: "A site of your own with services, hours, location and a button to reach you on WhatsApp. It loads fast, reads well on a phone and shows up in search. It works as the business's fixed address, alongside social media.",
    },
    includes: [
      { es: "Diseño propio, hecho para el negocio", en: "Custom design, made for the business" },
      { es: "Optimizada para celular y para buscadores", en: "Optimised for mobile and for search" },
      { es: "Formulario de contacto y WhatsApp", en: "Contact form and WhatsApp" },
      { es: "Dominio y publicación incluidos", en: "Domain and deployment included" },
    ],
    delivery: { es: "Publicado en 5 a 7 días", en: "Live in 5 to 7 days" },
  },
  {
    id: "mantenimiento",
    number: "04",
    audience: {
      es: "Sistemas que ya existen",
      en: "Existing systems",
    },
    title: { es: "Arreglo y mantenimiento", en: "Fixes and maintenance" },
    body: {
      es: "Tomo sistemas que otro equipo dejó a medias o que dejaron de funcionar bien: corrijo errores, agrego pruebas, documento lo que falta y dejo el proyecto estable. Primero reviso y entrego un informe con lo que encontré y lo que propongo.",
      en: "I take over systems another team left half-done or that stopped working properly: fix bugs, add tests, document what's missing and leave the project stable. First I review it and deliver a report with what I found and what I propose.",
    },
    includes: [
      { es: "Revisión del código con informe escrito", en: "Code review with a written report" },
      { es: "Corrección de errores con pruebas de regresión", en: "Bug fixes with regression tests" },
      { es: "Documentación técnica de lo que falta", en: "Technical documentation for what's missing" },
      { es: "Trabajo por etapas, con alcance definido en cada una", en: "Work in stages, with scope defined for each" },
    ],
    delivery: { es: "Informe en 48 horas", en: "Report within 48 hours" },
  },
];

export type QuickService = {
  id: string;
  title: L;
  body: L;
  note: L;
};

export const quickServices: QuickService[] = [
  {
    id: "tecnico",
    title: { es: "Servicio técnico", en: "Technical service" },
    body: {
      es: "Diagnóstico, instalación de sistema operativo y programas, limpieza, armado y cambio de piezas. También redes wifi para comercios: cobertura, router y repetidores.",
      en: "Diagnosis, OS and software installation, cleaning, assembly and part swaps. Also wifi networks for shops: coverage, router and repeaters.",
    },
    note: { es: "En CABA, a domicilio", en: "Buenos Aires, on-site" },
  },
  {
    id: "clases",
    title: { es: "Clases particulares", en: "Private lessons" },
    body: {
      es: "C#, .NET, programación orientada a objetos, bases de datos y redes. Preparación de exámenes, trabajos prácticos y proyectos finales de escuelas técnicas y terciarios.",
      en: "C#, .NET, object-oriented programming, databases and networking. Exam prep, coursework and final projects for technical schools and colleges.",
    },
    note: { es: "Online o presencial", en: "Online or on-site" },
  },
  {
    id: "landing",
    title: { es: "Página para un evento", en: "Event page" },
    body: {
      es: "Casamientos, cumpleaños, lanzamientos o ferias: una página con la invitación, el mapa, los horarios y la confirmación de asistencia.",
      en: "Weddings, birthdays, launches or fairs: a page with the invitation, map, schedule and RSVP.",
    },
    note: { es: "Entrega en 72 horas", en: "Delivered in 72 hours" },
  },
];

export const budget = {
  label: { es: "De qué depende el presupuesto", en: "What the budget depends on" },
  lead: {
    es: "No hay una lista de precios porque dos negocios del mismo rubro rara vez necesitan lo mismo. Lo que hace variar el presupuesto es esto:",
    en: "There's no price list because two businesses in the same trade rarely need the same thing. This is what makes the budget vary:",
  },
  factors: [
    {
      title: { es: "Cuántos profesionales o puestos", en: "How many professionals or stations" },
      body: {
        es: "Una agenda para una persona no es lo mismo que una para cinco, con horarios y días distintos por cada una.",
        en: "A schedule for one person isn't the same as one for five, with different hours and days for each.",
      },
    },
    {
      title: { es: "Qué se cobra y cómo", en: "What you charge and how" },
      body: {
        es: "Si hay pagos online, seña o abono, la integración cambia. Cobrar en el local es más simple que cobrar por adelantado.",
        en: "If there are online payments, deposits or subscriptions, the integration changes. Charging on site is simpler than charging in advance.",
      },
    },
    {
      title: { es: "Si hay que migrar datos", en: "Whether data has to be migrated" },
      body: {
        es: "Pasar clientes, historial o productos desde una planilla u otro sistema lleva tiempo y hay que revisarlo después.",
        en: "Moving customers, history or products from a spreadsheet or another system takes time and has to be checked afterwards.",
      },
    },
    {
      title: { es: "Cuánto se adapta a tu forma de trabajo", en: "How closely it fits the way you work" },
      body: {
        es: "Un sistema que sigue tu proceso se usa. Uno que te obliga a cambiar el proceso se abandona a las dos semanas.",
        en: "A system that follows your process gets used. One that forces you to change it gets abandoned within two weeks.",
      },
    },
  ],
  closing: {
    es: "Con eso claro, el presupuesto se entrega por escrito junto con el alcance y el plazo, antes de empezar. Si el número no cierra por tu lado, no hay problema: se dice en esa conversación y queda ahí.",
    en: "With that clear, the budget is delivered in writing along with the scope and timeline, before starting. If the number doesn't work on your side, that's fine: it gets said in that conversation and that's the end of it.",
  },
};

export const process = {
  label: { es: "Cómo trabajo", en: "How I work" },
  steps: [
    {
      number: "01",
      title: { es: "Primera conversación", en: "First conversation" },
      body: {
        es: "Veinte minutos para entender cómo trabaja el negocio hoy y qué necesita. Sin costo y sin compromiso. Si no soy la persona indicada, lo digo ahí mismo.",
        en: "Twenty minutes to understand how the business works today and what it needs. No cost, no commitment. If I'm not the right person, I say so right there.",
      },
    },
    {
      number: "02",
      title: { es: "Propuesta por escrito", en: "Written proposal" },
      body: {
        es: "Qué incluye, qué no incluye, cuánto cuesta y en cuánto tiempo queda listo. El presupuesto no cambia salvo que se pida algo nuevo.",
        en: "What's included, what isn't, what it costs and how soon it's ready. The budget doesn't change unless something new is requested.",
      },
    },
    {
      number: "03",
      title: { es: "Desarrollo e instalación", en: "Development and install" },
      body: {
        es: "Armo el sistema y lo dejo funcionando en el servidor del negocio. Los pagos se dividen en dos partes, al empezar y contra entrega.",
        en: "I build the system and leave it running on the business's server. Payment is split in two: at the start and on delivery.",
      },
    },
    {
      number: "04",
      title: { es: "Entrega y soporte", en: "Delivery and support" },
      body: {
        es: "Muestro el sistema funcionando, explico cómo se usa y quedan treinta días de soporte por cualquier error de la entrega.",
        en: "I show the system running, explain how to use it, and thirty days of support for any delivery bug are included.",
      },
    },
  ],
};

export type Faq = { q: L; a: L };

export const faqs: Faq[] = [
  {
    q: { es: "¿Cuánto tarda en estar listo?", en: "How long until it's ready?" },
    a: {
      es: "Un sitio, entre cinco y siete días. Turnos, alrededor de siete. Pedidos, entre diez y catorce. Son plazos de entrega de trabajos que ya construí antes.",
      en: "A site, five to seven days. Booking, about seven. Orders, ten to fourteen. These are delivery times for work I've built before.",
    },
  },
  {
    q: { es: "¿Qué pasa si necesito un cambio después?", en: "What if I need a change later?" },
    a: {
      es: "Los ajustes chicos de los primeros treinta días están incluidos. Después se presupuestan aparte, según el tamaño del cambio.",
      en: "Small adjustments in the first thirty days are included. After that they're quoted separately, depending on the size of the change.",
    },
  },
  {
    q: { es: "¿Dónde se aloja y de quién son los datos?", en: "Where is it hosted and who owns the data?" },
    a: {
      es: "En un servidor con HTTPS y copias de seguridad diarias, con una base de datos exclusiva para el negocio. Los datos son del negocio y se pueden exportar en cualquier momento.",
      en: "On a server with HTTPS and daily backups, with a database exclusive to the business. The data belongs to the business and can be exported at any time.",
    },
  },
  {
    q: { es: "¿Cómo se paga?", en: "How is payment handled?" },
    a: {
      es: "En dos partes: la mitad al empezar y la mitad contra entrega. Se acepta transferencia y Mercado Pago, y se emite factura si hace falta.",
      en: "In two parts: half at the start and half on delivery. Bank transfer and Mercado Pago are accepted, and an invoice is issued if needed.",
    },
  },
  {
    q: { es: "¿Trabajás con negocios fuera de Buenos Aires?", en: "Do you work with businesses outside Buenos Aires?" },
    a: {
      es: "Sí. El desarrollo y la instalación son remotos. El servicio técnico presencial es solo en CABA.",
      en: "Yes. Development and installation are remote. On-site technical service is Buenos Aires only.",
    },
  },
];

export const contactCta = {
  kicker: { es: "Contacto", en: "Contact" },
  title: {
    es: "Escribime y lo vemos.",
    en: "Write to me and we'll look at it.",
  },
  body: {
    es: "Contame qué necesita el negocio y cómo lo resuelve hoy. Te respondo con una idea concreta de qué haría y cuánto llevaría, sin compromiso.",
    en: "Tell me what the business needs and how it handles it today. I'll reply with a concrete idea of what I'd do and how long it would take, with no commitment.",
  },
  whatsapp: { es: "Escribir por WhatsApp", en: "Message on WhatsApp" },
  email: { es: "Escribir un mail", en: "Send an email" },
  reply: { es: "Respondo en menos de 24 h hábiles.", en: "I reply within 24 business hours." },
};

export const diagnosticCta = {
  label: { es: "Diagnóstico gratis", en: "Free diagnostic" },
  kicker: { es: "Auditoría inicial sin costo", en: "Initial audit at no cost" },
  hint: {
    es: "Veinte minutos para entender cómo trabaja el negocio hoy y qué necesita. Sin costo y sin compromiso.",
    en: "Twenty minutes to understand how the business works today and what it needs. No cost and no commitment.",
  },
};
