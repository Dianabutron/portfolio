import Link from "next/link";
import type { Project } from "@/content/projects";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

type Props = { project: Project; locale: Locale; highlight?: boolean };

export function ProjectCard({ project, locale, highlight = false }: Props) {
  const t = getDictionary(locale).card;
  return (
    <Link
      href={localePath(locale, `/projects/${project.slug}`)}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:border-accent/60 dark:shadow-none ${
        highlight ? "sm:p-8" : ""
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition group-hover:bg-accent/25"
      />
      <div className="relative flex flex-wrap items-center gap-2">
        {highlight && (
          <span className="rounded-full bg-gradient-to-r from-accent-light via-accent to-accent-deep px-2.5 py-0.5 text-xs font-semibold text-on-accent">
            {t.featured}
          </span>
        )}
        <span className="font-mono text-xs text-accent-strong">{project.type}</span>
        {project.status === "draft" && (
          <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted">{t.inProgress}</span>
        )}
      </div>
      <h3 className={`relative mt-3 font-semibold tracking-tight ${highlight ? "text-2xl sm:text-3xl" : "text-lg"}`}>
        {project.title}
      </h3>
      <p className={`relative mt-2 flex-1 text-muted ${highlight ? "max-w-2xl" : "text-sm"}`}>{project.summary}</p>
      <div className="relative mt-5 flex items-end justify-between gap-4 border-t border-border pt-4">
        <div>
          <p className="text-[11px] tracking-wide text-muted uppercase">{t.outcome}</p>
          <p className="text-sm font-medium">{project.outcome}</p>
        </div>
        <span className="shrink-0 text-sm font-medium text-accent-strong transition group-hover:translate-x-0.5">
          {t.readCase}
        </span>
      </div>
    </Link>
  );
}
