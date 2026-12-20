import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsMatrix() {
  return (
    <section
      id="stack"
      className="section-rule mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            03 · Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Technical Stack
          </h2>
        </div>
        <p className="text-sm text-[var(--ink-secondary)]">
          Grouped by domain — no arbitrary percentage bars.
        </p>
      </div>

      <div className="surface-card grid grid-cols-1 divide-y divide-[var(--border)] overflow-hidden rounded-xl md:grid-cols-2 md:divide-x">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {group.category}
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
