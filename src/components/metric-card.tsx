import { METRIC_KIND_LABEL, type Metric } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export function MetricCard({ metric, locale }: { metric: Metric; locale: Locale }) {
  const kindLabel = METRIC_KIND_LABEL[locale][metric.kind];
  const hasValue = metric.value || (metric.before && metric.after);
  const simulated = metric.kind === "simulated";

  return (
    <div
      className={`tarjeta revelar relative flex flex-col rounded-2xl border p-5 ${
        simulated ? "border-dashed border-accent/50" : "border-border"
      }`}
    >
      {kindLabel && (
        <span
          className={`mb-3 self-start rounded-full px-2.5 py-0.5 font-mono text-[11px] tracking-wide uppercase ${
            simulated ? "bg-accent/15 text-accent-strong" : "bg-foreground/5 text-muted"
          }`}
        >
          {kindLabel}
        </span>
      )}
      {hasValue ? (
        metric.before && metric.after ? (
          <p className="flex items-baseline gap-2 text-3xl font-bold tracking-tight">
            <span className="text-muted line-through decoration-1">{metric.before}</span>
            <span aria-hidden className="text-muted">→</span>
            <span className="texto-degradado">{metric.after}</span>
          </p>
        ) : (
          <p className="texto-degradado text-4xl font-bold tracking-tight">{metric.value}</p>
        )
      ) : (
        <p className="text-2xl font-semibold text-muted/60">{getDictionary(locale).case.pending}</p>
      )}
      <p className="mt-2 text-sm text-muted">{metric.label}</p>
      {metric.note && <p className="mt-1 text-xs text-muted/80">{metric.note}</p>}
    </div>
  );
}
