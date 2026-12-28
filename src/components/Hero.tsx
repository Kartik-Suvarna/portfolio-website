import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { HERO_CHECKS, PROFILE } from '../data/portfolio';
import { AmbientGrid } from './AmbientGrid';
import { EASE_UI } from './MotionPrimitives';
import { ToolLogo } from './ToolLogo';

export function Hero() {
  const [checkIdx, setCheckIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -32]);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setCheckIdx((prev) => (prev + 1) % HERO_CHECKS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReduced || event.pointerType !== 'mouse') return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
  };

  const currentCheck = HERO_CHECKS[checkIdx];

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden"
    >
      <AmbientGrid mouseX={mouseX} mouseY={mouseY} />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_UI }}
              className="text-4xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink)] sm:text-5xl lg:text-[64px]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_UI }}
              className="mt-4 text-lg font-normal text-[var(--ink-secondary)] sm:text-xl"
            >
              {PROFILE.title} in {PROFILE.location}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE_UI }}
              className="mt-6 max-w-[54ch] text-base leading-[1.65] text-[var(--ink-secondary)] sm:text-[17px]"
            >
              {PROFILE.heroSummary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_UI }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <motion.a
                whileTap={{ scale: 0.98 }}
                href="#work"
                className="btn-primary inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium"
              >
                Explore case studies
              </motion.a>
              <motion.a
                whileTap={{ scale: 0.98 }}
                href="#qa-lab"
                className="btn-secondary inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium"
              >
                Play QA Lab
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE_UI }}
              className="mt-10 border-t border-[var(--border)] pt-5"
            >
              <div className="flex min-h-[24px] flex-col gap-1.5 overflow-hidden sm:flex-row sm:items-center sm:gap-3">
                <span className="group inline-flex shrink-0 items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                  <ToolLogo logo="playwright" size={16} />
                  Recent run
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCheck.file}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.26, ease: EASE_UI }}
                    className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-xs"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="text-[var(--ink)]">{currentCheck.file}</span>
                    <span className="text-[var(--ink-muted)]">{currentCheck.detail}</span>
                    <span className="text-[var(--accent)]">{currentCheck.status}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Studio portrait with subtle scroll-linked depth */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_UI }}
            style={{ y: portraitY }}
            className="lg:col-span-5"
          >
            <figure className="mx-auto max-w-[340px] lg:ml-auto lg:mr-0 lg:max-w-[380px]">
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)]">
                <picture>
                  <source srcSet="/images/profile.webp" type="image/webp" />
                  <img
                    src="/images/profile.jpg"
                    alt="Portrait of Kartik Suvarna, QA Automation Engineer and SDET"
                    width={640}
                    height={880}
                    className="aspect-[4/5] w-full object-cover object-top"
                    loading="eager"
                  />
                </picture>
              </div>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
