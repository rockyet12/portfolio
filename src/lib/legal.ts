import type { L } from "@/lib/content";

export type LegalSlug = "privacidad" | "cookies" | "terminos";

export type LegalBlock =
  | { kind: "p"; text: L }
  | { kind: "list"; items: L[] }
  | { kind: "note"; text: L }
  | {
      kind: "links";
      intro?: L;
      items: { label: L; href: string }[];
    }
  | { kind: "contact"; text: L };

export type LegalSection = {
  title: L;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  slug: LegalSlug;
  eyebrow: L;
  title: L;
  intro: L;
  sections: LegalSection[];
};

export const legalUpdatedAt: L = {
  es: "Última actualización: 20 de diciembre de 2026",
  en: "Last updated: 20 December 2026",
};

export const legalNav: { slug: LegalSlug; label: L }[] = [
  { slug: "privacidad", label: { es: "Privacidad", en: "Privacy" } },
  { slug: "cookies", label: { es: "Cookies", en: "Cookies" } },
  { slug: "terminos", label: { es: "Términos", en: "Terms" } },
];

const thirdPartyLinks: { label: L; href: string }[] = [
  {
    label: {
      es: "Política de privacidad de GitHub",
      en: "GitHub privacy statement",
    },
    href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
  },
  {
    label: {
      es: "Política de privacidad de WhatsApp",
      en: "WhatsApp privacy policy",
    },
    href: "https://www.whatsapp.com/legal/privacy-policy",
  },
  {
    label: {
      es: "Política de privacidad de Google",
      en: "Google privacy policy",
    },
    href: "https://policies.google.com/privacy",
  },
];

const privacidad: LegalDoc = {
  slug: "privacidad",
  eyebrow: { es: "Legal · Privacidad", en: "Legal · Privacy" },
  title: { es: "Política de privacidad", en: "Privacy policy" },
  intro: {
    es: "Esta política explica qué datos personales se tratan cuando visitás este sitio o me escribís, para qué se usan, con quién se comparten y cómo podés ejercer tus derechos. El sitio es estático: no tiene base de datos y no recibe envíos de formularios en un servidor.",
    en: "This policy explains which personal data is processed when you visit this site or write to me, what it is used for, who it is shared with and how you can exercise your rights. The site is static: it has no database and does not receive form submissions on a server.",
  },
  sections: [
    {
      title: { es: "Responsable y alcance", en: "Controller and scope" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El responsable de este sitio es Roque J. Rivas, con base en Buenos Aires, Argentina. Esta política aplica al portafolio, a la página de servicios, a las páginas de rubros y a las páginas legales.",
            en: "The controller of this site is Roque J. Rivas, based in Buenos Aires, Argentina. This policy applies to the portfolio, the services page, the industry pages and the legal pages.",
          },
        },
        {
          kind: "p",
          text: {
            es: "El sitio se publica como archivos estáticos en GitHub Pages. No tiene backend, cuentas de usuario, base de datos ni sistema de pagos.",
            en: "The site is published as static files on GitHub Pages. It has no backend, user accounts, database or payment system.",
          },
        },
      ],
    },
    {
      title: { es: "Qué datos se tratan", en: "What data is processed" },
      blocks: [
        {
          kind: "list",
          items: [
            {
              es: "Formulario de contacto: pedimos nombre, negocio o rubro, un WhatsApp o email de contacto y un mensaje. Esos datos se escriben y se arman en tu navegador; el sitio no los envía ni los almacena. Si tocás «Abrir WhatsApp», se abre WhatsApp con el mensaje redactado; si tocás «Enviar por email», se abre tu aplicación de correo. El envío ocurre recién cuando vos confirmás en WhatsApp o en tu correo.",
              en: "Contact form: we ask for your name, business or trade, a WhatsApp number or email address, and a message. That data is typed and assembled in your browser; the site does not send or store it. If you press “Open WhatsApp”, WhatsApp opens with the message drafted; if you press “Send by email”, your email app opens. Sending only happens once you confirm in WhatsApp or in your email.",
            },
            {
              es: "Alojamiento: como el sitio se sirve desde GitHub Pages, GitHub puede registrar datos técnicos de la conexión (por ejemplo, dirección IP, fecha y hora, tipo de navegador y URL solicitada) para operar y proteger el servicio. No tengo acceso a métricas de visitas ni instalo herramientas de analítica.",
              en: "Hosting: because the site is served from GitHub Pages, GitHub may log technical connection data (for example IP address, date and time, browser type and requested URL) to operate and protect the service. I have no access to visitor metrics and I do not install analytics tools.",
            },
            {
              es: "Preferencia de idioma: si cambiás el idioma con el botón ES/EN, el navegador guarda la elección en el almacenamiento local (clave portfolio-lang). No se envía al servidor.",
              en: "Language preference: if you switch the language with the ES/EN button, the browser stores the choice in local storage (key portfolio-lang). It is not sent to the server.",
            },
            {
              es: "Consultas y trabajos: si me escribís, los datos que incluyas en el mensaje (por ejemplo, nombre, negocio, contacto y necesidad) llegan a mi casilla de email o a mi WhatsApp y los uso solo para responderte y, si corresponde, preparar un presupuesto y prestar el servicio. Si el trabajo avanza, se usan los datos necesarios para el contrato, la facturación y las obligaciones legales.",
              en: "Enquiries and work: if you write to me, the data you include in the message (for example name, business, contact and what you need) reaches my email inbox or my WhatsApp, and I use it only to reply and, where applicable, prepare a quote and provide the service. If the work goes ahead, the data needed for the contract, invoicing and legal obligations is used.",
            },
          ],
        },
      ],
    },
    {
      title: {
        es: "Para qué se usan y con qué base",
        en: "What it is used for and on what basis",
      },
      blocks: [
        {
          kind: "list",
          items: [
            {
              es: "Responder consultas, diagnósticos y pedidos de presupuesto que hagas por WhatsApp o email.",
              en: "Replying to enquiries, diagnostics and quote requests you send via WhatsApp or email.",
            },
            {
              es: "Prestar y administrar los servicios que se acuerden, incluidos entregables, comunicaciones y facturación.",
              en: "Providing and managing agreed services, including deliverables, communications and invoicing.",
            },
            {
              es: "Cumplir obligaciones legales y resolver incidencias de seguridad.",
              en: "Meeting legal obligations and handling security incidents.",
            },
          ],
        },
        {
          kind: "p",
          text: {
            es: "Enviar el formulario por WhatsApp o email es voluntario y equivale a prestar tu consentimiento para usar esos datos con esas finalidades. No se usan para publicidad, no se venden a terceros y no se toman decisiones automatizadas sobre las personas.",
            en: "Sending the form via WhatsApp or email is voluntary and amounts to your consent to use that data for those purposes. It is not used for advertising, not sold to third parties, and no automated decisions are made about people.",
          },
        },
      ],
    },
    {
      title: { es: "Terceros y servicios externos", en: "Third parties and external services" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El sitio no incrusta mapas, videos, redes sociales, fuentes externas ni herramientas de analítica: las tipografías se sirven desde el propio sitio. Solo intervienen otros servicios en estos casos:",
            en: "The site does not embed maps, videos, social media, external fonts or analytics tools: fonts are served from the site itself. Other services are only involved in these cases:",
          },
        },
        {
          kind: "list",
          items: [
            {
              es: "WhatsApp / Meta: si elegís enviar el mensaje por WhatsApp, la conversación se aloja en sus servidores y se rige por su política de privacidad.",
              en: "WhatsApp / Meta: if you choose to send the message via WhatsApp, the conversation is hosted on their servers and governed by their privacy policy.",
            },
            {
              es: "Email: si elegís enviar por email, el mensaje viaja por tu proveedor de correo y llega a mi casilla de Gmail (Google).",
              en: "Email: if you choose to send by email, the message travels through your email provider and arrives at my Gmail inbox (Google).",
            },
            {
              es: "GitHub Pages (GitHub): aloja los archivos del sitio y puede procesar datos técnicos de la conexión.",
              en: "GitHub Pages (GitHub): hosts the site files and may process technical connection data.",
            },
            {
              es: "Enlaces externos: si hacés clic en enlaces a GitHub, LinkedIn, Instagram, Vercel u otros sitios, esos sitios reciben tu IP y datos técnicos según sus propias políticas. No recibo información tuya desde ellos.",
              en: "External links: if you click links to GitHub, LinkedIn, Instagram, Vercel or other sites, those sites receive your IP address and technical data under their own policies. I do not receive information about you from them.",
            },
          ],
        },
        {
          kind: "links",
          intro: {
            es: "Políticas de los principales terceros:",
            en: "Policies of the main third parties:",
          },
          items: thirdPartyLinks,
        },
      ],
    },
    {
      title: { es: "Cuánto tiempo se conservan", en: "How long data is kept" },
      blocks: [
        {
          kind: "list",
          items: [
            {
              es: "Los datos de consultas en email o WhatsApp, mientras sean necesarios para responderte y, si no hay trabajo contratado, se eliminan cuando la conversación deja de ser útil.",
              en: "Enquiry data in email or WhatsApp is kept while needed to reply and, if no work is contracted, deleted once the conversation is no longer useful.",
            },
            {
              es: "Si hay un trabajo contratado, los datos necesarios para el contrato, la facturación y las obligaciones legales se conservan mientras dure la relación y durante los plazos legales aplicables.",
              en: "If work is contracted, data needed for the contract, invoicing and legal obligations is kept for the duration of the relationship and for the applicable legal periods.",
            },
            {
              es: "La preferencia de idioma queda en tu navegador hasta que la borres o la cambies.",
              en: "The language preference stays in your browser until you delete or change it.",
            },
          ],
        },
      ],
    },
    {
      title: { es: "Seguridad", en: "Security" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El sitio es estático y no almacena datos de usuarios en un servidor propio, lo que reduce la superficie de exposición. La conexión con GitHub Pages se cifra con HTTPS. Los canales de WhatsApp y email dependen de sus respectivos proveedores. Ningún sistema es infalible: si detecto un incidente que afecte datos personales, lo comunicaré cuando corresponda y tomaré las medidas razonables para contenerlo.",
            en: "The site is static and does not store user data on its own server, which reduces the exposure surface. The connection to GitHub Pages is encrypted with HTTPS. WhatsApp and email channels depend on their respective providers. No system is infallible: if I detect an incident affecting personal data, I will report it where required and take reasonable measures to contain it.",
          },
        },
        {
          kind: "p",
          text: {
            es: "No envíes por el formulario, WhatsApp o email contraseñas, datos de tarjetas ni información sensible ajena al pedido.",
            en: "Do not send passwords, card data or sensitive information unrelated to your enquiry through the form, WhatsApp or email.",
          },
        },
      ],
    },
    {
      title: { es: "Tus derechos", en: "Your rights" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Conforme a la Ley 25.326 de Protección de Datos Personales de la República Argentina, podés solicitar acceso, rectificación, actualización, supresión y confidencialidad de tus datos, y retirar tu consentimiento. Escribime y lo gestiono. También podés presentar un reclamo ante la Agencia de Acceso a la Información Pública (AAIP), que es la autoridad de control.",
            en: "Under Argentina's Personal Data Protection Act No. 25,326, you may request access, rectification, updating, deletion and confidentiality of your data, and withdraw your consent. Write to me and I will handle it. You may also file a complaint with the Agency for Access to Public Information (AAIP), the supervisory authority.",
          },
        },
      ],
    },
    {
      title: { es: "Menores de edad", en: "Minors" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El sitio y los servicios están orientados a negocios y personas adultas. No pido ni recolecto intencionalmente datos de menores de edad. Si sos menor, no envíes datos personales sin autorización de tus responsables.",
            en: "The site and services are aimed at businesses and adults. I do not knowingly request or collect data from minors. If you are a minor, do not send personal data without authorisation from your guardians.",
          },
        },
      ],
    },
    {
      title: { es: "Cambios en esta política", en: "Changes to this policy" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Si cambian los datos tratados, los proveedores o las finalidades, actualizo esta página y la fecha de última actualización. Mirá también la Política de Cookies y los Términos del sitio, disponibles en el menú de documentos legales.",
            en: "If the data processed, providers or purposes change, I update this page and its last-updated date. See also the Cookie Policy and the Terms, available in the legal documents menu.",
          },
        },
      ],
    },
    {
      title: { es: "Contacto", en: "Contact" },
      blocks: [
        {
          kind: "contact",
          text: {
            es: "Para consultas sobre privacidad o para ejercer tus derechos podés escribirme a:",
            en: "For privacy questions or to exercise your rights, you can write to me at:",
          },
        },
      ],
    },
  ],
};

const cookies: LegalDoc = {
  slug: "cookies",
  eyebrow: { es: "Legal · Cookies", en: "Legal · Cookies" },
  title: { es: "Política de cookies", en: "Cookie policy" },
  intro: {
    es: "Este sitio no instala cookies ni usa herramientas de seguimiento. Solo hay una preferencia de idioma guardada en el almacenamiento local del navegador. Esta página explica qué se guarda, para qué y cómo borrarlo.",
    en: "This site does not set cookies or use tracking tools. There is only a language preference stored in your browser's local storage. This page explains what is stored, why and how to delete it.",
  },
  sections: [
    {
      title: {
        es: "Qué son las cookies y el almacenamiento local",
        en: "What cookies and local storage are",
      },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Las cookies son archivos pequeños que un sitio guarda en el navegador. El almacenamiento local (localStorage) es otro espacio del navegador que retiene datos de forma similar. Este sitio no usa cookies: solo usa almacenamiento local para una preferencia técnica.",
            en: "Cookies are small files a site stores in the browser. Local storage (localStorage) is another browser space that retains data in a similar way. This site uses no cookies: it only uses local storage for a technical preference.",
          },
        },
      ],
    },
    {
      title: { es: "Cookies que usa este sitio", en: "Cookies used by this site" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Ninguna. No se crean cookies propias ni de terceros. No hay Google Analytics, píxeles publicitarios, mapas, videos incrustados ni botones sociales que carguen recursos de terceros.",
            en: "None. No first-party or third-party cookies are created. There is no Google Analytics, advertising pixels, maps, embedded videos or social buttons that load third-party resources.",
          },
        },
        {
          kind: "note",
          text: {
            es: "Por eso no se muestra un banner de cookies: no hay cookies opcionales que aceptar o rechazar.",
            en: "That is why no cookie banner is shown: there are no optional cookies to accept or reject.",
          },
        },
      ],
    },
    {
      title: { es: "Almacenamiento local", en: "Local storage" },
      blocks: [
        {
          kind: "list",
          items: [
            {
              es: "Clave: portfolio-lang.",
              en: "Key: portfolio-lang.",
            },
            {
              es: "Qué guarda: el idioma elegido («es» o «en»).",
              en: "What it stores: the chosen language (“es” or “en”).",
            },
            {
              es: "Cuándo se crea: solo si usás el botón ES/EN del sitio.",
              en: "When it is created: only if you use the site's ES/EN button.",
            },
            {
              es: "Finalidad: que la próxima visita recuerde tu idioma.",
              en: "Purpose: so your next visit remembers your language.",
            },
            {
              es: "Duración: hasta que lo borres o lo cambies desde tu navegador.",
              en: "Duration: until you delete or change it in your browser.",
            },
            {
              es: "Se envía al servidor: no. Nunca sale de tu dispositivo.",
              en: "Sent to the server: no. It never leaves your device.",
            },
          ],
        },
        {
          kind: "note",
          text: {
            es: "Si borrás el idioma guardado, el sitio funciona igual y vuelve a detectar el idioma del navegador.",
            en: "If you delete the stored language, the site still works and falls back to detecting your browser language.",
          },
        },
      ],
    },
    {
      title: { es: "Formulario de contacto y terceros", en: "Contact form and third parties" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El formulario tampoco usa cookies ni almacenamiento local. Los campos (nombre, negocio o rubro, contacto y mensaje) se usan para armar un texto en tu navegador. No se envían a este sitio.",
            en: "The form also uses no cookies or local storage. Its fields (name, business or trade, contact and message) are used to assemble a text in your browser. They are not sent to this site.",
          },
        },
        {
          kind: "p",
          text: {
            es: "Si elegís «Abrir WhatsApp», se abre WhatsApp con el mensaje listo; al continuar, Meta procesa la conversación según su política de privacidad. Si elegís «Enviar por email», se abre tu aplicación de correo y el mensaje se envía desde tu cuenta; llegará a la casilla de Gmail indicada en el sitio. Hasta que envíes el mensaje, no sale nada de tu dispositivo.",
            en: "If you choose “Open WhatsApp”, WhatsApp opens with the message ready; once you continue, Meta processes the conversation under its privacy policy. If you choose “Send by email”, your email app opens and the message is sent from your account; it arrives at the Gmail inbox shown on the site. Until you send the message, nothing leaves your device.",
          },
        },
        {
          kind: "links",
          intro: {
            es: "Políticas de los principales terceros:",
            en: "Policies of the main third parties:",
          },
          items: thirdPartyLinks,
        },
      ],
    },
    {
      title: {
        es: "Cómo borrar esta preferencia o bloquear cookies",
        en: "How to delete this preference or block cookies",
      },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Desde la configuración de tu navegador podés borrar datos del sitio o bloquear el almacenamiento:",
            en: "In your browser settings you can clear site data or block storage:",
          },
        },
        {
          kind: "list",
          items: [
            {
              es: "Chrome: Configuración → Privacidad y seguridad → Borrar datos de navegación.",
              en: "Chrome: Settings → Privacy and security → Clear browsing data.",
            },
            {
              es: "Firefox: Ajustes → Privacidad y seguridad → Cookies y datos del sitio.",
              en: "Firefox: Settings → Privacy & security → Cookies and site data.",
            },
            {
              es: "Safari: Ajustes → Privacidad → Gestionar datos de sitios web.",
              en: "Safari: Settings → Privacy → Manage website data.",
            },
            {
              es: "Edge: Configuración → Privacidad, búsqueda y servicios → Cookies y permisos del sitio.",
              en: "Edge: Settings → Privacy, search, and services → Cookies and site permissions.",
            },
          ],
        },
        {
          kind: "p",
          text: {
            es: "Bloquear el almacenamiento no impide navegar el sitio; solo se pierde la preferencia de idioma.",
            en: "Blocking storage does not prevent browsing the site; you only lose the language preference.",
          },
        },
      ],
    },
    {
      title: { es: "Cambios en esta política", en: "Changes to this policy" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Si en el futuro agrego cookies o analítica, actualizo esta página antes de activarlas y, si son opcionales, pido consentimiento con un banner. El sitio también tiene Política de Privacidad y Términos.",
            en: "If I add cookies or analytics in the future, I will update this page before enabling them and, if they are optional, ask for consent with a banner. The site also has a Privacy Policy and Terms.",
          },
        },
      ],
    },
    {
      title: { es: "Contacto", en: "Contact" },
      blocks: [
        {
          kind: "contact",
          text: {
            es: "Si tenés dudas sobre cookies o almacenamiento local, escribime a:",
            en: "If you have questions about cookies or local storage, write to me at:",
          },
        },
      ],
    },
  ],
};

const terminos: LegalDoc = {
  slug: "terminos",
  eyebrow: { es: "Legal · Términos", en: "Legal · Terms" },
  title: { es: "Términos y condiciones", en: "Terms and conditions" },
  intro: {
    es: "Estas condiciones explican qué es este sitio, cómo se presenta la información y cómo se trabaja con clientes. El sitio no vende productos ni procesa pagos en línea.",
    en: "These terms explain what this site is, how information is presented and how work with clients is handled. The site does not sell products or process online payments.",
  },
  sections: [
    {
      title: { es: "Titular y objeto", en: "Owner and purpose" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El sitio es el portafolio personal de Roque J. Rivas, con base en Buenos Aires, Argentina, y a la vez presenta servicios de desarrollo de software, mantenimiento y páginas web para negocios. Publica información sobre proyectos, servicios y formas de contacto.",
            en: "This site is the personal portfolio of Roque J. Rivas, based in Buenos Aires, Argentina, and also presents software development, maintenance and business website services. It publishes information about projects, services and ways to get in touch.",
          },
        },
        {
          kind: "p",
          text: {
            es: "El sitio es informativo. No es una tienda en línea, no cobra ni procesa pagos y no forma un contrato por el solo hecho de navegarlo o enviar un formulario.",
            en: "The site is informational. It is not an online store, it does not charge or process payments, and browsing it or submitting a form does not by itself form a contract.",
          },
        },
      ],
    },
    {
      title: {
        es: "Información sobre servicios y presupuestos",
        en: "Service information and quotes",
      },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Los textos, ejemplos, plazos estimados y métricas de proyectos son referencias reales de trabajo, pero pueden cambiar. Los servicios publicados no constituyen una oferta vinculante.",
            en: "The texts, examples, estimated deadlines and project metrics are real work references, but they may change. Published services do not constitute a binding offer.",
          },
        },
        {
          kind: "p",
          text: {
            es: "El alcance, el precio, los plazos y los entregables de cada trabajo se acuerdan por escrito (email o WhatsApp) antes de empezar. El sitio no publica precios fijos: el presupuesto se prepara después de la primera conversación. Los plazos indicados en el sitio son orientativos y el plazo definitivo es el acordado en el presupuesto.",
            en: "The scope, price, deadlines and deliverables of each job are agreed in writing (email or WhatsApp) before starting. The site does not publish fixed prices: the quote is prepared after the first conversation. Deadlines shown on the site are indicative and the definitive deadline is the one agreed in the quote.",
          },
        },
      ],
    },
    {
      title: { es: "Diagnóstico inicial", en: "Initial diagnostic" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "La primera conversación de diagnóstico se ofrece sin costo y sin compromiso, con una duración aproximada de veinte minutos, según se indica en el sitio. Esto no obliga a ninguna de las partes a contratar.",
            en: "The first diagnostic conversation is offered free of charge and with no commitment, lasting about twenty minutes, as stated on the site. This does not obligate either party to enter into a contract.",
          },
        },
      ],
    },
    {
      title: { es: "Uso del sitio", en: "Use of the site" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Podés navegar y usar el sitio libremente. No está permitido intentar vulnerar su seguridad, interferir con su contenido o con el código que lo sirve, ni usarlo para actividades ilícitas. El formulario de contacto sirve solo para consultas legítimas.",
            en: "You may browse and use the site freely. It is not permitted to attempt to compromise its security, interfere with its content or the code that serves it, or use it for unlawful activities. The contact form is only for legitimate enquiries.",
          },
        },
      ],
    },
    {
      title: { es: "Propiedad intelectual", en: "Intellectual property" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Los textos, el diseño, el código y las ilustraciones de este sitio fueron realizados por Roque J. Rivas salvo que se indique otra cosa. Los nombres de proyectos, tecnologías y marcas citadas (por ejemplo GitHub, WhatsApp, React o .NET) son propiedad de sus respectivos titulares y se mencionan solo como referencia descriptiva, sin implicar afiliación.",
            en: "The texts, design, code and illustrations on this site were created by Roque J. Rivas unless stated otherwise. The names of projects, technologies and brands mentioned (for example GitHub, WhatsApp, React or .NET) belong to their respective owners and are mentioned only as descriptive references, without implying affiliation.",
          },
        },
        {
          kind: "p",
          text: {
            es: "Los repositorios publicados en GitHub se rigen por las licencias que figuren en cada repositorio. Navegar por el sitio no otorga una licencia sobre el contenido propio.",
            en: "Repositories published on GitHub are governed by the licences stated in each repository. Browsing the site does not grant a licence over its own content.",
          },
        },
      ],
    },
    {
      title: { es: "Enlaces y servicios de terceros", en: "Third-party links and services" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El sitio enlaza a webs de terceros (repositorios, demos, redes sociales, WhatsApp, correo). Esos destinos tienen sus propias condiciones y políticas de privacidad. No controlo ni me responsabilizo por su contenido, por sus cambios ni por sus prácticas de datos. Abrir un enlace externo queda a tu criterio.",
            en: "The site links to third-party websites (repositories, demos, social media, WhatsApp, email). Those destinations have their own terms and privacy policies. I do not control or take responsibility for their content, changes or data practices. Opening an external link is your choice.",
          },
        },
      ],
    },
    {
      title: { es: "Disponibilidad y responsabilidad", en: "Availability and liability" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El sitio se ofrece «tal cual» y se procura que esté disponible y actualizado. Puede haber interrupciones por mantenimiento o por el proveedor de alojamiento (GitHub Pages). La información se brinda de buena fe, pero no garantizo que esté siempre completa o libre de errores.",
            en: "The site is provided “as is” and every effort is made to keep it available and up to date. There may be interruptions due to maintenance or the hosting provider (GitHub Pages). Information is provided in good faith, but I do not warrant that it is always complete or error-free.",
          },
        },
        {
          kind: "p",
          text: {
            es: "No uses el formulario ni los canales de contacto para enviar contraseñas, datos de tarjetas o información sensible que no esté relacionada con tu consulta. El sitio no procesa pagos.",
            en: "Do not use the form or contact channels to send passwords, card data or sensitive information unrelated to your enquiry. The site does not process payments.",
          },
        },
      ],
    },
    {
      title: { es: "Datos personales", en: "Personal data" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "El tratamiento de datos personales y el almacenamiento en el navegador se explican en la Política de Privacidad y la Política de Cookies, disponibles en el menú de documentos legales y que forman parte de estas condiciones.",
            en: "The processing of personal data and storage in your browser are explained in the Privacy Policy and the Cookie Policy, available in the legal documents menu and forming part of these terms.",
          },
        },
      ],
    },
    {
      title: { es: "Ley aplicable", en: "Governing law" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Estas condiciones se rigen por las leyes de la República Argentina. Si surge una diferencia, se buscará resolverla de buen modo por los canales de contacto antes de recurrir a las vías legales.",
            en: "These terms are governed by the laws of the Argentine Republic. If a dispute arises, we will try to resolve it amicably through the contact channels before resorting to legal action.",
          },
        },
      ],
    },
    {
      title: { es: "Cambios y contacto", en: "Changes and contact" },
      blocks: [
        {
          kind: "p",
          text: {
            es: "Puedo actualizar estas condiciones y la fecha de última actualización. La versión vigente es la publicada en esta página. Para cualquier duda, escribime a:",
            en: "I may update these terms and the last-updated date. The version published on this page is the one in force. For any questions, write to me at:",
          },
        },
        {
          kind: "contact",
          text: {
            es: "Canales de contacto:",
            en: "Contact channels:",
          },
        },
      ],
    },
  ],
};

export const legalDocs: Record<LegalSlug, LegalDoc> = {
  privacidad,
  cookies,
  terminos,
};
