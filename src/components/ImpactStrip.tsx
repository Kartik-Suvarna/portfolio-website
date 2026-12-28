import { METRICS } from '../data/portfolio';

export function ImpactStrip() {
  return (
    <section
      aria-label="Key automation outcomes"
      className="border-t border-b border-[var(--border)]"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-2 gap-x-8 gap-y-8 px-6 py-10 sm:px-8 lg:grid-cols-4 lg:gap-x-10 lg:py-12">
        {METRICS.map((metric) => (
          <div key={metric.label}>
            <div className="font-mono text-2xl font-medium tracking-[-0.02em] text-[var(--ink)] tabular-nums sm:text-[32px] sm:leading-none">
              {metric.value}
            </div>
            <div className="mt-2.5 text-sm font-medium text-[var(--ink)]">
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
