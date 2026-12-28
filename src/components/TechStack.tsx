import { TESTING_PRACTICES, TOOLBOX_GROUPS } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';
import { ToolLogo } from './ToolLogo';

export function TechStack() {
  return (
    <section
      id="stack"
      className="border-t border-[var(--border)] bg-[var(--surface-subtle)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
            Tools and stack
          </h2>
          <p className="mt-3 max-w-[56ch] text-base leading-[1.6] text-[var(--ink-secondary)]">
            Grouped by where they fit in daily delivery. Hover any item to preview its brand mark.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {TOOLBOX_GROUPS.map((group, idx) => (
            <Reveal
              key={group.category}
              delay={idx * 0.04}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <h3 className="text-sm font-medium text-[var(--ink)]">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {group.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-8">
                {group.items.map((tool) => (
                  <div
                    key={tool.label}
                    className="group flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 transition-colors duration-150 ease-ui hover:border-[var(--border-strong)]"
                  >
                    <ToolLogo logo={tool.logo} size={18} />
                    <span className="text-xs font-medium text-[var(--ink-secondary)] transition-colors duration-150 ease-ui group-hover:text-[var(--ink)]">
                      {tool.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Testing practices inline summary */}
        <Reveal className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-baseline lg:gap-10">
          <h3 className="text-sm font-medium text-[var(--ink)] lg:col-span-4">
            Testing practices
          </h3>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-8">
            {TESTING_PRACTICES.join(' · ')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
