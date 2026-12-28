import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AGENT_PROJECT } from '../data/portfolio';
import { EASE_UI, Reveal } from './MotionPrimitives';
import { ToolLogo } from './ToolLogo';

export function AgentWorkbench() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stages = AGENT_PROJECT.stages;
  const activeStage = stages[activeIndex];
  const progressPercent = ((activeIndex + 1) / stages.length) * 100;

  return (
    <section
      id="lab"
      className="border-t border-[var(--border)] bg-[var(--surface-subtle)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
                {AGENT_PROJECT.title}
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <span className="text-sm text-[var(--ink-muted)]">{AGENT_PROJECT.tag}</span>
            </div>
          </div>
          <p className="mt-4 max-w-[64ch] text-base leading-[1.65] text-[var(--ink-secondary)]">
            {AGENT_PROJECT.summary}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          {/* Progress track across all 5 stages with subtle live sweep */}
          <div className="agent-progress-sheen h-[2px] w-full bg-[var(--border)]" aria-hidden="true">
            <motion.div
              className="h-full bg-[var(--accent)]"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.35, ease: EASE_UI }}
            />
          </div>

          {/* Stage rail with sliding layoutId underline */}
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
                      : 'bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="agentStageUnderline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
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

          {/* Animated active stage specification */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              role="tabpanel"
              id={`stage-panel-${activeStage.id}`}
              aria-labelledby={`stage-tab-${activeStage.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_UI }}
              className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7">
                <h3 className="text-lg font-medium text-[var(--ink)]">
                  Stage {activeIndex + 1} of {stages.length} — {activeStage.title}
                </h3>
                <p className="mt-3 max-w-[58ch] text-sm leading-[1.7] text-[var(--ink-secondary)]">
                  {activeStage.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  {activeStage.tools.map((tool) => (
                    <span
                      key={tool.label}
                      className="group inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                    >
                      <ToolLogo logo={tool.logo} size={15} />
                      {tool.label}
                    </span>
                  ))}
                </div>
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
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
