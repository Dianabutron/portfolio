import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MetricCard } from "@/components/metric-card";
import { getProject, INDEPENDENT_NOTE, projects } from "@/content/projects";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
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

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const draft = project.status === "draft";

  const facts = [
    { label: "Role", value: project.role },
    { label: "Type", value: project.type },
    { label: "Duration", value: project.duration },
    { label: "Outcome", value: project.outcome },
  ];

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link href="/projects" className="text-sm text-muted hover:text-accent-strong">
        ← All projects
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
          {INDEPENDENT_NOTE}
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
          Jump to results ↓
        </a>
      </div>

      {draft && (
        <p className="mt-8 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted">
          <span className="font-semibold text-foreground">Case study in progress.</span> The outline below shows what
          each section will cover.
        </p>
      )}

      <Section id="context" title="Context">
        <Paragraphs items={project.context} draft={draft} />
      </Section>
      <Section id="problem" title="Problem">
        <Paragraphs items={project.problem} draft={draft} />
      </Section>
      <Section id="discovery" title="Discovery">
        <Paragraphs items={project.discovery} draft={draft} />
      </Section>
      <Section id="decisions" title="Decisions & trade-offs">
        <ul className="grid gap-4 sm:grid-cols-2">
          {project.decisions.map((d) => (
            <li
              key={d.decision}
              className={`rounded-2xl border p-5 ${draft ? "border-dashed border-border" : "border-border bg-surface"}`}
            >
              <p className={`font-medium ${draft ? "text-muted italic" : ""}`}>{d.decision}</p>
              <p className="mt-2 text-sm text-muted">
                <span className="font-medium text-accent-strong">Trade-off: </span>
                {d.tradeoff}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="results" title="Results">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.results.map((m) => (
            <MetricCard key={m.label} metric={m} />
          ))}
        </div>
        {project.testimonial &&
          (project.testimonial === "pending" ? (
            <p className="mt-6 rounded-2xl border border-dashed border-border p-5 text-sm text-muted italic">
              Client testimonial — pending.
            </p>
          ) : (
            <figure className="mt-6 rounded-2xl border border-border bg-surface p-6">
              <blockquote className="text-lg">“{project.testimonial.quote}”</blockquote>
              <figcaption className="mt-3 text-sm text-muted">— {project.testimonial.author}</figcaption>
            </figure>
          ))}
      </Section>
      <Section id="learnings" title="Learnings & next steps">
        <Paragraphs items={project.learnings} draft={draft} />
      </Section>
    </article>
  );
}
