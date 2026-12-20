import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { AGENT_PROJECT } from '../data/portfolio';

export function FeaturedProject() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stages = AGENT_PROJECT.stages;
  const activeStage = stages[activeIndex];

  return (
    <section
      id="projects"
      className="section-rule mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            02 · Featured Project
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            {AGENT_PROJECT.title}
          </h2>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)]">
          <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          {AGENT_PROJECT.tag}
        </span>
      </div>

      <div className="surface-card rounded-xl p-6 sm:p-8">
        <p className="max-w-[70ch] text-base leading-relaxed text-[var(--ink-secondary)]">
          {AGENT_PROJECT.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {AGENT_PROJECT.metrics.map((metric) => (
            <span
              key={metric}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)]"
            >
              <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {metric}
            </span>
          ))}
        </div>

        {/* Interactive phased workflow stepper */}
        <div className="mt-8">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Interactive Agent Workflow — click a stage to inspect
          </div>

          <div
            role="tablist"
            aria-label="Agent workflow stages"
            className="grid grid-cols-1 gap-2 sm:grid-cols-5"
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
                  className={`flex flex-col items-start rounded-lg border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    {idx < stages.length - 1 && (
                      <ArrowRight
                        className="hidden h-3 w-3 text-[var(--ink-muted)] sm:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {stage.title}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                    {stage.short}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active stage detail panel */}
          <div
            role="tabpanel"
            id={`stage-panel-${activeStage.id}`}
            aria-labelledby={`stage-tab-${activeStage.id}`}
            className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6"
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="max-w-[56ch]">
                <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                  PHASE {activeStage.step} · {activeStage.title.toUpperCase()}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                  {activeStage.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeStage.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2 md:w-[310px] md:grid-cols-1">
                <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Input
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--ink)]">
                    {activeStage.input}
                  </div>
                </div>
                <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Output
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--ink)]">
                    {activeStage.output}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
