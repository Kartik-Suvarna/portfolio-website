import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function CoeFeature() {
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
    <section
      aria-label="Quality engineering practice at Capgemini"
      className="border-t border-b border-[var(--border)] bg-[var(--surface-subtle)]"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <figure>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Enlarge photo with the Sogeti Yeti mascot at Capgemini"
              className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] cursor-pointer text-left"
            >
              <picture>
                <source srcSet="/images/sogeti-yeti.webp" type="image/webp" />
                <img
                  src="/images/sogeti-yeti.jpg"
                  alt="Kartik Suvarna standing beside the Sogeti Yeti mascot inside Capgemini's office with TMap testing books on the shelf"
                  width={1100}
                  height={1460}
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
              </picture>
              <span className="absolute right-3 bottom-3 inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#141619]/75 px-2.5 text-xs font-medium text-white backdrop-blur-sm transition-colors duration-150 ease-ui group-hover:bg-[#141619]">
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                View full photo
              </span>
            </button>
            <figcaption className="mt-3 text-xs text-[var(--ink-muted)]">
              Capgemini Automation COE, Mumbai — with the Sogeti BU mascot and TMap books
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
            Beyond writing test scripts
          </h2>
          <p className="mt-6 max-w-[56ch] text-base leading-[1.7] text-[var(--ink-secondary)]">
            {PROFILE.aboutNote}
          </p>
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-medium text-[var(--ink)]">Playwright SME</dt>
              <dd className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                Framework architecture, fixtures, and migration reviews
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-[var(--ink)]">AI automation</dt>
              <dd className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                Agentic workflows converting legacy suites and manual specs
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-[var(--ink)]">Mentoring</dt>
              <dd className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                Technical interviewing and team upskilling inside the COE
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo with Sogeti Yeti mascot"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[var(--surface)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <picture>
              <source srcSet="/images/sogeti-yeti.webp" type="image/webp" />
              <img
                src="/images/sogeti-yeti.jpg"
                alt="Kartik Suvarna with the Sogeti Yeti mascot at Capgemini"
                className="max-h-[82vh] w-auto object-contain"
              />
            </picture>
            <div className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
              Sogeti BU mascot, Capgemini Automation COE in Mumbai
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
