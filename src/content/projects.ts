/**
 * Case studies. Every project here is the author's own work.
 *
 * Global rules (keep them when filling in the drafts):
 * - Never name an employer or an employer's internal product on a case page.
 * - Simulator metrics use kind "simulated" and are never presented as business results.
 * - Only real-world outcomes (client or user data) use kind "business".
 */

import type { Locale } from "@/i18n/config";
import { projectsEs } from "./projects.es";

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
 * Each document is split by its "## " headings; `sections` says which parts go where,
 * by heading number ("## 3. …" → 3) or by exact heading text. The text before the
 * first heading goes to `introIn`. Headings listed in `appendix` (e.g. "Sources") are
 * shown at the end.
 */
export type CaseDocument = {
  file: string;
  introIn?: SectionKey;
  sections: Partial<Record<SectionKey, (number | string)[]>>;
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
  /** The case's own GitHub repository; relative links in its documents point there. */
  repo?: string;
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

export const INDEPENDENT_NOTE: Record<Locale, string> = {
  en: "Independent product exercise. Built with public and synthetic data; not affiliated with any employer.",
  es: "Ejercicio de producto independiente. Construido con datos públicos y sintéticos; sin relación con ningún empleador.",
};

export const METRIC_KIND_LABEL: Record<Locale, Record<MetricKind, string | null>> = {
  en: {
    business: null,
    simulated: "Simulated · not a business result",
    analysis: "Analysis metric",
    test: "Measured in test runs",
  },
  es: {
    business: null,
    simulated: "Simulado · no es un resultado de negocio",
    analysis: "Métrica de análisis",
    test: "Medido en pruebas",
  },
};

const PENDING = "To be defined";

const projects: Project[] = [
  {
    slug: "challenger-wallet",
    title: "A challenger mobile wallet for Bolivia",
    summary:
      "From central-bank data to a testable MVP: market sizing, two target segments, 34 operations ranked with RICE, a PRD and a backlog of 13 user stories.",
    role: "Product Owner (solo)",
    type: "Independent product exercise",
    duration: "5 days",
    outcome: "MVP of 19 operations, PRD and 13-story backlog",
    independent: true,
    status: "published",
    repo: "https://github.com/Dianabutron/challenger-wallet",
    artifacts: [
      "Market sizing (BCB data)",
      "User segments",
      "RICE scoring · 34 operations",
      "MVP scope",
      "PRD",
      "Gherkin acceptance criteria",
      "GitHub backlog",
    ],
    links: [
      { label: "Repository", href: "https://github.com/Dianabutron/challenger-wallet" },
      { label: "Backlog (Issues)", href: "https://github.com/Dianabutron/challenger-wallet/issues" },
    ],
    // Context, Problem, Discovery and Learnings come from the documents below.
    context: [],
    problem: [],
    discovery: [],
    decisions: [
      {
        decision: "Serve two segments: the everyday QR user and the household bill manager.",
        tradeoff: "More operations compete for the MVP; micro-merchants wait for a later release.",
      },
      {
        decision: "Rank all 34 operations with RICE, and treat regulatory must-haves as fixed scope.",
        tradeoff: "One shared scale anyone can challenge, at the cost of scores that rest on judgment.",
      },
      {
        decision: "The MVP is the top 19 operations: every trust feature in, salary deposit out.",
        tradeoff: "It tests whether trust moves money, not the core bets, which go to discovery first.",
      },
      {
        decision: "North Star: value moved per active user per month, not number of transfers.",
        tradeoff: "Rewards larger amounts, the thesis, but grows slower than a transaction count.",
      },
      {
        decision: "Meet the two-factor rule with a device-bound key unlocked by biometrics.",
        tradeoff: "Keeps paying fast, but depends on the regulator accepting it; the fallback is a typed code.",
      },
    ],
    results: [
      { label: "Operations scored with RICE", value: "34", kind: "analysis" },
      { label: "Operations in the MVP, 13 of them with effort 1–2 of 5", value: "19", kind: "analysis" },
      { label: "Functional and non-functional requirements in the PRD", value: "20 + 15", kind: "analysis" },
      {
        label: "User stories with acceptance criteria, as Gherkin scenarios",
        value: "13 · 16",
        kind: "analysis",
        note: "Each story is a GitHub Issue traced to its requirement and RICE rank.",
      },
      {
        label: "Average value per wallet transaction, the market baseline the MVP has to beat",
        value: "BOB 104",
        kind: "analysis",
        note: "Derived from BCB 2025 figures. Proposed MVP target: above BOB 150.",
      },
    ],
    learnings: [],
    documents: [
      // The PRD's problem statement opens the Problem section, before the market reading.
      { file: "docs/06-prd.md", sections: { problem: [1] } },
      {
        file: "docs/01-market.md",
        introIn: "context",
        sections: { context: [1, 2, 3], problem: [5] },
        appendix: ["Sources"],
      },
      { file: "docs/02-users.md", introIn: "discovery", sections: { discovery: ["Why A and B, and not C"] } },
      {
        file: "docs/04-prioritization.md",
        introIn: "discovery",
        sections: {
          discovery: ["Method", "Top 10", "What the ranking says"],
          learnings: ["What would change the ranking"],
        },
      },
      {
        file: "docs/03-vision.md",
        sections: { decisions: ["Vision", "North Star"], results: ["Objectives for the MVP"] },
      },
      {
        file: "docs/05-mvp-scope.md",
        sections: { decisions: ["How the cut was made"], results: ["What this MVP does and does not prove"], learnings: ["Later"] },
      },
      { file: "docs/06-prd.md", sections: { decisions: [7], learnings: [10] }, appendix: ["Sources"] },
    ],
  },
  {
    slug: "auction-ranking-lab",
    title: "Auction ranking lab: bid vs. relevance for sponsored placements",
    summary:
      "A simulator that runs a real second-price auction on synthetic traffic to answer a product question: what does ranking ads by relevance, not just by bid, cost and buy?",
    role: "Product Owner · simulation (solo)",
    type: "Independent build · simulator",
    duration: "1 week",
    outcome: "Open-source simulator + launch recommendation",
    independent: true,
    status: "published",
    repo: "https://github.com/Dianabutron/auction-ranking-lab",
    artifacts: ["Public repo", "Synthetic data generator", "GSP auction engine", "3 experiments", "Unit tests", "Recommendation"],
    links: [{ label: "Repository", href: "https://github.com/Dianabutron/auction-ranking-lab" }],
    // Context, Problem, Discovery, Results and Learnings come from the documents below.
    context: [],
    problem: [],
    discovery: [],
    decisions: [
      {
        decision: "Launch with a moderate relevance weight (alpha 0.5), not full Ad Rank.",
        tradeoff: "+22% clicks at −0.4% revenue, but less relevance than full Ad Rank (simulated).",
      },
      {
        decision: "Do not launch the relevance floor yet.",
        tradeoff: "It costs 19% of revenue for a benefit the simulation cannot value: users coming back.",
      },
      {
        decision: "Raise alpha only when relevance prediction measurably improves.",
        tradeoff: "A slower path to the most relevant screen, because revenue only holds with good prediction.",
      },
      {
        decision: "Use second-price (GSP) pricing in every experiment, so only the ranking changes.",
        tradeoff: "A cleaner comparison, but it leaves out first-price auctions.",
      },
    ],
    results: [
      {
        label: "Clicks vs. bid only at relevance weight 0.5, for −0.4% revenue",
        value: "+22%",
        kind: "simulated",
      },
      {
        label: "Full Ad Rank vs. bid only: clicks and revenue",
        value: "+24% / −11%",
        kind: "simulated",
      },
      {
        label: "Small advertisers' share of clicks, bid only → Ad Rank",
        before: "0%",
        after: "12%",
        kind: "simulated",
      },
      {
        label: "Ad Rank with perfect relevance prediction: clicks and revenue",
        value: "+39% / +5%",
        kind: "simulated",
        note: "With realistic prediction error, revenue is what falls first.",
      },
    ],
    learnings: [],
    documents: [
      { file: "docs/01-problem.md", introIn: "context", sections: { context: [1], problem: [2, 3] } },
      { file: "docs/02-model.md", introIn: "discovery", sections: { discovery: [1, 2, 3, 4] } },
      { file: "docs/03-results.md", introIn: "results", sections: { results: [1, 2, 3], learnings: [5] } },
    ],
  },
  {
    slug: "digital-banking-cx-diagnostic",
    title: "CX diagnostic of digital banking with LLM classification",
    summary:
      "2,193 public app-store reviews of five Bolivian banking apps, classified by topic, sentiment and severity with an LLM and no manual labeling, then turned into an impact-ranked backlog, five epics and a baseline.",
    role: "Product analyst (solo)",
    type: "Independent research & analytics",
    duration: "2 days",
    outcome: "Impact-ranked backlog, 5 epics + baseline",
    independent: true,
    status: "published",
    repo: "https://github.com/Dianabutron/banking-cx-diagnostic",
    artifacts: [
      "Anonymous review dataset (Play Store, App Store)",
      "13-topic taxonomy with severity",
      "LLM classification pipeline",
      "Cost estimate per model",
      "Impact-ranked backlog",
      "Baseline & measurement plan",
    ],
    links: [{ label: "Repository", href: "https://github.com/Dianabutron/banking-cx-diagnostic" }],
    // Context, Problem, Discovery, Results and Learnings come from the documents below.
    context: [],
    problem: [],
    discovery: [],
    decisions: [
      {
        decision: "Classify every review with an LLM, with no manual labeling.",
        tradeoff: "A process a team can rerun every month for under $1.50, but with no measured accuracy.",
      },
      {
        decision: "One topic per review: the problem that hurts the customer most.",
        tradeoff: "Clean counts and a clear ranking; secondary problems in the same review are not counted.",
      },
      {
        decision: "Rank problems by negative reviews × average severity.",
        tradeoff: "Puts common annoyances and rare disasters on one scale, but knows nothing about the effort to fix them.",
      },
      {
        decision: "Keep the five banks anonymous (A–E).",
        tradeoff: "The case shows a method a team can run on its own app, not a ranking of brands.",
      },
      {
        decision: "Use ten complete months and a three-month baseline.",
        tradeoff: "No half-month noise and a steadier baseline, at the cost of leaving out the latest weeks.",
      },
    ],
    results: [
      { label: "Reviews classified, five banks, Dec 2025 to Sep 2026", value: "2,193", kind: "analysis" },
      {
        label: "Problem reviews about stability & speed or updates & compatibility",
        value: "57.7%",
        kind: "analysis",
        note: "35.3% + 22.4%. Customers ask for the app to open and survive updates, rarely for new features (2.7%).",
      },
      { label: "Negative reviews that name a specific problem", value: "93%", kind: "analysis" },
      {
        label: "Estimated cost to reclassify every review with the Batches API, Haiku to Opus",
        value: "$0.04–$1.40",
        kind: "analysis",
        note: "An estimate from request sizes and list prices, not a measured bill.",
      },
    ],
    learnings: [],
    documents: [
      { file: "docs/01-problem.md", introIn: "context", sections: { context: [1], problem: [2, 3] } },
      { file: "docs/02-method.md", introIn: "discovery", sections: { discovery: [1, 2, 3, 4, 5], learnings: [6] } },
      { file: "docs/03-results.md", introIn: "results", sections: { results: [1, 2, 3, 4, 5] } },
      { file: "docs/04-backlog-and-measurement.md", sections: { results: [1, 2, 3], learnings: [4] } },
    ],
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
  "auction-ranking-lab",
  "ai-requirements-tool",
] as const;

/** Slugs of every project, for static generation. */
export const projectSlugs = () => projects.map((p) => p.slug);

function localize(project: Project, locale: Locale): Project {
  return locale === "es" ? { ...project, ...projectsEs[project.slug] } : project;
}

export const getProject = (slug: string, locale: Locale) => {
  const project = projects.find((p) => p.slug === slug);
  return project && localize(project, locale);
};

export const featuredProjects = (locale: Locale) =>
  FEATURED_SLUGS.map((slug) => getProject(slug, locale)!).filter(Boolean);

/** Featured first (in home order), then the rest in catalog order. */
export const allProjectsOrdered = (locale: Locale) => [
  ...featuredProjects(locale),
  ...projects.filter((p) => !(FEATURED_SLUGS as readonly string[]).includes(p.slug)).map((p) => localize(p, locale)),
];
