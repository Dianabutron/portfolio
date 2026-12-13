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

export const experience: Experience[] = [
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
