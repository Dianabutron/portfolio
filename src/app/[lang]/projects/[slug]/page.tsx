import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CaseMarkdown, SubHeading } from "@/components/case-markdown";
import { MetricCard } from "@/components/metric-card";
import { getProject, INDEPENDENT_NOTE, projectSlugs, type Project, type SectionKey } from "@/content/projects";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { loadCaseStudyDocument, type MarkdownPart } from "@/lib/case-study-markdown";

export async function generateStaticParams() {
  return projectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = getProject(slug, lang);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-10">
      <h2 className="titulo-brillo text-2xl font-semibold">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Paragraphs({ items, draft }: { items: string[]; draft: boolean }) {
  return (
    <div className="max-w-3xl space-y-4">
      {items.map((text) => (
        <p
          key={text}
          className={draft ? "rounded-xl border border-dashed border-border p-4 text-sm text-muted italic" : "text-muted"}
        >
          {text}
        </p>
      ))}
    </div>
  );
}

/** Spanish documents sit in an "es" folder next to the English ones: docs/01-x.md → docs/es/01-x.md. */
const localizedFile = (file: string, locale: Locale) =>
  locale === "en" ? file : file.replace(/([^/]+)$/, `${locale}/$1`);

/**
 * Renders the Markdown documents of a case into the template sections they are mapped to.
 * Parts are found by heading number, or by English heading text; a translated document
 * keeps the same headings in the same order, so its part is the one at the same position.
 */
async function renderDocuments(project: Project, locale: Locale, sectionTitles: Record<SectionKey, string>) {
  const bySection: Partial<Record<SectionKey, ReactNode[]>> = {};
  const appendix: ReactNode[] = [];
  const push = (key: SectionKey, node: ReactNode) => (bySection[key] ??= []).push(node);

  for (const doc of project.documents ?? []) {
    const english = await loadCaseStudyDocument(project.slug, doc.file, project.repo);
    const { intro, parts, svgs } =
      locale === "en" ? english : await loadCaseStudyDocument(project.slug, localizedFile(doc.file, locale), project.repo);
    const byHeading = (heading: string): MarkdownPart | undefined => parts[english.parts.findIndex((p) => p.heading === heading)];
    if (doc.introIn && intro) {
      push(
        doc.introIn,
        <div key={`${doc.file}-intro`} className="mt-12 first:mt-0">
          <CaseMarkdown svgs={svgs}>{intro}</CaseMarkdown>
        </div>,
      );
    }
    for (const [key, refs] of Object.entries(doc.sections) as [SectionKey, (number | string)[]][]) {
      for (const n of refs) {
        const part = typeof n === "number" ? parts.find((p) => p.number === n) : byHeading(n);
        if (!part) continue;
        push(
          key,
          <div key={`${doc.file}-${n}`} className="mt-12 first:mt-0">
            {part.heading !== sectionTitles[key] && <SubHeading>{part.heading}</SubHeading>}
            <CaseMarkdown svgs={svgs}>{part.body}</CaseMarkdown>
          </div>,
        );
      }
    }
    for (const heading of doc.appendix ?? []) {
      const part = byHeading(heading);
      if (part) {
        appendix.push(
          <div key={`${doc.file}-${heading}`} className="text-sm">
            <CaseMarkdown svgs={svgs}>{part.body}</CaseMarkdown>
          </div>,
        );
      }
    }
  }
  return { bySection, appendix };
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const project = getProject(slug, lang);
  if (!project) notFound();
  const t = getDictionary(lang).case;
  const SECTION_TITLES = t.sections;
  const draft = project.status === "draft";
  const { bySection, appendix } = await renderDocuments(project, lang, SECTION_TITLES);
  const body = (key: SectionKey, fallback: ReactNode) =>
    bySection[key] ? <div className="max-w-3xl">{bySection[key]}</div> : fallback;

  const facts = [
    { label: t.facts.role, value: project.role },
    { label: t.facts.type, value: project.type },
    { label: t.facts.duration, value: project.duration },
    { label: t.facts.outcome, value: project.outcome },
  ];

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link href={localePath(lang, "/projects")} className="text-sm text-muted hover:text-accent-strong">
        {t.back}
      </Link>

      {/* Name + one sentence */}
      <header className="mt-6">
        <h1 className="titulo-brillo text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">{project.summary}</p>
      </header>

      {/* Fact sheet */}
      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="bg-surface p-4">
            <dt className="text-[11px] tracking-wide text-muted uppercase">{f.label}</dt>
            <dd className="mt-1 text-sm font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>

      {/* Framing note (independent exercises only) */}
      {project.independent && (
        <p className="mt-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent-strong">
          {INDEPENDENT_NOTE[lang]}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full bg-gradient-to-r from-accent-light via-accent to-accent-deep px-4 py-2 text-sm font-semibold text-on-accent"
          >
            {link.label}
          </a>
        ))}
        {project.artifacts.map((a) => (
          <span key={a} className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent-strong">
            {a}
          </span>
        ))}
        <a href="#results" className="ml-auto text-sm font-medium text-accent-strong hover:text-accent">
          {t.jumpToResults}
        </a>
      </div>

      {draft && (
        <p className="mt-8 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted">
          <span className="font-semibold text-foreground">{t.draft}</span> {t.draftNote}
        </p>
      )}

      <Section id="context" title={SECTION_TITLES.context}>
        {body("context", <Paragraphs items={project.context} draft={draft} />)}
      </Section>
      <Section id="problem" title={SECTION_TITLES.problem}>
        {body("problem", <Paragraphs items={project.problem} draft={draft} />)}
      </Section>
      <Section id="discovery" title={SECTION_TITLES.discovery}>
        {body("discovery", <Paragraphs items={project.discovery} draft={draft} />)}
      </Section>
      <Section id="decisions" title={SECTION_TITLES.decisions}>
        {bySection.decisions && <div className="mb-6 max-w-3xl">{bySection.decisions}</div>}
        <ul className="grid gap-4 sm:grid-cols-2">
          {project.decisions.map((d) => (
            <li
              key={d.decision}
              className={`rounded-2xl border p-5 ${draft ? "border-dashed border-border" : "border-border bg-surface"}`}
            >
              <p className={`font-medium ${draft ? "text-muted italic" : ""}`}>{d.decision}</p>
              <p className="mt-2 text-sm text-muted">
                <span className="font-medium text-accent-strong">{t.tradeoff}</span>
                {d.tradeoff}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="results" title={SECTION_TITLES.results}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.results.map((m) => (
            <MetricCard key={m.label} metric={m} locale={lang} />
          ))}
        </div>
        {bySection.results && <div className="mt-12 max-w-3xl">{bySection.results}</div>}
        {project.testimonial &&
          (project.testimonial === "pending" ? (
            <p className="mt-6 rounded-2xl border border-dashed border-border p-5 text-sm text-muted italic">
              {t.testimonialPending}
            </p>
          ) : (
            <figure className="mt-6 rounded-2xl border border-border bg-surface p-6">
              <blockquote className="text-lg">“{project.testimonial.quote}”</blockquote>
              <figcaption className="mt-3 text-sm text-muted">— {project.testimonial.author}</figcaption>
            </figure>
          ))}
      </Section>
      <Section id="learnings" title={SECTION_TITLES.learnings}>
        {body("learnings", <Paragraphs items={project.learnings} draft={draft} />)}
      </Section>
      {appendix.length > 0 && (
        <section id="sources" className="scroll-mt-20 border-t border-border py-10">
          <h2 className="text-lg font-semibold">{t.sources}</h2>
          <div className="mt-4 max-w-3xl">{appendix}</div>
        </section>
      )}
    </article>
  );
}
