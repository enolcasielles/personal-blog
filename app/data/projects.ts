export type ProjectType = 'personal' | 'client' | 'experiment';

// Lo que no depende del idioma. El dibujo de portada está en project-covers.ts.
interface ProjectBase {
  id: string;
  type: ProjectType;
  order: number;
  publishedAt: string;
  technologies: string[];
  websiteUrl?: string;
  repoUrl?: string;
  blogUrl?: string;
}

interface ProjectCopy {
  title: string;
  summary: string;
  role: string;
  situation: string;
  work: string[];
  // Qué cambió o en qué estado está. Solo hechos comprobables: si no hay
  // dato, se deja fuera y la página omite el bloque.
  outcome?: string;
}

export type Project = ProjectBase & ProjectCopy;

const base: ProjectBase[] = [
  {
    id: 'beeping',
    type: 'client',
    order: 10,
    publishedAt: '2024-02-01',
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'MySQL', 'Aurora Serverless', 'Shopify API', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    id: 'airhopping',
    type: 'client',
    order: 20,
    publishedAt: '2024-01-01',
    technologies: ['Angular', 'Flutter', 'Ionic', 'Django', 'Express', 'TypeScript', 'Python', 'Azure'],
  },
  {
    id: 'tappy',
    type: 'client',
    order: 30,
    publishedAt: '2024-03-01',
    technologies: ['NestJS', 'TypeScript', 'MySQL', 'Flutter', 'Docker', 'AWS', 'Elastic Beanstalk', 'Aurora'],
  },
  {
    id: 'rockstar-data',
    type: 'personal',
    order: 1,
    publishedAt: '2026-04-01',
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'React Native', 'Expo', 'PostgreSQL', 'OpenAI', 'AWS', 'Terraform'],
    websiteUrl: 'https://www.rockstardata.ai',
  },
  {
    id: 'atalaya',
    type: 'personal',
    order: 2,
    publishedAt: '2026-11-01',
    technologies: ['TypeScript', 'React', 'Hono', 'PostgreSQL', 'OpenAI', 'AWS', 'Terraform', 'GitHub Actions'],
  },
  {
    id: 'mooviment',
    type: 'personal',
    order: 10,
    publishedAt: '2024-05-01',
    technologies: ['Angular', 'React', 'Flutter', 'Wikitude', 'Express', 'WooCommerce', 'AWS Lambda'],
    websiteUrl: 'https://www.mooviment.com',
  },
  {
    id: 'moneyup',
    type: 'personal',
    order: 20,
    publishedAt: '2023-11-01',
    technologies: ['Ionic', 'Node.js', 'TypeScript', 'MongoDB', 'Azure'],
  },
  {
    id: 'fluento',
    type: 'experiment',
    order: 10,
    publishedAt: '2024-12-20',
    technologies: ['Next.js', 'React Native', 'Expo', 'OpenAI', 'Kafka', 'PostgreSQL'],
    repoUrl: 'https://github.com/enolcasielles/fluento-app',
    blogUrl: '/blog/construyendo-fluento',
  },
  {
    id: 'memomate',
    type: 'experiment',
    order: 20,
    publishedAt: '2024-12-04',
    technologies: ['Next.js', 'OpenAI', 'PostgreSQL', 'Pinecone', 'Telegram API', 'Stripe'],
    repoUrl: 'https://github.com/enolcasielles/memo-mate',
    blogUrl: '/blog/memomate',
  },
  {
    id: 'ai-agency',
    type: 'experiment',
    order: 30,
    publishedAt: '2024-04-15',
    technologies: ['OpenAI', 'Next.js', 'TypeScript', 'Server-Sent Events', 'pnpm'],
    repoUrl: 'https://github.com/enolcasielles/ai-agency-typescript',
    blogUrl: '/blog/agencia-ia-proyecto-base',
  },
  {
    id: 'hexagonal-monorepo',
    type: 'experiment',
    order: 40,
    publishedAt: '2024-01-15',
    technologies: ['TypeScript', 'Next.js', 'NestJS', 'pnpm'],
    repoUrl: 'https://github.com/enolcasielles/next-nest-clean-arquitecture',
    blogUrl: '/blog/next-nest-clean-arquitecture',
  },
];

const copy: Record<string, Record<string, ProjectCopy>> = {
  es: {
    beeping: {
      title: 'Beeping',
      summary: 'El sistema con el que un almacén prepara los pedidos de varias tiendas online conectadas a Shopify.',
      role: 'Desarrollador full stack',
      situation:
        'Un centro logístico prepara pedidos para muchas tiendas online a la vez. Administración, tiendas y operarios necesitan ver la misma información, pero cada uno hace un trabajo distinto con ella.',
      work: [
        'Integré la API de Shopify para que los pedidos de cada tienda entren solos en el almacén.',
        'Construí un flujo de trabajo para cada perfil (administrador, tienda y operario), con sus propios permisos.',
        'Desarrollé la gestión de almacén para la preparación de pedidos y los informes de actividad.',
        'Desplegué la plataforma en Kubernetes sobre AWS, con una base de datos que ajusta su capacidad a la demanda.',
      ],
    },
    airhopping: {
      title: 'Airhopping',
      summary: 'La web, las apps y el panel de operaciones de una agencia de viajes multidestino.',
      role: 'Desarrollador frontend y móvil',
      situation:
        'Airhopping vende viajes con varios destinos encadenados. Necesitaba una web y una app para el viajero y, por detrás, una herramienta para que su equipo gestionara cada viaje y cada reserva.',
      work: [
        'Desarrollé la primera versión de la web en Angular.',
        'Diseñé y construí el panel de operaciones que usa el equipo interno para gestionar viajes y reservas.',
        'Saqué la primera app móvil con Ionic y después lideré su migración a Flutter.',
        'Añadí funcionalidad al backend en Django cuando el producto lo pedía.',
      ],
      outcome:
        'La app completó el paso de Ionic a Flutter. Trabajé con ellos entre 2017 y 2022, desde la primera versión de la web.',
    },
    tappy: {
      title: 'Tappy',
      summary: 'Grifos de cerveza conectados que el cliente abre y paga desde el móvil.',
      role: 'Responsable de backend',
      situation:
        'Tappy quería que los clientes de un bar se sirvieran su propia cerveza. Eso obliga a coordinar tres cosas que fallan de formas distintas: un grifo físico, una app y un cobro.',
      work: [
        'Diseñé y construí el backend que decide quién puede abrir cada grifo y registra lo que consume.',
        'Definí la API que comunica la app con los dispositivos.',
        'Integré los pagos y el saldo de cada usuario.',
        'Monté la infraestructura en AWS, los despliegues automáticos y la monitorización de los grifos.',
        'Supervisé la app en Flutter y colaboré en su desarrollo.',
      ],
    },
    'rockstar-data': {
      title: 'RockStar Data',
      summary: 'Los datos de todos los locales de un grupo de restauración en un solo sitio, con asesores de IA a los que preguntar.',
      role: 'Cofundador y CTO',
      situation:
        'Un grupo de restauración tiene las ventas en el TPV, las compras en otro programa y los turnos y la contabilidad en otros más. Para saber cómo va el negocio, alguien junta todo a mano en una hoja de cálculo.',
      work: [
        'Diseñé la arquitectura que trae los datos de cada sistema, sin que el grupo cambie las herramientas que ya usa.',
        'Dirijo al equipo de desarrollo y programo con él la plataforma, tanto la web como la app móvil.',
        'Integré la plataforma de datos en la base de datos principal: menos sistemas que mantener y cambios mucho más rápidos.',
        'Diseñé un motor de dashboards por configuración, para montar uno nuevo sin programarlo.',
        'Implanté un flujo de desarrollo en el que personas y agentes de IA trabajan sobre un plan.',
        'Incorporamos asesores de IA que responden con los datos del negocio y solo con lo que cada persona tiene permiso para ver.',
      ],
      outcome: 'En producción y en desarrollo continuo. Es mi trabajo principal desde abril de 2026.',
    },
    atalaya: {
      title: 'Atalaya',
      summary: 'Mi producto para empresas pequeñas: software a medida por una cuota mensual, con el mantenimiento y las mejoras incluidos.',
      role: 'Fundador',
      situation:
        'El software a medida suele salir caro porque cada proyecto empieza de cero y luego se mantiene por separado. Por eso muchas empresas pequeñas siguen con hojas de cálculo.',
      work: [
        'Construí una base común de la que nace la aplicación de cada cliente y desde la que recibe las mejoras.',
        'Separé los datos: cada cliente tiene su propia base de datos.',
        'Diseñé el ciclo de cambios: el cliente lo pide desde su aplicación, lo prueba en un enlace y lo aprueba antes de publicarlo.',
        'Uso agentes de IA para desarrollar, con pruebas automáticas que cada cambio debe superar.',
      ],
      outcome: 'En producción desde noviembre de 2026. El primer cliente es un bar de tapas que gestiona con ella sus proveedores y facturas.',
    },
    mooviment: {
      title: 'Mooviment',
      summary: 'Imágenes que cobran vida: apuntas con el móvil y el vídeo aparece sobre ellas.',
      role: 'Fundador y CTO',
      situation:
        'Mooviment vincula un vídeo a una imagen mediante realidad aumentada. Para venderlo como producto hacía falta todo el recorrido: crear la experiencia, comprarla y verla.',
      work: [
        'Construí el editor con el que cada cliente crea su producto y lo integré con la tienda en WooCommerce.',
        'Desarrollé la app en Flutter que reconoce la imagen y reproduce el vídeo encima.',
        'Monté la API y el procesado de vídeo e imagen en AWS.',
      ],
      outcome: 'Sigue activo como proyecto paralelo.',
    },
    moneyup: {
      title: 'MoneyUp',
      summary: 'Una app que se conecta a tu banco y te ayuda a ahorrar para un objetivo concreto.',
      role: 'Cofundador y CTO',
      situation:
        'Ahorrar para algo concreto es difícil cuando todo el dinero está en la misma cuenta. MoneyUp lo separaba de forma virtual, sin moverlo del banco.',
      work: [
        'Integré las API bancarias para leer saldos y movimientos.',
        'Diseñé el ahorro virtual: cuánto apartar para cada objetivo según los gastos de cada persona.',
        'Desarrollé la app móvil, el backend y los avisos.',
      ],
      outcome: 'Estuvo en marcha entre 2016 y 2017.',
    },
    fluento: {
      title: 'Fluento',
      summary: 'Una app para mejorar el inglés traduciendo frases, con corrección por IA.',
      role: 'Proyecto personal',
      situation:
        'Quería practicar inglés con traducción inversa: lees una frase en español, la escribes en inglés y comparas. El problema es que hay muchas respuestas correctas y hace falta alguien que te corrija.',
      work: [
        'Usé un modelo de lenguaje para evaluar gramática, vocabulario y naturalidad de cada respuesta.',
        'Añadí repetición espaciada, inspirada en Anki, para que vuelvan las frases que más cuestan.',
        'Integré reconocimiento de voz y lectura en voz alta.',
      ],
    },
    memomate: {
      title: 'MemoMate',
      summary: 'Un bot de Telegram que recuerda lo que le cuentas sobre tus contactos.',
      role: 'Proyecto personal',
      situation:
        'Olvidamos detalles de la gente que conocemos, y nadie rellena una ficha después de cada conversación. La idea era poder contárselo a un chat y preguntarle más tarde.',
      work: [
        'Conecté Telegram con un asistente que extrae los datos de cada mensaje y los guarda ordenados.',
        'Añadí búsqueda semántica para encontrar a alguien por lo que recuerdas de esa persona.',
        'Implementé suscripciones y control de uso con Stripe.',
      ],
    },
    'ai-agency': {
      title: 'Base para agencias de IA',
      summary: 'Una estructura en TypeScript para crear y probar varios agentes de IA que colaboran.',
      role: 'Proyecto personal',
      situation:
        'Un solo asistente se queda corto cuando la tarea mezcla varios trabajos. Quería una base para repartirla entre agentes y ver qué hace cada uno.',
      work: [
        'Diseñé una estructura modular para definir agentes y sus herramientas.',
        'Resolví la comunicación entre los agentes y con la persona que los usa.',
        'Construí una web para probar las agencias y seguir la conversación.',
      ],
    },
    'hexagonal-monorepo': {
      title: 'Arquitectura hexagonal en un monorepo',
      summary: 'Un ejemplo completo de cómo separar negocio e infraestructura con Next.js y NestJS.',
      role: 'Proyecto personal',
      situation:
        'Se escribe mucho sobre arquitectura hexagonal y hay pocos ejemplos que se puedan ejecutar. Quise construir uno con una web y una API que comparten la misma lógica de negocio.',
      work: [
        'Separé dominio, casos de uso e infraestructura en paquetes independientes.',
        'Conecté las piezas con inyección de dependencias para poder probarlas por separado.',
        'Configuré el monorepo y los builds con pnpm.',
      ],
    },
  },
  en: {
    beeping: {
      title: 'Beeping',
      summary: 'The system a warehouse uses to fulfil orders for many online stores connected to Shopify.',
      role: 'Full stack developer',
      situation:
        'A logistics centre fulfils orders for many online stores at once. Admins, stores and warehouse staff need to see the same information, but each of them does a different job with it.',
      work: [
        "Integrated the Shopify API so each store's orders reach the warehouse on their own.",
        'Built a separate workflow for admins, stores and warehouse staff, each with its own permissions.',
        'Developed the warehouse management for order picking, plus activity reports.',
        'Deployed the platform on Kubernetes in AWS, with a database that scales its capacity to demand.',
      ],
    },
    airhopping: {
      title: 'Airhopping',
      summary: 'The website, mobile apps and operations dashboard of a multi-city travel agency.',
      role: 'Frontend and mobile developer',
      situation:
        'Airhopping sells trips that chain several destinations. It needed a website and an app for travellers and, behind them, a tool for its team to manage every trip and booking.',
      work: [
        'Built the first version of the website in Angular.',
        'Designed and built the operations dashboard the internal team uses to manage trips and bookings.',
        'Shipped the first mobile app with Ionic, then led its migration to Flutter.',
        'Added backend features in Django when the product needed them.',
      ],
      outcome:
        'The app completed its move from Ionic to Flutter. I worked with them from 2017 to 2022, starting with the first version of the website.',
    },
    tappy: {
      title: 'Tappy',
      summary: 'Connected beer taps that customers open and pay for from their phone.',
      role: 'Backend lead',
      situation:
        'Tappy wanted bar customers to pour their own beer. That means coordinating three things that fail in different ways: a physical tap, an app and a payment.',
      work: [
        'Designed and built the backend that decides who can open each tap and records what they drink.',
        'Defined the API between the app and the devices.',
        "Integrated payments and each user's balance.",
        'Set up the AWS infrastructure, automated deployments and tap monitoring.',
        'Supervised the Flutter app and contributed to it.',
      ],
    },
    'rockstar-data': {
      title: 'RockStar Data',
      summary: "All of a restaurant group's data in one place, with AI advisors you can ask about it.",
      role: 'Co-founder and CTO',
      situation:
        'A restaurant group has its sales in the till system, its purchases in another program, and its shifts and accounts in others still. To know how the business is doing, someone pulls it all together by hand in a spreadsheet.',
      work: [
        'Designed the architecture that brings in data from each system, so the group keeps the tools it already uses.',
        'I lead the development team and build the platform with them, both the web app and the mobile app.',
        'Moved the data platform into the main database: fewer systems to maintain and much faster changes.',
        'Designed a configuration-driven dashboard engine, so a new one can be set up without coding it.',
        'Introduced a development workflow where people and AI agents work from a plan.',
        "We added AI advisors that answer using the business's own data, limited to what each person is allowed to see.",
      ],
      outcome: 'In production and under continuous development. It has been my main job since April 2026.',
    },
    atalaya: {
      title: 'Atalaya',
      summary: 'My product for small companies: custom software for a monthly fee, with maintenance and improvements included.',
      role: 'Founder',
      situation:
        'Custom software tends to be expensive because every project starts from scratch and is then maintained separately. That is why many small companies stay on spreadsheets.',
      work: [
        "Built a common base that each client's application starts from and keeps receiving improvements from.",
        'Kept data separate: each client has its own database.',
        'Designed the change cycle: clients request a change from their application, try it on a link and approve it before it goes live.',
        'I use AI agents for development, with automated tests every change has to pass.',
      ],
      outcome: 'In production since November 2026. The first client is a tapas bar that manages its suppliers and invoices with it.',
    },
    mooviment: {
      title: 'Mooviment',
      summary: 'Pictures that come to life: point your phone and the video plays on top.',
      role: 'Founder and CTO',
      situation:
        'Mooviment links a video to a picture using augmented reality. Selling it as a product took the whole journey: creating the experience, buying it and watching it.',
      work: [
        'Built the editor customers use to create their product, and connected it to the WooCommerce store.',
        'Developed the Flutter app that recognises the picture and plays the video over it.',
        'Set up the API and the video and image processing on AWS.',
      ],
      outcome: 'Still running as a side project.',
    },
    moneyup: {
      title: 'MoneyUp',
      summary: 'An app that connects to your bank and helps you save for a specific goal.',
      role: 'Co-founder and CTO',
      situation:
        'Saving for something specific is hard when all your money sits in one account. MoneyUp set it aside virtually, without moving it out of the bank.',
      work: [
        'Integrated banking APIs to read balances and transactions.',
        "Designed the virtual savings: how much to set aside for each goal based on each person's spending.",
        'Built the mobile app, the backend and the notifications.',
      ],
      outcome: 'It ran from 2016 to 2017.',
    },
    fluento: {
      title: 'Fluento',
      summary: 'An app for improving your English by translating sentences, corrected by AI.',
      role: 'Personal project',
      situation:
        'I wanted to practise English through reverse translation: read a sentence in Spanish, write it in English and compare. The catch is that many answers are right, so you need someone to correct you.',
      work: [
        'Used a language model to assess the grammar, vocabulary and naturalness of each answer.',
        'Added spaced repetition, inspired by Anki, so the hardest sentences come back.',
        'Integrated speech recognition and text-to-speech.',
      ],
    },
    memomate: {
      title: 'MemoMate',
      summary: 'A Telegram bot that remembers what you tell it about your contacts.',
      role: 'Personal project',
      situation:
        'We forget details about the people we meet, and nobody fills in a form after every conversation. The idea was to tell a chat instead, and ask it later.',
      work: [
        'Connected Telegram to an assistant that extracts the details from each message and stores them in order.',
        'Added semantic search, so you can find someone by whatever you remember about them.',
        'Implemented subscriptions and usage limits with Stripe.',
      ],
    },
    'ai-agency': {
      title: 'A base for AI agencies',
      summary: 'A TypeScript structure for building and testing AI agents that work together.',
      role: 'Personal project',
      situation:
        'A single assistant falls short when a task mixes several jobs. I wanted a base for splitting it between agents and seeing what each one does.',
      work: [
        'Designed a modular structure for defining agents and their tools.',
        'Worked out how agents talk to each other and to the person using them.',
        'Built a web app for testing agencies and following the conversation.',
      ],
    },
    'hexagonal-monorepo': {
      title: 'Hexagonal architecture in a monorepo',
      summary: 'A complete example of separating business logic from infrastructure with Next.js and NestJS.',
      role: 'Personal project',
      situation:
        'Much is written about hexagonal architecture, with few examples you can actually run. I set out to build one with a web app and an API sharing the same business logic.',
      work: [
        'Split domain, use cases and infrastructure into independent packages.',
        'Wired them with dependency injection so each can be tested on its own.',
        'Set up the monorepo and builds with pnpm.',
      ],
    },
  },
};

export const projects: Record<string, Project[]> = Object.fromEntries(
  Object.entries(copy).map(([locale, texts]) => [
    locale,
    base.map((project) => ({ ...project, ...texts[project.id] })),
  ]),
);

export function getProjects(locale: string, type: ProjectType): Project[] {
  return projects[locale]
    .filter((project) => project.type === type)
    .sort((a, b) => a.order - b.order);
}
