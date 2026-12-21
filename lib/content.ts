import type { Locale } from "./site";

export type CaseStudy = {
  title: string;
  context: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
};

export type Content = {
  meta: { title: string; description: string };
  nav: { services: string; work: string; experience: string; contact: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
  };
  services: { title: string; intro: string; items: { title: string; text: string }[] };
  work: {
    title: string;
    intro: string;
    labels: { problem: string; solution: string; result: string };
    items: CaseStudy[];
  };
  side: { title: string; items: { name: string; text: string; link: string; stack: string[] }[]; cta: string };
  skills: { title: string };
  experience: {
    title: string;
    jobs: { company: string; role: string; dates: string; points: string[] }[];
    educationTitle: string;
    education: { school: string; degree: string; dates: string }[];
  };
  contact: {
    title: string;
    text: string;
    upwork: string;
    linkedin: string;
    form: { name: string; email: string; message: string; send: string; sending: string; ok: string; error: string; or: string };
  };
  footer: string;
  switchLang: string;
};

const en: Content = {
  meta: {
    title: "José Candia | Full Stack Developer (Next.js, NestJS, Java)",
    description:
      "Full stack developer with 6+ years of experience building web apps and APIs, modernizing legacy systems and optimizing databases.",
  },
  nav: { services: "Services", work: "Case studies", experience: "Experience", contact: "Contact" },
  hero: {
    eyebrow: "Full Stack Developer · Santiago, Chile",
    title: "I modernize slow, outdated systems into fast web apps and APIs.",
    subtitle:
      "6+ years building ticket sales platforms, ERPs and back ends for one of Chile's largest bus companies. Next.js, NestJS, Java and SQL.",
    ctaPrimary: "Hire me on Upwork",
    ctaSecondary: "See my work",
    stats: [
      { value: "6+", label: "years in production systems" },
      { value: "End to end", label: "front end, back end, databases and deploy" },
      { value: "ES / EN", label: "native Spanish, conversational English" },
    ],
  },
  services: {
    title: "What I can build for you",
    intro: "Clear scope, regular updates and code your team can maintain.",
    items: [
      { title: "Web apps and dashboards", text: "Customer portals, admin panels and internal tools with Next.js, React, Angular or Vue." },
      { title: "APIs and back ends", text: "REST APIs and BFF layers with NestJS, Node.js or Java, with authentication and role-based access." },
      { title: "Legacy modernization", text: "Move old VB6, C# or monolithic systems to a modern stack without stopping the business." },
      { title: "Database performance", text: "Schema design and query tuning on PostgreSQL, SQL Server and Oracle." },
      { title: "Integrations", text: "Payment gateways, third-party REST and SOAP services, transactional email." },
      { title: "Deploy and automation", text: "Linux servers, NGINX, CI/CD with Jenkins, ETL jobs and scripts." },
    ],
  },
  work: {
    title: "Case studies",
    intro: "Real projects from my work in production. Client names are omitted where the work is confidential.",
    labels: { problem: "Problem", solution: "What I did", result: "Result" },
    items: [
      {
        title: "Online bus ticket sales platform",
        context: "Pullman Bus · Transportation",
        problem: "The ticket purchase flow needed a faster, more modern experience for customers on any device.",
        solution: "Built a new web platform with Next.js, React and Redux from Figma designs, working with the Digital Transformation and Design teams.",
        result: "A responsive, dynamic purchase flow that made buying tickets more efficient.",
        stack: ["Next.js", "React", "Redux", "Figma"],
      },
      {
        title: "Legacy systems to modern ERPs",
        context: "Pullman Bus · Internal systems",
        problem: "Business units depended on legacy Visual Basic 6 and C# applications that were hard to maintain and only ran on specific machines.",
        solution: "Migrated them to Next.js, Angular and Vue.js front ends with RESTful APIs in Java (Jakarta EE, JAX-RS, JPA).",
        result: "Separate ERPs per business unit, decentralized processes and support for more devices.",
        stack: ["Next.js", "Angular", "Vue.js", "Java", "Jakarta EE"],
      },
      {
        title: "Portal migration and SQL performance",
        context: "Consulting client (confidential) · via TACTECH",
        problem: "A customer portal and an admin portal had to be migrated, and several high-traffic endpoints were too slow.",
        solution: "Built REST APIs and BFF layers in NestJS on microservices, Microsoft Entra ID authentication with granular permissions, and improved the database: table redesign, indexes and query restructuring based on execution plans.",
        result: "Much faster response times on the slowest, most used endpoints.",
        stack: ["NestJS", "Angular", "Prisma", "SQL Server", "PostgreSQL"],
      },
      {
        title: "Offline-first cargo app",
        context: "Pullman Bus · Logistics",
        problem: "Receiving and dispatching parcels at agencies nationwide stopped whenever the connection failed.",
        solution: "Built a native Android app in Java with local SQLite storage and moved the logic to a single service.",
        result: "Agencies can keep working without a connection, and reception and dispatch are faster.",
        stack: ["Android", "Java", "SQLite"],
      },
      {
        title: "Automated e-ticket emails",
        context: "Pullman Bus · Customer communication",
        problem: "Ticket emails looked outdated and did not reflect the brand.",
        solution: "Designed an API with Express on Bun, email templates with React Email, and delivery through SendGrid.",
        result: "A more professional, consistent image for every customer who buys a ticket.",
        stack: ["Express", "Bun", "React Email", "SendGrid"],
      },
    ],
  },
  side: {
    title: "Open source and side projects",
    cta: "View code",
    items: [
      { name: "Next.js Chat", text: "Real-time chat front end with authentication.", link: "https://github.com/jcandiap/nextjs-chat", stack: ["Next.js", "Zustand", "Tailwind"] },
      { name: "Node Chat API", text: "Chat back end with JWT authentication and WebSockets.", link: "https://github.com/jcandiap/node-chat-app", stack: ["Node.js", "Socket.io", "MongoDB"] },
      { name: "This website", text: "Bilingual portfolio built with Next.js and Tailwind, exported as a static site.", link: "https://github.com/jcandiap/portfolio", stack: ["Next.js", "TypeScript", "Tailwind"] },
    ],
  },
  skills: { title: "Tech stack" },
  experience: {
    title: "Experience",
    jobs: [
      {
        company: "TACTECH",
        role: "Semi Senior Full Stack Developer",
        dates: "Aug 2026 – Nov 2026",
        points: ["NestJS microservices and BFF layers", "Microsoft Entra ID authentication", "Database design and indexing for performance"],
      },
      {
        company: "Pullman Bus",
        role: "Full Stack Developer",
        dates: "Dec 2019 – Aug 2026",
        points: ["Ticket sales platform in Next.js", "Legacy VB6/C# migration to modern ERPs", "Java APIs, Android app, CI/CD and ETL"],
      },
      { company: "Pullman Bus", role: "Programmer Analyst (Internship)", dates: "Dec 2018 – Feb 2019", points: [] },
    ],
    educationTitle: "Education",
    education: [
      { school: "Duoc UC", degree: "Computer Engineering", dates: "2016 – 2019" },
      { school: "Duoc UC (CFT)", degree: "Computer Programming Analyst", dates: "2016 – 2018" },
    ],
  },
  contact: {
    title: "Have a project in mind?",
    text: "Tell me what you need and I'll reply with how I would approach it, a time estimate and a price.",
    upwork: "Hire me on Upwork",
    linkedin: "Message me on LinkedIn",
    form: {
      name: "Name",
      email: "Your email",
      message: "Tell me about your project",
      send: "Send message",
      sending: "Sending...",
      ok: "Thanks! I'll get back to you soon.",
      error: "Something went wrong. Please try again or reach me on Upwork.",
      or: "Or reach me on",
    },
  },
  footer: "Built with Next.js.",
  switchLang: "Español",
};

const es: Content = {
  meta: {
    title: "José Candia | Desarrollador Full Stack (Next.js, NestJS, Java)",
    description:
      "Desarrollador full stack con más de 6 años de experiencia construyendo aplicaciones web y APIs, modernizando sistemas legados y optimizando bases de datos.",
  },
  nav: { services: "Servicios", work: "Casos", experience: "Experiencia", contact: "Contacto" },
  hero: {
    eyebrow: "Desarrollador Full Stack · Santiago, Chile",
    title: "Transformo sistemas lentos y antiguos en aplicaciones web y APIs rápidas.",
    subtitle:
      "Más de 6 años construyendo plataformas de venta de pasajes, ERPs y backends para una de las empresas de buses más grandes de Chile. Next.js, NestJS, Java y SQL.",
    ctaPrimary: "Contrátame en Upwork",
    ctaSecondary: "Ver mi trabajo",
    stats: [
      { value: "6+", label: "años en sistemas en producción" },
      { value: "De punta a punta", label: "frontend, backend, bases de datos y despliegue" },
      { value: "ES / EN", label: "español nativo, inglés conversacional" },
    ],
  },
  services: {
    title: "Qué puedo construir para ti",
    intro: "Alcance claro, avances frecuentes y código que tu equipo pueda mantener.",
    items: [
      { title: "Aplicaciones web y dashboards", text: "Portales de clientes, paneles de administración y herramientas internas con Next.js, React, Angular o Vue." },
      { title: "APIs y backends", text: "APIs REST y capas BFF con NestJS, Node.js o Java, con autenticación y control de acceso por roles." },
      { title: "Modernización de sistemas", text: "Llevo sistemas en VB6, C# o monolitos antiguos a tecnologías modernas sin detener el negocio." },
      { title: "Rendimiento de bases de datos", text: "Diseño de esquemas y optimización de consultas en PostgreSQL, SQL Server y Oracle." },
      { title: "Integraciones", text: "Pasarelas de pago, servicios REST y SOAP de terceros, correos transaccionales." },
      { title: "Despliegue y automatización", text: "Servidores Linux, NGINX, CI/CD con Jenkins, procesos ETL y scripts." },
    ],
  },
  work: {
    title: "Casos de estudio",
    intro: "Proyectos reales de mi trabajo en producción. Omito el nombre del cliente cuando el trabajo es confidencial.",
    labels: { problem: "Problema", solution: "Qué hice", result: "Resultado" },
    items: [
      {
        title: "Plataforma de venta de pasajes en línea",
        context: "Pullman Bus · Transporte",
        problem: "La compra de pasajes necesitaba una experiencia más rápida y moderna en cualquier dispositivo.",
        solution: "Construí una nueva plataforma web con Next.js, React y Redux a partir de diseños en Figma, junto a los equipos de Transformación Digital y Diseño.",
        result: "Un flujo de compra dinámico y responsivo que hizo más eficiente la compra de boletos.",
        stack: ["Next.js", "React", "Redux", "Figma"],
      },
      {
        title: "De sistemas legados a ERPs modernos",
        context: "Pullman Bus · Sistemas internos",
        problem: "Las unidades de negocio dependían de aplicaciones en Visual Basic 6 y C# difíciles de mantener y atadas a equipos específicos.",
        solution: "Las migré a frontends en Next.js, Angular y Vue.js con APIs RESTful en Java (Jakarta EE, JAX-RS, JPA).",
        result: "Un ERP por unidad de negocio, procesos descentralizados y compatibilidad con más dispositivos.",
        stack: ["Next.js", "Angular", "Vue.js", "Java", "Jakarta EE"],
      },
      {
        title: "Migración de portales y rendimiento SQL",
        context: "Cliente de consultoría (confidencial) · vía TACTECH",
        problem: "Había que migrar un portal de clientes y uno de administración, y varios endpoints de alta demanda eran demasiado lentos.",
        solution: "Desarrollé APIs REST y capas BFF en NestJS sobre microservicios, autenticación con Microsoft Entra ID con permisos granulares y mejoré la base de datos: rediseño de tablas, índices y reestructuración de consultas a partir de los planes de ejecución.",
        result: "Tiempos de respuesta mucho menores en los endpoints más lentos y usados.",
        stack: ["NestJS", "Angular", "Prisma", "SQL Server", "PostgreSQL"],
      },
      {
        title: "App de carga que funciona sin conexión",
        context: "Pullman Bus · Logística",
        problem: "La recepción y despacho de encomiendas en agencias de todo Chile se detenía cuando fallaba la conexión.",
        solution: "Desarrollé una app nativa Android en Java con almacenamiento local en SQLite y unifiqué la lógica en un solo servicio.",
        result: "Las agencias siguen operando sin conexión y la recepción y despacho son más rápidos.",
        stack: ["Android", "Java", "SQLite"],
      },
      {
        title: "Envío automático de boletos por correo",
        context: "Pullman Bus · Comunicación con clientes",
        problem: "Los correos con boletos se veían anticuados y no reflejaban la marca.",
        solution: "Diseñé una API con Express sobre Bun, plantillas con React Email y envío mediante SendGrid.",
        result: "Una imagen más profesional y consistente para cada cliente que compra un pasaje.",
        stack: ["Express", "Bun", "React Email", "SendGrid"],
      },
    ],
  },
  side: {
    title: "Proyectos personales y código abierto",
    cta: "Ver código",
    items: [
      { name: "Next.js Chat", text: "Frontend de chat en tiempo real con autenticación.", link: "https://github.com/jcandiap/nextjs-chat", stack: ["Next.js", "Zustand", "Tailwind"] },
      { name: "Node Chat API", text: "Backend de chat con autenticación JWT y WebSockets.", link: "https://github.com/jcandiap/node-chat-app", stack: ["Node.js", "Socket.io", "MongoDB"] },
      { name: "Este sitio", text: "Portafolio bilingüe hecho con Next.js y Tailwind, exportado como sitio estático.", link: "https://github.com/jcandiap/portfolio", stack: ["Next.js", "TypeScript", "Tailwind"] },
    ],
  },
  skills: { title: "Tecnologías" },
  experience: {
    title: "Experiencia",
    jobs: [
      {
        company: "TACTECH",
        role: "Desarrollador Full Stack Semi Senior",
        dates: "Ago 2026 – Nov 2026",
        points: ["Microservicios y capas BFF en NestJS", "Autenticación con Microsoft Entra ID", "Diseño de tablas e índices para rendimiento"],
      },
      {
        company: "Pullman Bus",
        role: "Desarrollador Full Stack",
        dates: "Dic 2019 – Ago 2026",
        points: ["Plataforma de venta de pasajes en Next.js", "Migración de VB6/C# a ERPs modernos", "APIs Java, app Android, CI/CD y ETL"],
      },
      { company: "Pullman Bus", role: "Analista Programador (Práctica)", dates: "Dic 2018 – Feb 2019", points: [] },
    ],
    educationTitle: "Educación",
    education: [
      { school: "Duoc UC", degree: "Ingeniería en Informática", dates: "2016 – 2019" },
      { school: "Duoc UC (CFT)", degree: "Analista Programador Computacional", dates: "2016 – 2018" },
    ],
  },
  contact: {
    title: "¿Tienes un proyecto en mente?",
    text: "Cuéntame qué necesitas y te respondo con cómo lo abordaría, una estimación de tiempo y un precio.",
    upwork: "Contrátame en Upwork",
    linkedin: "Escríbeme en LinkedIn",
    form: {
      name: "Nombre",
      email: "Tu correo",
      message: "Cuéntame sobre tu proyecto",
      send: "Enviar mensaje",
      sending: "Enviando...",
      ok: "¡Gracias! Te responderé pronto.",
      error: "Algo salió mal. Inténtalo de nuevo o escríbeme en Upwork.",
      or: "O escríbeme en",
    },
  },
  footer: "Hecho con Next.js.",
  switchLang: "English",
};

export const content: Record<Locale, Content> = { en, es };
