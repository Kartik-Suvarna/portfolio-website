import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

export function Experience() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="work" className="section-rule mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            01 · Experience
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Selected Work &amp; Impact
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--ink-secondary)]">
          Client engagements are intentionally anonymized to respect confidentiality while preserving verified scope and outcomes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Experience timeline */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          {EXPERIENCE.map((exp) => (
            <article key={exp.id} className="surface-card rounded-xl p-6 sm:p-7">
              <div className="flex flex-col gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[var(--ink)]">
                    {exp.company}
                  </h3>
                  <p className="text-sm font-medium text-[var(--ink-secondary)]">
                    {exp.role}
                    {exp.team ? ` — ${exp.team}` : ''}
                  </p>
                </div>
                <div className="font-mono text-xs text-[var(--ink-muted)] sm:text-right">
                  <div>{exp.period}</div>
                  <div className="mt-0.5">{exp.location}</div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink)]">
                {exp.highlights.map((item) => (
                  <li key={item.text} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>
                      {item.text}{' '}
                      {item.metric && (
                        <span className="inline-flex items-center rounded border border-[var(--border)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                          {item.metric}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Human touch: Inside the COE / Sogeti Yeti card */}
        <aside className="lg:col-span-4">
          <div className="surface-card sticky top-24 rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                Inside the COE
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                Sogeti · Capgemini
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Enlarge photo with the Sogeti Yeti mascot at Capgemini"
              className="group relative block w-full overflow-hidden rounded-lg border border-[var(--border)] cursor-pointer"
            >
              <picture>
                <source srcSet="/images/sogeti-yeti.webp" type="image/webp" />
                <img
                  src="/images/sogeti-yeti.jpg"
                  alt="Kartik Suvarna standing beside the Sogeti Yeti mascot inside Capgemini's office with TMap testing books on the shelf"
                  width={1100}
                  height={1460}
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </picture>
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-black/65 px-2 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                View
              </span>
            </button>

            <h3 className="mt-4 text-sm font-semibold text-[var(--ink)]">
              Quality Engineering, Interviews &amp; Training
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.aboutNote}
            </p>
            <p className="mt-2 font-mono text-[11px] text-[var(--ink-muted)]">
              Pictured with the Sogeti BU mascot — and a shelf of TMap books.
            </p>
          </div>
        </aside>
      </div>

      {/* Lightbox modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo with Sogeti Yeti mascot"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-xl border border-white/15 bg-[var(--surface)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <picture>
              <source srcSet="/images/sogeti-yeti.webp" type="image/webp" />
              <img
                src="/images/sogeti-yeti.jpg"
                alt="Kartik Suvarna with the Sogeti Yeti mascot at Capgemini"
                className="max-h-[82vh] w-auto object-contain"
              />
            </picture>
            <div className="border-t border-[var(--border)] px-4 py-2.5 font-mono text-xs text-[var(--ink-secondary)]">
              Sogeti BU mascot · Capgemini Automation COE, Mumbai
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
