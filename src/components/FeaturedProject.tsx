import { useState } from 'react';
import { AGENT_PROJECT } from '../data/portfolio';

export function FeaturedProject() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stages = AGENT_PROJECT.stages;
  const activeStage = stages[activeIndex];

  return (
    <section
      id="project"
      className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
            {AGENT_PROJECT.title}
          </h2>
        </div>
        <div className="lg:col-span-5 lg:text-right">
          <span className="text-sm text-[var(--ink-muted)]">{AGENT_PROJECT.tag}</span>
        </div>
      </div>

      <p className="mt-5 max-w-[66ch] text-base leading-[1.65] text-[var(--ink-secondary)]">
        {AGENT_PROJECT.summary}
      </p>

      {/* Interactive workflow workbench */}
      <div className="mt-12 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        {/* Stage rail */}
        <div
          role="tablist"
          aria-label="Agent workflow stages"
          className="grid grid-cols-2 divide-x divide-y divide-[var(--border)] border-b border-[var(--border)] sm:grid-cols-5 sm:divide-y-0"
        >
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`stage-panel-${stage.id}`}
                id={`stage-tab-${stage.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`relative px-5 py-4 text-left transition-colors duration-150 ease-ui cursor-pointer ${
                  isActive
                    ? 'bg-[var(--surface)] text-[var(--ink)]'
                    : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
                <div className="text-sm font-medium">{stage.title}</div>
                <div className="mt-0.5 text-xs text-[var(--ink-muted)]">{stage.short}</div>
              </button>
            );
          })}
        </div>

        {/* Active stage specification */}
        <div
          role="tabpanel"
          id={`stage-panel-${activeStage.id}`}
          aria-labelledby={`stage-tab-${activeStage.id}`}
          className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <h3 className="text-lg font-medium text-[var(--ink)]">
              Stage {activeIndex + 1} of {stages.length} — {activeStage.title}
            </h3>
            <p className="mt-3 max-w-[58ch] text-sm leading-[1.7] text-[var(--ink-secondary)]">
              {activeStage.description}
            </p>
            <p className="mt-5 font-mono text-xs text-[var(--ink-muted)]">
              {activeStage.tools.join(' · ')}
            </p>
          </div>

          <dl className="divide-y divide-[var(--border)] border-t border-[var(--border)] lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10">
            <div className="py-4 lg:pt-0">
              <dt className="text-xs font-medium text-[var(--ink-muted)]">Input</dt>
              <dd className="mt-1.5 text-sm text-[var(--ink)]">{activeStage.input}</dd>
            </div>
            <div className="py-4 lg:pb-0">
              <dt className="text-xs font-medium text-[var(--ink-muted)]">Output</dt>
              <dd className="mt-1.5 text-sm text-[var(--ink)]">{activeStage.output}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
