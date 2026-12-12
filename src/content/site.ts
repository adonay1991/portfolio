import type { L } from "./types";

export const SITE_URL = "https://adonayrodriguez.vercel.app";

export const person = {
  name: "Adonay Rodríguez",
  email: "adonaydaniel16@gmail.com",
  linkedin: "https://www.linkedin.com/in/adonay-rodriguez91/",
  linkedinHandle: "/in/adonay-rodriguez91",
  city: { es: "Madrid", en: "Madrid" } satisfies L,
  timeZone: "Europe/Madrid",
};

export const meta = {
  title: {
    es: "Adonay Rodríguez · Software Engineer full-stack",
    en: "Adonay Rodríguez · Full-stack Software Engineer",
  } satisfies L,
  description: {
    es: "Ingeniero de software full-stack. Plataformas SaaS e IA aplicada: arquitectura, APIs, datos e interfaces, de principio a fin y en producción.",
    en: "Full-stack software engineer. SaaS platforms and applied AI: architecture, APIs, data and interfaces, end to end and in production.",
  } satisfies L,
};

/** Textos fijos de la interfaz. */
export const ui = {
  es: {
    nav: "[ NAV ]",
    index: "[ ÍNDICE ]",
    work: "Trabajo",
    about: "Sobre mí",
    tagline: "Software engineer full-stack",
    cta: "Hablemos",
    view: "Ver proyecto",
    toIndex: "Al índice",
    scroll: "Desliza",
    next: "Siguiente proyecto",
    prevLabel: "Proyecto anterior",
    nextLabel: "Proyecto siguiente",
    startTitle: "¿Tienes algo parecido entre manos?",
    start: "Hablemos",
    gate: "Entrando en la sala",
    session: "Sesión",
    client: "Cliente:",
    role: "Rol:",
    year: "Año:",
    copy: "Clic para copiar",
    copied: "Copiado",
    profile: "Ver perfil",
    skip: "Saltar al contenido",
    language: "Idioma",
    projectsHeading: "Proyectos",
    mainNav: "Principal",
    copyFailed: "No se pudo copiar",
  },
  en: {
    nav: "[ NAV ]",
    index: "[ INDEX ]",
    work: "Work",
    about: "About",
    tagline: "Full-stack software engineer",
    cta: "Get in touch",
    view: "View project",
    toIndex: "To index",
    scroll: "Scroll down",
    next: "Next project",
    prevLabel: "Previous project",
    nextLabel: "Next project",
    startTitle: "Got something like this in mind?",
    start: "Let's talk",
    gate: "Entering the room",
    session: "Session",
    client: "Client:",
    role: "Role:",
    year: "Year:",
    copy: "Click to copy",
    copied: "Copied",
    profile: "View profile",
    skip: "Skip to content",
    language: "Language",
    projectsHeading: "Projects",
    mainNav: "Main",
    copyFailed: "Could not copy",
  },
} as const;

export type UiText = (typeof ui)["es"];

export const about = {
  status: { es: "Madrid · España", en: "Madrid · Spain" } satisfies L,
  headline: {
    es: "Construyo productos completos, de la base de datos a la interfaz.",
    en: "I build whole products, from the database to the interface.",
  } satisfies L,
  who: {
    es: [
      "Soy ingeniero de software full-stack. Me encargo de productos completos: diseño la arquitectura, escribo la API y la capa de datos, construyo la interfaz y lo mantengo en producción.",
      "Llevo desde 2019 haciendo software para empresas, sobre todo B2B y financiero. He sido el responsable técnico de una plataforma de llamadas con agentes de voz, he trabajado en el rendimiento y la seguridad de un SaaS multi-tenant y me dedico a la evolución y el mantenimiento de dos plataformas de riesgo comercial. También lidero equipos: mentorizo, documento las decisiones y monto el CI/CD que permite entregar rápido sin romper nada.",
      "Trabajo a diario con agentes de IA de forma estructurada: varios en paralelo, revisiones adversariales y reglas automáticas que limitan lo que puede hacer cada uno. Busco que la IA acelere sin bajar el listón: tests contra bases de datos reales, decisiones documentadas y nada en producción sin evidencia.",
    ],
    en: [
      "I'm a full-stack software engineer. I take care of whole products: I design the architecture, write the API and the data layer, build the interface and keep it running in production.",
      "I've been building software for companies since 2019, mostly B2B and finance. I've been the tech lead of a voice-agent calling platform, worked on the performance and security of a multi-tenant SaaS, and I work on the evolution and maintenance of two commercial credit-risk platforms. I also lead teams: I mentor, write decisions down and set up the CI/CD that lets us ship fast without breaking things.",
      "I work with AI agents every day, in a structured way: several in parallel, adversarial reviews and automatic rules that limit what each one can do. I want AI to speed things up without lowering the bar: tests against real databases, documented decisions and nothing in production without evidence.",
    ],
  },
  servicesTitle: { es: "Lo que hago:", en: "What I do:" } satisfies L,
  services: {
    es: ["Arquitectura de producto", "APIs y datos", "Interfaces web", "IA aplicada y agentes", "Plataforma y CI/CD", "Liderazgo técnico"],
    en: ["Product architecture", "APIs and data", "Web interfaces", "Applied AI and agents", "Platform and CI/CD", "Technical leadership"],
  },
  pathTitle: { es: "Trayectoria:", en: "Experience:" } satisfies L,
  path: [
    { years: "2024 —", role: { es: "Lead Frontend Developer", en: "Lead Frontend Developer" }, where: "Atlax 360" },
    { years: "2021 — 2024", role: { es: "Frontend Platform Developer", en: "Frontend Platform Developer" }, where: "Atlax 360" },
    { years: "2019 — 2021", role: { es: "Ingeniero de software freelance", en: "Freelance software engineer" }, where: "Madrid" },
  ],
  stackTitle: { es: "Stack:", en: "Stack:" } satisfies L,
  stack: [
    "TypeScript",
    "Bun / Node.js",
    "Hono",
    "PostgreSQL",
    "Supabase · Drizzle",
    "Cloudflare Workers",
    "Next.js",
    "React",
    "Docker",
    "Kubernetes",
    "Swift",
  ],
};
