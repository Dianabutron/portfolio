import type { Locale } from "./config";

/** Interface text. Content (profile, experience, projects) lives in src/content. */
const en = {
  nav: { projects: "Projects", experience: "Experience", contact: "Contact", language: "Language", theme: "Toggle theme" },
  meta: { projectsDescription: "Product case studies: independent exercises, real client work and product discovery." },
  home: {
    viewCases: "View case studies",
    contact: "Contact",
    caseStudies: "Case studies",
    allProjects: "All projects →",
    experience: "Experience",
    letsTalk: "Let’s talk",
    openTo: "Open to Product Owner roles in fintech and payments.",
  },
  projects: {
    title: "Projects",
    intro: (n: number) =>
      `${n} case studies, all my own work: real client projects, product discovery and independent product exercises built with public and synthetic data.`,
  },
  card: { featured: "Featured", inProgress: "In progress", outcome: "Outcome", readCase: "Read case →" },
  case: {
    back: "← All projects",
    facts: { role: "Role", type: "Type", duration: "Duration", outcome: "Outcome" },
    jumpToResults: "Jump to results ↓",
    draft: "Case study in progress.",
    draftNote: "Sections in dashed boxes are still an outline of what they will cover.",
    sections: {
      context: "Context",
      problem: "Problem",
      discovery: "Discovery",
      decisions: "Decisions & trade-offs",
      results: "Results",
      learnings: "Learnings & next steps",
    },
    tradeoff: "Trade-off: ",
    sources: "Sources",
    testimonialPending: "Client testimonial — pending.",
    pending: "Pending",
  },
  footer: {},
};

export type Dictionary = typeof en;

const es: Dictionary = {
  nav: { projects: "Proyectos", experience: "Experiencia", contact: "Contacto", language: "Idioma", theme: "Cambiar tema" },
  meta: { projectsDescription: "Casos de estudio de producto: ejercicios independientes, trabajo real con clientes y discovery de producto." },
  home: {
    viewCases: "Ver casos de estudio",
    contact: "Contacto",
    caseStudies: "Casos de estudio",
    allProjects: "Todos los proyectos →",
    experience: "Experiencia",
    letsTalk: "Hablemos",
    openTo: "Abierta a roles de Product Owner en fintech y medios de pago.",
  },
  projects: {
    title: "Proyectos",
    intro: (n: number) =>
      `${n} casos de estudio, todos de mi autoría: proyectos reales con clientes, discovery de producto y ejercicios de producto independientes construidos con datos públicos y sintéticos.`,
  },
  card: { featured: "Destacado", inProgress: "En progreso", outcome: "Resultado", readCase: "Leer caso →" },
  case: {
    back: "← Todos los proyectos",
    facts: { role: "Rol", type: "Tipo", duration: "Duración", outcome: "Resultado" },
    jumpToResults: "Ir a resultados ↓",
    draft: "Caso de estudio en progreso.",
    draftNote: "Las secciones en recuadros punteados todavía son un esquema de lo que van a cubrir.",
    sections: {
      context: "Contexto",
      problem: "Problema",
      discovery: "Descubrimiento",
      decisions: "Decisiones y trade-offs",
      results: "Resultados",
      learnings: "Aprendizajes y próximos pasos",
    },
    tradeoff: "Trade-off: ",
    sources: "Fuentes",
    testimonialPending: "Testimonio del cliente — pendiente.",
    pending: "Pendiente",
  },
  footer: {},
};

const dictionaries: Record<Locale, Dictionary> = { en, es };

export const getDictionary = (locale: Locale) => dictionaries[locale];
