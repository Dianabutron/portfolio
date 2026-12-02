/**
 * Case studies. Every project here is the author's own work.
 *
 * Global rules (keep them when filling in the drafts):
 * - Never name an employer or an employer's internal product on a case page.
 * - Simulator metrics use kind "simulated" and are never presented as business results.
 * - Only real-world outcomes (client or user data) use kind "business".
 */

export type MetricKind = "business" | "simulated" | "analysis" | "test";

export type Metric = {
  label: string;
  /** Single value, e.g. "42%". Leave empty while the case is a draft. */
  value?: string;
  /** Before → after pair, for real-world comparisons. */
  before?: string;
  after?: string;
  kind: MetricKind;
  note?: string;
};

export type Decision = { decision: string; tradeoff: string };

export type SectionKey = "context" | "problem" | "discovery" | "decisions" | "results" | "learnings";

/**
 * Markdown documents in content/case-studies/<slug>/ that fill sections of the page.
 * Each document is split by its numbered "## " headings; `sections` says which
 * numbers go where. The text before the first heading goes to `introIn`.
 * Unnumbered headings listed in `appendix` (e.g. "Sources") are shown at the end.
 */
export type CaseDocument = {
  file: string;
  introIn?: SectionKey;
  sections: Partial<Record<SectionKey, number[]>>;
  appendix?: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  type: string;
  duration: string;
  outcome: string;
  /** Independent exercise built with public and synthetic data (shows the framing note). */
  independent: boolean;
  status: "draft" | "published";
  artifacts: string[];
  links: { label: string; href: string }[];
  context: string[];
  problem: string[];
  discovery: string[];
  decisions: Decision[];
  results: Metric[];
  /** "pending" shows an empty slot while the case is a draft. */
  testimonial?: { quote: string; author: string } | "pending";
  learnings: string[];
  documents?: CaseDocument[];
};

export const INDEPENDENT_NOTE =
  "Independent product exercise. Built with public and synthetic data; not affiliated with any employer.";

export const METRIC_KIND_LABEL: Record<MetricKind, string | null> = {
  business: null,
  simulated: "Simulated · not a business result",
  analysis: "Analysis metric",
  test: "Measured in test runs",
};

const PENDING = "To be defined";

export const projects: Project[] = [
  {
    slug: "wallet-module-concept",
    title: "Wallet module for a convergent super app",
    summary:
      "A product exercise that sizes the digital-payments market with public data and turns it into an MVP, a prioritized catalog of 30+ operations and a clickable prototype.",
    role: "Product Owner (solo)",
    type: "Independent product exercise",
    duration: PENDING,
    outcome: "MVP scope + 30+ prioritized operations",
    independent: true,
    status: "draft",
    artifacts: ["Market sizing (ASFI, INE)", "MVP definition", "Operation catalog", "User flows", "PRD", "Acceptance criteria", "Backlog", "Figma prototype"],
    links: [],
    context: [
      "Summarize the digital-payments landscape using public data only (ASFI, INE): adoption of QR payments, wallets and bank-account penetration.",
    ],
    problem: [
      "State the user and business problem the wallet module solves, and for whom.",
    ],
    discovery: [
      "Explain how the market data shaped the MVP, and how the 30+ operations were scored and prioritized (criteria and weights).",
    ],
    decisions: [
      { decision: "What made it into the MVP.", tradeoff: "What was left out and why." },
      { decision: "How payment methods are modeled across operations.", tradeoff: "Simplicity now vs. flexibility later." },
    ],
    results: [
      { label: "Operations prioritized with written rationale", kind: "analysis" },
      { label: "User stories with acceptance criteria", kind: "analysis" },
      { label: "Prototype usability check", kind: "test", note: "Only if tested with real people." },
    ],
    learnings: ["What you would validate first with real users, and what comes after the MVP."],
    documents: [
      {
        file: "01-market.md",
        introIn: "context",
        sections: { context: [1, 2, 3, 4], problem: [5], learnings: [6] },
        appendix: ["Sources"],
      },
    ],
  },
  {
    slug: "ad-exchange-simulator",
    title: "Ad exchange: audience segmentation and auction-based ranking",
    summary:
      "A working Ad Rank engine with synthetic inventory and audiences, a real auction implementation and a dashboard to tune its parameters.",
    role: "Product & data (solo build)",
    type: "Independent build · simulator",
    duration: PENDING,
    outcome: "Open-source simulator + live demo",
    independent: true,
    status: "draft",
    artifacts: ["Public repo", "Live demo", "Synthetic data generator", "Auction engine", "Parameter dashboard"],
    links: [],
    context: [
      "Explain how ad exchanges match advertisers and audiences, and why ranking only by bid is not enough.",
    ],
    problem: [
      "Define what the ranking must balance (bid, relevance, quality) and what the simulator should let you test.",
    ],
    discovery: [
      "Describe the synthetic inventory and audiences: how they are generated and which assumptions they encode.",
    ],
    decisions: [
      { decision: "Auction type and Ad Rank formula.", tradeoff: "Advertiser revenue vs. relevance for users." },
      { decision: "Segmentation approach.", tradeoff: "Precision vs. reach of each segment." },
    ],
    results: [
      { label: "Segment match rate on synthetic audiences", kind: "simulated" },
      { label: "Revenue vs. relevance trade-off across parameter sets", kind: "simulated" },
      { label: "Auction runtime per 10k impressions", kind: "simulated" },
    ],
    learnings: ["What the simulator cannot tell you, and what real data would be needed next."],
  },
  {
    slug: "digital-banking-cx-diagnostic",
    title: "CX diagnostic of digital banking with LLM classification",
    summary:
      "Public app-store reviews of banking apps, classified by topic, sentiment and severity, turned into a metrics dashboard, a prioritized backlog and a measurement plan with a baseline.",
    role: "Product analyst (solo)",
    type: "Independent research & analytics",
    duration: PENDING,
    outcome: "Prioritized backlog + measurement baseline",
    independent: true,
    status: "draft",
    artifacts: ["Review dataset (Play Store, App Store)", "LLM classification pipeline", "Metrics dashboard", "Prioritized backlog", "Measurement plan"],
    links: [],
    context: [
      "Which apps and which time window were analyzed, and why app reviews are a useful CX signal.",
    ],
    problem: [
      "What CX question the diagnostic answers, and who would act on it.",
    ],
    discovery: [
      "How reviews were collected and cleaned; the topic, sentiment and severity taxonomy; how LLM labels were checked against a manually labeled sample.",
    ],
    decisions: [
      { decision: "Classification taxonomy.", tradeoff: "Granularity vs. labeling consistency." },
      { decision: "Prioritization method for the backlog.", tradeoff: "Frequency vs. severity of each issue." },
    ],
    results: [
      { label: "Reviews classified", kind: "analysis" },
      { label: "Agreement with manual labels", kind: "analysis" },
      { label: "Share of reviews in the top 3 issues", kind: "analysis" },
    ],
    learnings: ["Limits of public reviews as a sample, and how the baseline would be tracked over time."],
  },
  {
    slug: "ai-requirements-tool",
    title: "AI-assisted requirements documentation",
    summary:
      "A public tool that takes a business problem and returns a specification with user stories and acceptance criteria.",
    role: "Product & build (solo)",
    type: "Independent build · AI tool",
    duration: PENDING,
    outcome: "Public tool + repo",
    independent: true,
    status: "draft",
    artifacts: ["Public repo", "Live demo", "Prompt design", "Output template", "Evaluation set"],
    links: [],
    context: [
      "Why writing specs is slow and inconsistent, and who the tool is for.",
    ],
    problem: [
      "What a good specification must contain, and how you judge whether the tool's output is good enough.",
    ],
    discovery: [
      "How the output template and prompts were designed, and the test problems used to evaluate them.",
    ],
    decisions: [
      { decision: "Structure of the generated spec.", tradeoff: "Completeness vs. readability." },
      { decision: "Where a human reviews the output.", tradeoff: "Speed vs. accuracy." },
    ],
    results: [
      { label: "Time to first draft spec", kind: "test" },
      { label: "Stories accepted without major edits", kind: "test" },
    ],
    learnings: ["Failure modes found in testing and what you would improve next."],
  },
  {
    slug: "whatsapp-booking-assistant",
    title: "WhatsApp booking assistant for a local business",
    summary:
      "A WhatsApp assistant that answers customers and books appointments for a real local business, measured before and after launch.",
    role: "Product Owner & builder",
    type: "Client project · real business",
    duration: PENDING,
    outcome: "Before/after results with a real client",
    independent: false,
    status: "draft",
    artifacts: ["Conversation flows", "Scope decisions", "Before/after metrics", "Client testimonial"],
    links: [],
    context: [
      "The business (type and size, without private details), how customers contacted it before, and why it mattered.",
    ],
    problem: [
      "What was failing: unanswered messages, slow replies, lost bookings. Use the baseline numbers here.",
    ],
    discovery: [
      "How you learned the current process: conversations with the owner, message history, the most frequent questions.",
    ],
    decisions: [
      { decision: "What the assistant handles automatically.", tradeoff: "What stays with a human, and why." },
      { decision: "Conversation flow design.", tradeoff: "Fewer steps vs. capturing the data needed to book." },
    ],
    results: [
      { label: "Messages received", kind: "business" },
      { label: "Median response time", kind: "business" },
      { label: "Messages left unanswered", kind: "business" },
      { label: "Messages converted into bookings", kind: "business" },
    ],
    testimonial: "pending",
    learnings: ["What surprised you after launch, and what you would change next."],
  },
  {
    slug: "product-teardown",
    title: "Product teardown: [public app]",
    summary:
      "A teardown of a public app: journey map, friction points from app-store reviews with versions and dates, hypotheses and a prioritized proposal with success metrics.",
    role: "Product analyst (solo)",
    type: "Product teardown",
    duration: PENDING,
    outcome: "Prioritized proposal with success metrics",
    independent: false,
    status: "draft",
    artifacts: ["Journey map", "Review analysis (versions & dates)", "Hypotheses", "Prioritized proposal", "Success metrics"],
    links: [],
    context: ["Which app, who uses it, and why it is worth a teardown."],
    problem: ["The main friction points, backed by reviews with app version and date."],
    discovery: ["Journey map and how each friction point maps to a step of the journey."],
    decisions: [
      { decision: "Which friction to tackle first.", tradeoff: "Impact vs. effort for the team." },
    ],
    results: [
      { label: "Reviews analyzed", kind: "analysis" },
      { label: "Friction points mapped to the journey", kind: "analysis" },
      { label: "Success metric for the top proposal", kind: "analysis" },
    ],
    learnings: ["What you would test first if you were on the team."],
  },
  {
    slug: "discovery-end-to-end",
    title: "End-to-end product discovery",
    summary:
      "Discovery from five real interviews to findings, personas, opportunities, a PRD with acceptance criteria and a board of user stories.",
    role: "Product Owner (solo)",
    type: "Product discovery · real interviews",
    duration: PENDING,
    outcome: "PRD + prioritized story board",
    independent: false,
    status: "draft",
    artifacts: ["Interview guide", "5 interviews", "Findings", "Personas", "Opportunity map", "PRD", "Acceptance criteria", "Story board"],
    links: [],
    context: ["The problem space and why you chose it."],
    problem: ["The question the discovery set out to answer."],
    discovery: ["Who you interviewed (no personal data), the interview guide, and the main findings."],
    decisions: [
      { decision: "Which opportunity to pursue.", tradeoff: "Opportunities discarded and why." },
    ],
    results: [
      { label: "Interviews", kind: "analysis" },
      { label: "Opportunities identified", kind: "analysis" },
      { label: "Stories with acceptance criteria", kind: "analysis" },
    ],
    learnings: ["What you would validate next, and how."],
  },
];

/** Home page order: 5, 3, 2, 4. */
export const FEATURED_SLUGS = [
  "whatsapp-booking-assistant",
  "digital-banking-cx-diagnostic",
  "ad-exchange-simulator",
  "ai-requirements-tool",
] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const featuredProjects = () =>
  FEATURED_SLUGS.map((slug) => getProject(slug)!).filter(Boolean);

/** Featured first (in home order), then the rest in catalog order. */
export const allProjectsOrdered = () => [
  ...featuredProjects(),
  ...projects.filter((p) => !(FEATURED_SLUGS as readonly string[]).includes(p.slug)),
];
