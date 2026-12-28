import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { METRICS, PROFILE } from '../data/portfolio';
import { AnimatedCounter, EASE_UI, Reveal } from './MotionPrimitives';

export function AboutProof() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [20, -20]);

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
      id="about"
      ref={sectionRef}
      aria-label="About Kartik Suvarna and key outcomes"
      className="border-t border-b border-[var(--border)] bg-[var(--surface-subtle)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div style={{ y: photoY }} className="lg:col-span-5">
            <Reveal>
            <figure>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Enlarge photo with the Sogeti Yeti mascot at Capgemini"
                className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left cursor-pointer"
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
                With the Sogeti BU mascot and TMap books at Capgemini, Mumbai
              </figcaption>
            </figure>
            </Reveal>
          </motion.div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
              How I approach quality engineering
            </h2>
            <p className="mt-5 max-w-[58ch] text-base leading-[1.7] text-[var(--ink-secondary)]">
              {PROFILE.aboutStory}
            </p>
            <p className="mt-4 max-w-[58ch] text-base leading-[1.7] text-[var(--ink-secondary)]">
              {PROFILE.aboutClosing}
            </p>

            {/* Quantified outcomes with one-shot scroll counters */}
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-[var(--border)] pt-8 sm:grid-cols-2 md:grid-cols-4">
              {METRICS.map((metric) => (
                <div key={metric.label}>
                  <div className="font-mono text-2xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-[28px] sm:leading-none">
                    <AnimatedCounter
                      target={metric.target}
                      suffix={metric.suffix}
                      formatComma={metric.formatComma}
                    />
                  </div>
                  <div className="mt-2 text-xs font-medium text-[var(--ink)]">
                    {metric.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo with Sogeti Yeti mascot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_UI }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_UI }}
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
