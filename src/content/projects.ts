import type { Project } from "./types";

/**
 * Los proyectos del índice. Los productos privados van sin nombre: se describen
 * por lo que hacen. En los de trabajo solo cuenta el papel en general, sin cifras ni
 * logros propios; las cifras de los personales salen de sus repositorios.
 */
export const projects: Project[] = [
  {
    slug: "voice-agents",
    shape: "wave",
    title: { es: "Agentes de voz", en: "Voice agents" },
    category: { es: "Plataforma SaaS", en: "SaaS platform" },
    year: "2025–2026",
    client: { es: "Producto privado", en: "Private product" },
    role: { es: "Responsable técnico · full-stack", en: "Tech lead · full-stack" },
    headline: {
      es: "Una plataforma que llama a cada lead con un agente de voz y analiza la conversación.",
      en: "A platform that calls every lead with a voice agent and analyses the conversation.",
    },
    summary: {
      es: "Soy el responsable técnico de la plataforma. La API corre en Hono sobre Cloudflare Workers, los datos viven en PostgreSQL con Drizzle y RLS, y el panel está hecho con Next.js.",
      en: "I'm the platform's tech lead. The API runs on Hono over Cloudflare Workers, the data lives in PostgreSQL with Drizzle and RLS, and the dashboard is built with Next.js.",
    },
    tags: ["Hono", "Cloudflare Workers", "PostgreSQL", "Next.js"],
    sections: [
      {
        label: { es: "Planificador", en: "Scheduler" },
        title: { es: "Un planificador distribuido de llamadas", en: "A distributed call scheduler" },
        body: {
          es: "Reparte la capacidad de forma justa entre campañas, respeta las ventanas horarias y gestiona los reintentos. Corre sobre Workers y reclama el trabajo con bloqueos en PostgreSQL, así que varias instancias trabajan a la vez sin pisarse.",
          en: "It shares capacity fairly between campaigns, respects calling windows and handles retries. It runs on Workers and claims work through PostgreSQL row locks, so several instances work at once without stepping on each other.",
        },
      },
      {
        label: { es: "Automatizaciones", en: "Automations" },
        title: { es: "Un motor de automatizaciones por reglas", en: "A rule-based automation engine" },
        body: {
          es: "Disparadores, condiciones y acciones sobre cada lead, con arquitectura hexagonal: la lógica de negocio no depende ni de la telefonía ni del proveedor de IA.",
          en: "Triggers, conditions and actions on every lead, with a hexagonal architecture: the business logic depends on neither the telephony nor the AI provider.",
        },
      },
      {
        label: { es: "Análisis", en: "Analysis" },
        title: { es: "Cada llamada, analizada con IA", en: "Every call, analysed by AI" },
        body: {
          es: "Cada conversación se transcribe y se evalúa automáticamente. El resultado vuelve a la ficha del lead y alimenta las automatizaciones. La telefonía va por SIP con los datos alojados en la UE.",
          en: "Every conversation is transcribed and scored automatically. The result goes back to the lead and feeds the automations. Telephony runs over SIP with the data hosted in the EU.",
        },
      },
      {
        label: { es: "Gobierno", en: "Governance" },
        title: { es: "Decisiones escritas, entregas seguras", en: "Written decisions, safe releases" },
        body: {
          es: "Las decisiones de arquitectura quedan documentadas en ADR, y el CI aplica políticas de PR y de promoción entre entornos para entregar rápido sin romper nada.",
          en: "Architecture decisions are written down as ADRs, and CI enforces pull request and environment promotion policies so we ship fast without breaking things.",
        },
      },
    ],
  },
  {
    slug: "b2b-collections",
    shape: "stack",
    title: { es: "Recobro B2B", en: "B2B collections" },
    category: { es: "SaaS multi-tenant", en: "Multi-tenant SaaS" },
    year: "2025–2026",
    client: { es: "Producto privado", en: "Private product" },
    role: { es: "Full-stack · datos y rendimiento", en: "Full-stack · data and performance" },
    headline: {
      es: "Un SaaS multi-tenant para que las empresas cobren lo que se les debe.",
      en: "A multi-tenant SaaS that helps companies get paid what they're owed.",
    },
    summary: {
      es: "Trabajo en la parte que no se ve: la ingesta de datos desde los ERP, el rendimiento de PostgreSQL, las transacciones críticas y la autorización en la propia base de datos.",
      en: "I work on the part nobody sees: ingesting ERP data, PostgreSQL performance, critical transactions and authorisation inside the database itself.",
    },
    tags: ["PostgreSQL", "Supabase", "TypeScript", "Playwright"],
    sections: [
      {
        label: { es: "Ingesta", en: "Ingestion" },
        title: { es: "Datos que llegan de los ERP", en: "Data coming from ERPs" },
        body: {
          es: "Facturas y clientes importados desde el ERP de cada empresa y validados antes de tocar la base de datos.",
          en: "Invoices and customers imported from each company's ERP and validated before they reach the database.",
        },
      },
      {
        label: { es: "Rendimiento", en: "Performance" },
        title: { es: "PostgreSQL bajo carga", en: "PostgreSQL under load" },
        body: {
          es: "Índices, consultas reescritas y planes de ejecución revisados para que las vistas con miles de facturas respondan al momento.",
          en: "Indexes, rewritten queries and reviewed execution plans so views with thousands of invoices answer instantly.",
        },
      },
      {
        label: { es: "Seguridad", en: "Security" },
        title: { es: "Cada empresa, aislada", en: "Every company, isolated" },
        body: {
          es: "Autorización a nivel de base de datos con RLS y transacciones que nunca dejan un cobro a medias.",
          en: "Database-level authorisation with RLS, and transactions that never leave a payment half done.",
        },
      },
      {
        label: { es: "Calidad", en: "Quality" },
        title: { es: "Tests contra Postgres real", en: "Tests against real Postgres" },
        body: {
          es: "Tests contra una base de datos real, no contra simulaciones, y pruebas e2e con Playwright sobre los flujos críticos.",
          en: "Tests against a real database, not mocks, plus Playwright end-to-end tests on the critical flows.",
        },
      },
    ],
  },
  {
    slug: "travel-gateway",
    shape: "funnel",
    title: { es: "Gateway turístico", en: "Travel gateway" },
    category: { es: "Integración B2B", en: "B2B integration" },
    year: "2026",
    client: { es: "Confidencial · turismo", en: "Confidential · travel" },
    role: { es: "Full-stack · integración", en: "Full-stack · integration" },
    headline: {
      es: "Varios proveedores de circuitos y hoteles detrás de una sola API.",
      en: "Several tour and hotel suppliers behind a single API.",
    },
    summary: {
      es: "Un gateway que reúne proveedores turísticos con protocolos distintos bajo una única API REST. Está en producción y gestiona reservas de varios pasos.",
      en: "A gateway that puts travel suppliers with different protocols behind one REST API. It's in production and handles multi-step bookings.",
    },
    tags: ["Bun", "Hono", "Zod", "SQLite", "OpenAPI"],
    sections: [
      {
        label: { es: "Traducción", en: "Translation" },
        title: { es: "SOAP y XML fuera, REST y JSON dentro", en: "SOAP and XML outside, REST and JSON inside" },
        body: {
          es: "Cada proveedor habla su propio idioma. El gateway lo traduce a un modelo común, documentado con OpenAPI, para que quien lo integra no tenga que conocerlos.",
          en: "Every supplier speaks its own language. The gateway translates it into one shared model, documented with OpenAPI, so whoever integrates it never has to learn them.",
        },
      },
      {
        label: { es: "Reservas", en: "Bookings" },
        title: { es: "Reservas de varios pasos, sin duplicados", en: "Multi-step bookings, no duplicates" },
        body: {
          es: "Cotizar, bloquear y confirmar con idempotencia: una petición repetida o un proveedor lento nunca generan dos reservas.",
          en: "Quote, hold and confirm with idempotency: a repeated request or a slow supplier never creates two bookings.",
        },
      },
      {
        label: { es: "Capacidades", en: "Capabilities" },
        title: { es: "Lo que permite cada proveedor, declarado", en: "What each supplier allows, declared" },
        body: {
          es: "Cancelar, modificar o consultar una reserva depende del proveedor. Un registro de capacidades lo declara en un sitio, en vez de repartirlo por cada endpoint.",
          en: "Cancelling, changing or looking up a booking depends on the supplier. A capability registry declares it in one place instead of scattering it across endpoints.",
        },
      },
      {
        label: { es: "Observabilidad", en: "Observability" },
        title: { es: "Logs, despliegues y disponibilidad juntos", en: "Logs, deploys and uptime together" },
        body: {
          es: "Un sistema de observabilidad propio, con Bun, SQLite y Docker, reúne en un panel los logs, los despliegues y la disponibilidad de la misma infraestructura.",
          en: "A custom observability system, built with Bun, SQLite and Docker, brings together the logs, deploys and uptime of the same infrastructure in one dashboard.",
        },
      },
    ],
  },
  {
    slug: "yndika-triniom",
    shape: "portfolio",
    title: { es: "Yndika · Triniom", en: "Yndika · Triniom" },
    category: { es: "Plataforma de riesgo B2B", en: "B2B risk platform" },
    year: "2021–2026",
    client: { es: "Atlax 360", en: "Atlax 360" },
    role: { es: "Frontend · evolución y mantenimiento", en: "Frontend · evolution and maintenance" },
    headline: {
      es: "Dos plataformas de riesgo comercial: de la admisión de un cliente al cobro de sus facturas.",
      en: "Two commercial credit-risk platforms: from taking on a customer to collecting their invoices.",
    },
    summary: {
      es: "Yndika y Triniom acompañan a una empresa en toda la vida de su cartera de clientes: admitirlos, vigilar su riesgo, asegurar el crédito, financiar sus facturas y recobrar lo que no se paga. Desde 2021 me dedico a su evolución y mantenimiento.",
      en: "Yndika and Triniom support a company through the whole life of its customer portfolio: taking customers on, watching their risk, insuring the credit, financing their invoices and recovering what goes unpaid. Since 2021 I've worked on their evolution and maintenance.",
    },
    tags: ["Vue", "TypeScript", "Azure DevOps", "Application Insights"],
    sections: [
      {
        label: { es: "Producto", en: "Product" },
        title: { es: "Seguro de crédito, financiación y recobro", en: "Credit insurance, financing and recovery" },
        body: {
          es: "Coberturas e importes asegurados, financiación de facturas con ofertas vinculantes y planes de pago trazables en el recobro.",
          en: "Coverage and insured amounts, invoice financing with binding offers, and traceable payment plans in debt recovery.",
        },
      },
      {
        label: { es: "Datos", en: "Data" },
        title: { es: "Importes que cuadran", en: "Amounts that add up" },
        body: {
          es: "Cifras de 16 dígitos o más sin perder precisión, la moneda con el formato de cada país y el IBAN validado según el país.",
          en: "Figures of 16 digits or more without losing precision, currency in each country's format and IBANs validated per country.",
        },
      },
      {
        label: { es: "Interfaz", en: "Interface" },
        title: { es: "Una interfaz que se mantiene al día", en: "An interface kept up to date" },
        body: {
          es: "Estilos en CSS con las decisiones escritas en ADR, tablas, grids y formularios renovados, y un acceso con recuperación de contraseña y sesiones que caducan sin sobresaltos.",
          en: "CSS styles with the decisions written down as ADRs, refreshed tables, grids and forms, and a sign-in with password recovery and sessions that expire gracefully.",
        },
      },
      {
        label: { es: "Producción", en: "Production" },
        title: { es: "Entornos y telemetría", en: "Environments and telemetry" },
        body: {
          es: "Despliegues en contenedores con pipelines de Azure DevOps para cada entorno, y telemetría con Application Insights para ver qué pasa en producción.",
          en: "Container deployments with Azure DevOps pipelines for each environment, and Application Insights telemetry to see what happens in production.",
        },
      },
    ],
  },
  {
    slug: "hyrox-coach",
    shape: "pulse",
    title: { es: "HYROX Coach", en: "HYROX Coach" },
    category: { es: "App nativa", en: "Native app" },
    year: "2026",
    client: { es: "Proyecto propio", en: "Personal project" },
    role: { es: "Diseño y desarrollo completo", en: "End-to-end design and build" },
    headline: {
      es: "Un entrenador de HYROX en el iPhone y en el Apple Watch.",
      en: "A HYROX coach on the iPhone and the Apple Watch.",
    },
    summary: {
      es: "App nativa que guía cada entreno paso a paso y mide la carga y la recuperación. Tiene su propio backend y un servidor MCP para que un agente de IA trabaje con los datos de entreno.",
      en: "A native app that guides every workout step by step and tracks load and recovery. It has its own backend and an MCP server so an AI agent can work with the training data.",
    },
    tags: ["SwiftUI", "HealthKit", "Bun", "SQLite", "MCP"],
    metric: { value: "150+", label: { es: "tests", en: "tests" } },
    sections: [
      {
        label: { es: "Reloj", en: "Watch" },
        title: { es: "El entreno, guiado desde la muñeca", en: "The workout, guided from the wrist" },
        body: {
          es: "SwiftUI en iPhone y Apple Watch, con un núcleo en Swift compartido entre las dos plataformas.",
          en: "SwiftUI on iPhone and Apple Watch, with a Swift core shared by both platforms.",
        },
      },
      {
        label: { es: "Carga", en: "Load" },
        title: { es: "Carga y recuperación", en: "Load and recovery" },
        body: {
          es: "Lee HealthKit para saber cuánto has entrenado y cuánto te falta para estar recuperado.",
          en: "It reads HealthKit to know how much you've trained and how far you are from being recovered.",
        },
      },
      {
        label: { es: "Backend", en: "Backend" },
        title: { es: "Un backend propio y pequeño", en: "A small backend of its own" },
        body: {
          es: "Bun y SQLite: los datos de entreno no pasan por servicios de terceros.",
          en: "Bun and SQLite: training data never goes through third-party services.",
        },
      },
      {
        label: { es: "Agente", en: "Agent" },
        title: { es: "Un entrenador IA con acceso a tus datos", en: "An AI coach with access to your data" },
        body: {
          es: "El servidor MCP da a un agente de IA acceso a los entrenos para revisar el plan y ajustarlo.",
          en: "The MCP server gives an AI agent access to the workouts so it can review the plan and adjust it.",
        },
      },
    ],
  },
  {
    slug: "decision-log",
    shape: "helix",
    title: { es: "Registro de decisiones", en: "Decision log" },
    category: { es: "SaaS multi-tenant", en: "Multi-tenant SaaS" },
    year: "2026",
    client: { es: "Proyecto propio", en: "Personal project" },
    role: { es: "Diseño y desarrollo completo", en: "End-to-end design and build" },
    headline: {
      es: "Cada decisión técnica, con su historia y sus pruebas.",
      en: "Every technical decision, with its history and its evidence.",
    },
    summary: {
      es: "Aplicación para registrar decisiones técnicas con su línea de tiempo y las evidencias que las sostienen: commits, PR y tareas.",
      en: "An app to record technical decisions with their timeline and the evidence behind them: commits, pull requests and tasks.",
    },
    tags: ["Next.js", "Hono", "Supabase", "RLS"],
    sections: [
      {
        label: { es: "Historia", en: "Timeline" },
        title: { es: "Qué se decidió, cuándo y por qué", en: "What was decided, when and why" },
        body: {
          es: "Cada decisión guarda su contexto, las alternativas que se descartaron y lo que pasó después.",
          en: "Each decision keeps its context, the alternatives that were ruled out and what happened next.",
        },
      },
      {
        label: { es: "Evidencias", en: "Evidence" },
        title: { es: "Atada al código", en: "Tied to the code" },
        body: {
          es: "Commits, PR y tareas quedan enlazados a la decisión que los explica.",
          en: "Commits, pull requests and tasks stay linked to the decision that explains them.",
        },
      },
      {
        label: { es: "Aislamiento", en: "Isolation" },
        title: { es: "Espacios de trabajo aislados", en: "Isolated workspaces" },
        body: {
          es: "Supabase con RLS. El aislamiento entre espacios de trabajo se comprueba con tests SQL en cada CI.",
          en: "Supabase with RLS. Isolation between workspaces is checked by SQL tests on every CI run.",
        },
      },
      {
        label: { es: "CLI", en: "CLI" },
        title: { es: "Una CLI para personas y agentes", en: "A CLI for people and agents" },
        body: {
          es: "La misma herramienta la usa un desarrollador en la terminal y un agente de IA en mitad de su trabajo.",
          en: "The same tool serves a developer in the terminal and an AI agent in the middle of its work.",
        },
      },
    ],
  },
  {
    slug: "agent-automations",
    shape: "graph",
    title: { es: "Automatizaciones con agentes", en: "Agent automations" },
    category: { es: "IA aplicada · en desarrollo", en: "Applied AI · in progress" },
    year: "2026",
    client: { es: "Proyecto propio", en: "Personal project" },
    role: { es: "Arquitectura y desarrollo", en: "Architecture and build" },
    headline: {
      es: "Automatizaciones que combinan pasos fijos, IA y revisión humana.",
      en: "Automations that combine fixed steps, AI and human review.",
    },
    summary: {
      es: "Plataforma para construir y operar automatizaciones con agentes de IA, con un entorno aislado y sin red para cada cliente. TypeScript sobre Bun, con la arquitectura documentada en ADR.",
      en: "A platform to build and run automations with AI agents, with an isolated, network-less environment for each client. TypeScript on Bun, with the architecture documented in ADRs.",
    },
    tags: ["TypeScript", "Bun", "ADR"],
    metric: { value: "100/100", label: { es: "documentos bien clasificados", en: "documents classified correctly" } },
    sections: [
      {
        label: { es: "Pasos", en: "Steps" },
        title: { es: "Fijos, de IA y de personas", en: "Fixed, AI and human" },
        body: {
          es: "Cada flujo mezcla pasos deterministas, pasos que resuelve un agente y aprobaciones de una persona.",
          en: "Each flow mixes deterministic steps, steps an agent resolves and approvals from a person.",
        },
      },
      {
        label: { es: "Aislamiento", en: "Isolation" },
        title: { es: "Un entorno sin red por cliente", en: "One network-less environment per client" },
        body: {
          es: "Los documentos de cada cliente se procesan en su propio entorno aislado, sin salida a internet.",
          en: "Each client's documents are processed in their own isolated environment, with no internet access.",
        },
      },
      {
        label: { es: "Primer caso", en: "First case" },
        title: { es: "Facturas y nóminas que llegan por correo", en: "Invoices and payslips arriving by email" },
        body: {
          es: "Las lee, las valida y pide la aprobación respondiendo al propio correo.",
          en: "It reads them, validates them and asks for approval by replying to the same email.",
        },
      },
      {
        label: { es: "Resultado", en: "Result" },
        title: { es: "Cien de cien", en: "A hundred out of a hundred" },
        body: {
          es: "En una prueba con 100 documentos ficticios clasificó bien todos y detectó todas las anomalías.",
          en: "In a test with 100 synthetic documents it classified every one correctly and caught every anomaly.",
        },
      },
    ],
  },
  {
    slug: "ai-reels",
    shape: "frame",
    title: { es: "Reels con IA", en: "AI reels" },
    category: { es: "IA aplicada", en: "Applied AI" },
    year: "2026",
    client: { es: "Proyecto propio", en: "Personal project" },
    role: { es: "Diseño y desarrollo completo", en: "End-to-end design and build" },
    headline: {
      es: "De una idea a un reel publicado, con una persona aprobando cada paso.",
      en: "From an idea to a published reel, with a person approving every step.",
    },
    summary: {
      es: "Sistema que lleva una idea hasta el reel publicado en Instagram: guion, voz sintética, motion design, escenas 3D y publicación. Lo usa una operadora sin perfil técnico desde un panel web.",
      en: "A system that takes an idea all the way to a published Instagram reel: script, synthetic voice, motion design, 3D scenes and publishing. A non-technical operator runs it from a web dashboard.",
    },
    tags: ["Next.js", "Remotion", "Cloudflare Workers", "Claude", "ElevenLabs"],
    sections: [
      {
        label: { es: "Guion", en: "Script" },
        title: { es: "Guion y voz", en: "Script and voice" },
        body: {
          es: "El guion se escribe con Claude y se locuta con ElevenLabs. Whisper comprueba que la voz dice lo que tiene que decir.",
          en: "The script is written with Claude and voiced with ElevenLabs. Whisper checks the voice says what it should.",
        },
      },
      {
        label: { es: "Montaje", en: "Editing" },
        title: { es: "Motion design que sigue la voz", en: "Motion design that follows the voice" },
        body: {
          es: "Escenas animadas con Remotion, generadas frase a frase a partir del guion.",
          en: "Animated scenes in Remotion, generated sentence by sentence from the script.",
        },
      },
      {
        label: { es: "3D", en: "3D" },
        title: { es: "Escenas 3D renderizadas en GPU", en: "3D scenes rendered on a GPU" },
        body: {
          es: "Los planos en 3D se renderizan en una máquina con gráfica y se montan dentro del reel.",
          en: "The 3D shots are rendered on a GPU machine and cut into the reel.",
        },
      },
      {
        label: { es: "Publicación", en: "Publishing" },
        title: { es: "Nada sale sin aprobación", en: "Nothing ships without approval" },
        body: {
          es: "La publicación va por la API oficial de Meta, y ningún reel sale sin el visto bueno de una persona.",
          en: "Publishing goes through Meta's official API, and no reel goes out without a person's sign-off.",
        },
      },
    ],
  },
  {
    slug: "agent-harness",
    shape: "shield",
    title: { es: "Arnés de agentes", en: "Agent harness" },
    category: { es: "Herramientas", en: "Tooling" },
    year: "2026",
    client: { es: "Uso propio", en: "Personal use" },
    role: { es: "Configuración y extensión", en: "Configuration and extension" },
    headline: {
      es: "Una capa de control para trabajar con varios agentes de IA sin bajar el listón.",
      en: "A control layer for working with several AI agents without lowering the bar.",
    },
    summary: {
      es: "Capa de control sobre Claude Code, construida a partir de una base existente: reglas automáticas que limitan lo que puede hacer cada agente y revisión con evidencia antes de cada commit.",
      en: "A control layer on top of Claude Code, built from an existing base: automatic rules that limit what each agent can do, and evidence-based review before every commit.",
    },
    tags: ["Claude Code", "Shell", "launchd", "systemd"],
    sections: [
      {
        label: { es: "Límites", en: "Limits" },
        title: { es: "Reglas que no dependen de la memoria", en: "Rules that don't rely on memory" },
        body: {
          es: "Lo que un agente no debe hacer no depende de que se acuerde: una regla lo bloquea antes de que se ejecute.",
          en: "What an agent must not do doesn't depend on it remembering: a rule blocks it before it runs.",
        },
      },
      {
        label: { es: "Revisión", en: "Review" },
        title: { es: "Evidencia antes de cada commit", en: "Evidence before every commit" },
        body: {
          es: "Varios agentes en paralelo y revisiones adversariales: nada se integra sin pruebas que lo respalden.",
          en: "Several agents in parallel and adversarial reviews: nothing is merged without proof behind it.",
        },
      },
      {
        label: { es: "Tareas", en: "Jobs" },
        title: { es: "Tareas programadas en macOS y Linux", en: "Scheduled jobs on macOS and Linux" },
        body: {
          es: "Los mismos trabajos periódicos, a la misma hora, en las dos máquinas.",
          en: "The same periodic jobs, at the same time, on both machines.",
        },
      },
      {
        label: { es: "Mejora", en: "Improvement" },
        title: { es: "Un análisis nocturno de trazas", en: "A nightly trace review" },
        body: {
          es: "Cada noche revisa lo que hicieron los agentes y propone mejoras. Las aprueba siempre una persona.",
          en: "Every night it reviews what the agents did and proposes improvements. A person always approves them.",
        },
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectIndex(slug: string): number {
  return projects.findIndex((p) => p.slug === slug);
}
