import { readFile } from "node:fs/promises";
import { dirname, join, normalize, relative, sep } from "node:path";

/**
 * Case-study source files live in content/case-studies/<slug>/.
 * Markdown is split by its "## " headings so each part can be placed in a section
 * of the case-study template (Context, Problem, …). Images pointing to local SVGs
 * are read here and inlined in the page.
 */

const ROOT = join(process.cwd(), "content", "case-studies");

export type MarkdownPart = {
  /** Heading without its leading number, e.g. "The market is growing at triple-digit rates". */
  heading: string;
  /** Number from the heading ("1. …" → 1), if any. */
  number?: number;
  body: string;
};

export type CaseStudyDocument = {
  intro: string;
  parts: MarkdownPart[];
  /** Inlined SVG markup, keyed by the image path used in the Markdown. */
  svgs: Record<string, string>;
};

const FRAMING_NOTE = /^>\s*Independent product exercise\..*$/m;

function resolveInside(dir: string, path: string) {
  const full = normalize(join(dir, path));
  if (!full.startsWith(dir + sep)) throw new Error(`Path escapes case-study folder: ${path}`);
  return full;
}

/**
 * @param repoUrl GitHub URL of the case's own repository. Relative links in the Markdown
 * (e.g. "../data/scores.csv") point to files there, so they are rewritten to that repo.
 */
export async function loadCaseStudyDocument(slug: string, file: string, repoUrl?: string): Promise<CaseStudyDocument> {
  "use cache";

  const dir = resolveInside(ROOT, slug);
  const filePath = resolveInside(dir, file);
  const fileDir = dirname(filePath);
  let source = await readFile(filePath, "utf8");

  // The page already shows the title and the framing note.
  source = source
    .replace(/^# .*\n/, "")
    .replace(FRAMING_NOTE, "")
    .replace(/^\*(Case|Caso): .*\*$/m, "")
    .trim();

  // Relative links (not images) → the file in the case repository, or plain text without one.
  source = source.replace(/(?<!!)\[([^\]]+)\]\((?!https?:|#|mailto:)([^)\s]+)\)/g, (_, text: string, href: string) => {
    if (!repoUrl) return text;
    const target = relative(dir, resolveInside(dir, relative(dir, join(fileDir, href)))).split(sep).join("/");
    return `[${text}](${repoUrl}/blob/main/${target})`;
  });

  const [intro, ...chunks] = source.split(/^## /m);
  const parts = chunks.map((chunk) => {
    const newline = chunk.indexOf("\n");
    const rawHeading = (newline === -1 ? chunk : chunk.slice(0, newline)).trim();
    const body = (newline === -1 ? "" : chunk.slice(newline + 1)).replace(/^\s*---\s*$/gm, "").trim();
    const match = rawHeading.match(/^(\d+)\.\s*(.*)$/);
    return match
      ? { heading: match[2], number: Number(match[1]), body }
      : { heading: rawHeading, body };
  });

  const svgs: Record<string, string> = {};
  for (const [, src] of source.matchAll(/!\[[^\]]*\]\(([^)\s]+\.svg)\)/g)) {
    if (src.includes("://")) continue;
    svgs[src] = await readFile(resolveInside(dir, relative(dir, join(fileDir, src))), "utf8");
  }

  return { intro: intro.replace(/^\s*---\s*$/gm, "").trim(), parts, svgs };
}
