import { METRICS } from '../data/portfolio';

export function ImpactStrip() {
  return (
    <section
      aria-label="Key automation impact metrics"
      className="mx-auto max-w-[1120px] px-5 pb-14 sm:px-8"
    >
      <div className="surface-card grid grid-cols-2 divide-x divide-y divide-[var(--border)] overflow-hidden rounded-xl lg:grid-cols-4 lg:divide-y-0">
        {METRICS.map((metric) => (
          <div key={metric.label} className="p-5 sm:p-6">
            <div className="font-mono text-2xl font-semibold tracking-tight text-[var(--ink)] tabular-nums sm:text-3xl">
              {metric.value}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-[var(--ink)]">
              {metric.label}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
              {metric.context}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
