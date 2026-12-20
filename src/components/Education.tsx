import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section
      aria-label="Education and recognition"
      className="section-rule mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mb-8">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
          05 · Credentials
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
          Education &amp; Recognition
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="surface-card rounded-xl p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Award className="h-4 w-4" aria-hidden="true" />
            Recognition
          </div>
          <h3 className="mt-3 text-base font-bold text-[var(--ink)]">
            Playwright &amp; AI Automation SME
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Recognized Subject Matter Expert contributing to technical interviewing, automation reviews, and engineer upskilling.
          </p>
        </div>

        {EDUCATION.map((item) => (
          <div key={item.degree} className="surface-card rounded-xl p-6">
            <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {item.period}
              </span>
              <span className="rounded border border-[var(--border)] bg-[var(--accent-soft)] px-2 py-0.5 font-semibold text-[var(--accent)] tabular-nums">
                {item.score}
              </span>
            </div>
            <h3 className="mt-3 text-base font-bold text-[var(--ink)]">
              {item.degree}
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {item.institution}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
