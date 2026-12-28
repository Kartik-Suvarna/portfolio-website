import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
          Experience
        </h2>
        <p className="max-w-sm text-sm text-[var(--ink-muted)] sm:text-right">
          Client names are kept confidential while preserving scope and measured outcomes
        </p>
      </div>

      <div className="mt-12 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {EXPERIENCE.map((exp) => (
          <article
            key={exp.id}
            className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left metadata column */}
            <div className="lg:col-span-4">
              <h3 className="text-xl font-medium tracking-[-0.01em] text-[var(--ink)]">
                {exp.company}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {exp.role}
                {exp.team ? ` — ${exp.team}` : ''}
              </p>
              <div className="mt-4 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                <div>{exp.period}</div>
                <div className="mt-1">{exp.location}</div>
              </div>
            </div>

            {/* Right editorial narrative column */}
            <div className="lg:col-span-8">
              <p className="max-w-[64ch] text-base leading-[1.65] text-[var(--ink)]">
                {exp.summary}
              </p>

              <ul className="mt-6 space-y-3.5 text-sm leading-[1.65] text-[var(--ink-secondary)]">
                {exp.highlights.map((item) => (
                  <li key={item.text} className="grid grid-cols-[12px_1fr] gap-2">
                    <span className="mt-[10px] h-px w-2 bg-[var(--ink-muted)]" aria-hidden="true" />
                    <span>
                      {item.text}
                      {item.metric && (
                        <span className="ml-2 font-mono text-xs font-medium text-[var(--accent)] whitespace-nowrap">
                          {item.metric}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 font-mono text-xs leading-relaxed text-[var(--ink-muted)]">
                {exp.stack.join(' · ')}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
