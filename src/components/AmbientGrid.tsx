import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';

const TRACE_PATHS = [
  'M -20 90 H 220 V 58 H 640 V 110 H 920',
  'M 1480 88 H 1240 V 44 H 960 V 140 H 820',
  'M -20 560 H 320 V 618 H 920 V 540 H 1480',
];

interface AmbientGridProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export function AmbientGrid({ mouseX, mouseY }: AmbientGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 56]);
  const spotlightMask = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 72%)`;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle drafting dot grid with gentle ambient drift */}
      <motion.div
        style={{ y: gridY }}
        className="ambient-dot-layer absolute -inset-x-10 -inset-y-16 opacity-90"
      />

      {/* Interactive cursor-reactive petrol-teal dot spotlight */}
      {!prefersReduced && (
        <motion.div
          style={{
            y: gridY,
            WebkitMaskImage: spotlightMask,
            maskImage: spotlightMask,
          }}
          className="ambient-dot-accent absolute -inset-x-10 -inset-y-16"
        />
      )}

      {/* Subtle orthogonal execution-trace paths with moving signal pulses */}
      <svg
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {TRACE_PATHS.map((d, idx) => (
          <g key={d}>
            <path
              d={d}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            {!prefersReduced && (
              <path
                d={d}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="64 980"
                strokeOpacity="0.58"
                className={`trace-pulse trace-pulse-${idx}`}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Soft edge fade into page ground so headline contrast stays crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 78% 78% at 50% 45%, transparent 45%, var(--bg) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--bg))',
        }}
      />
    </div>
  );
}
