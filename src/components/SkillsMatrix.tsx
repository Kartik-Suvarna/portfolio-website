import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsMatrix() {
  return (
    <section
      id="stack"
      className="border-t border-[var(--border)] mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
    >
      <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
        Technical stack
      </h2>

      <dl className="mt-10 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-8"
          >
            <dt className="text-sm font-medium text-[var(--ink)] sm:col-span-4">
              {group.category}
            </dt>
            <dd className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
              {group.items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
