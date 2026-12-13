import type { Locale } from "@/i18n/config";

const en = {
  name: "Diana Butron-Callisaya",
  headline: "Product Owner · Fintech & Payments",
  tagline:
    "I turn business problems into clear specs, prioritized backlogs and measurable outcomes, with a focus on payments and digital banking.",
  current: "Customer Experience Developer, acting as Product Owner for a mobile wallet, at Trilogy Software Bolivia",
  education: "Postgraduate diploma in Big Data & Advanced Analytics (Summa Cum Laude)",
  location: "Cochabamba, Bolivia",
  availability: "Available for remote work (GMT-4)",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dianabutronc" },
    { label: "GitHub", href: "https://github.com/Dianabutron" },
  ],
};

const es: typeof en = {
  ...en,
  headline: "Product Owner · Fintech y medios de pago",
  tagline:
    "Convierto problemas de negocio en especificaciones claras, backlogs priorizados y resultados medibles, con foco en medios de pago y banca digital.",
  current: "Desarrolladora de Experiencia del Cliente, con funciones de Product Owner de una billetera móvil, en Trilogy Software Bolivia",
  education: "Diplomado de posgrado en Big Data y Analítica Avanzada (Summa Cum Laude)",
  availability: "Disponible para trabajo remoto (GMT-4)",
};

export const getProfile = (locale: Locale) => (locale === "es" ? es : en);

/** Locale-independent fields. */
export const profile = en;
