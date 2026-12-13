import type { Locale } from "@/i18n/config";

export type Experience = {
  /** Official job title. */
  role: string;
  /** What the job actually covers, when the title does not say it (e.g. "Acting Product Owner"). */
  scope?: string;
  company: string;
  period: string;
  /** Exactly two lines of impact, with relative metrics. */
  impact: [string, string];
};

const en: Experience[] = [
  {
    role: "Customer Experience Developer",
    scope: "Acting Product Owner · Mobile Wallet",
    company: "Trilogy Software Bolivia (Nuevatel · VIVA)",
    period: "Jun 2025 – Present",
    impact: [
      "Raised specification output by 300% with an AI-assisted documentation workflow while leading a team of 4 product analysts.",
      "Cut delivery time by 71% on a segmentation release and lifted marketplace user engagement by 20%.",
    ],
  },
  {
    role: "Business Specialist",
    company: "Banco de Crédito de Bolivia | Yape",
    period: "May 2024 – Nov 2024",
    impact: [
      "Raised NPS from 29 to 60 (+31 points) on an ATM failed-transaction pilot, with KPIs tracked in SQL and Power BI.",
      "Cut response times by 16% by finding friction points in transaction data.",
    ],
  },
  {
    role: "Transactions Analyst",
    company: "DATEC Ltda.",
    period: "Jun 2023 – Apr 2024",
    impact: [
      "Cut operating times by 10% on payment-gateway and e-invoicing rollouts for corporate clients.",
      "Cut implementation times by 5% through clearer software requirements.",
    ],
  },
  {
    role: "Small Business Analyst",
    company: "SOYMUNAY S.R.L. (Munay)",
    period: "Jun 2022 – Mar 2023",
    impact: [
      "Cut default risk by 15% with credit-scoring grids for nano-loans.",
      "Assessed 26+ small businesses against financial and impact indicators.",
    ],
  },
];

const es: Experience[] = [
  {
    role: "Desarrolladora de Experiencia del Cliente",
    scope: "Funciones de Product Owner · Billetera móvil",
    company: "Trilogy Software Bolivia (Nuevatel · VIVA)",
    period: "jun. 2025 – actualidad",
    impact: [
      "Aumenté 300% la producción de especificaciones con un flujo de documentación asistido por IA, liderando un equipo de 4 product analysts.",
      "Reduje 71% el tiempo de entrega en un release de segmentación y elevé 20% la interacción de usuarios del marketplace.",
    ],
  },
  {
    role: "Business Specialist",
    company: "Banco de Crédito de Bolivia | Yape",
    period: "may. 2024 – nov. 2024",
    impact: [
      "Elevé el NPS de 29 a 60 (+31 puntos) en un piloto de ATM para transacciones truncas, con KPIs seguidos en SQL y Power BI.",
      "Reduje 16% los tiempos de respuesta al identificar fricciones en los datos transaccionales.",
    ],
  },
  {
    role: "Analista de Transacciones",
    company: "DATEC Ltda.",
    period: "jun. 2023 – abr. 2024",
    impact: [
      "Reduje 10% los tiempos operativos en implementaciones de pasarelas de pago y facturación electrónica para clientes corporativos.",
      "Reduje 5% los tiempos de implementación con requerimientos de software más claros.",
    ],
  },
  {
    role: "Analista de Emprendimientos",
    company: "SOYMUNAY S.R.L. (Munay)",
    period: "jun. 2022 – mar. 2023",
    impact: [
      "Reduje 15% el riesgo de impago con grillas de scoring crediticio para nanocréditos.",
      "Evalué más de 26 negocios con indicadores financieros y de impacto.",
    ],
  },
];

export const getExperience = (locale: Locale) => (locale === "es" ? es : en);
