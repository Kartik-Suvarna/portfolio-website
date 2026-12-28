import { EDUCATION } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

export function Education() {
  return (
    <section
      aria-label="Education"
      className="border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
            Education
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-10 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {EDUCATION.map((item) => (
            <div
              key={item.degree}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums sm:col-span-2">
                {item.period}
              </div>
              <div className="sm:col-span-7">
                <div className="text-base font-medium text-[var(--ink)]">
                  {item.degree}
                </div>
                <div className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {item.institution}
                </div>
              </div>
              <div className="font-mono text-sm font-medium text-[var(--ink)] tabular-nums sm:col-span-3 sm:text-right">
                {item.score}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
