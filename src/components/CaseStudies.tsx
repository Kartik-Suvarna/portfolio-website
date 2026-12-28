import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CAREER_TIMELINE, CASE_STUDIES, type CaseStudyTag } from '../data/portfolio';
import { EASE_UI, Reveal } from './MotionPrimitives';
import { ToolLogo } from './ToolLogo';

type FilterValue = 'All' | CaseStudyTag;

const FILTERS: FilterValue[] = ['All', 'Playwright', 'AI & Agents', 'Full-stack'];

export function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const visibleStudies =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.tags.includes(activeFilter));

  return (
    <section
      id="work"
      className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
    >
      <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
            Selected work
          </h2>
          <p className="mt-3 max-w-[56ch] text-base leading-[1.6] text-[var(--ink-secondary)]">
            Key engagements structured around the problem, what I built, and what changed. Client names remain confidential.
          </p>
        </div>

        {/* Animated filter tabs with shared layoutId indicator */}
        <div
          role="tablist"
          aria-label="Filter case studies"
          className="inline-flex w-fit flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-ui cursor-pointer ${
                  isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="caseStudyFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-md border border-[var(--border)] bg-[var(--surface)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Case studies grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {visibleStudies.map((study) => (
            <motion.article
              layout
              key={study.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_UI }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-150 ease-ui hover:border-[var(--border-strong)] sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs text-[var(--ink-muted)]">{study.org}</span>
                  <span className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
                    {study.headlineMetric}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-medium tracking-[-0.015em] text-[var(--ink)]">
                  {study.title}
                </h3>

                <dl className="mt-5 space-y-3.5 text-sm leading-[1.6]">
                  <div>
                    <dt className="text-xs font-medium text-[var(--ink-muted)]">Problem</dt>
                    <dd className="mt-0.5 text-[var(--ink-secondary)]">{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[var(--ink-muted)]">Built</dt>
                    <dd className="mt-0.5 text-[var(--ink-secondary)]">{study.approach}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[var(--ink-muted)]">Outcome</dt>
                    <dd className="mt-0.5 text-[var(--ink)]">{study.outcome}</dd>
                  </div>
                </dl>
              </div>

              {/* Tool logos strip */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border)] pt-4">
                {study.tools.map((tool) => (
                  <span
                    key={tool.label}
                    className="group inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] transition-colors duration-150 ease-ui hover:text-[var(--ink)]"
                  >
                    <ToolLogo logo={tool.logo} size={14} />
                    {tool.label}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Compact career timeline */}
      <Reveal className="mt-16 border-t border-[var(--border)] pt-12">
        <h3 className="text-lg font-medium text-[var(--ink)]">Career timeline</h3>
        <div className="mt-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {CAREER_TIMELINE.map((role) => (
            <div
              key={role.id}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums sm:col-span-3">
                {role.period}
              </div>
              <div className="sm:col-span-4">
                <div className="text-sm font-medium text-[var(--ink)]">{role.company}</div>
                <div className="text-xs text-[var(--ink-secondary)]">
                  {role.role}
                  {role.team ? ` · ${role.team}` : ''}
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:col-span-5">
                {role.summary}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
