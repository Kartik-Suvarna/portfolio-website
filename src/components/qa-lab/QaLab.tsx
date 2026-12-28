import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { useBestScores, type GameId } from '../../hooks/useBestScores';
import { EASE_UI, Reveal } from '../MotionPrimitives';
import { LocatorArena } from './LocatorArena';
import { SpotTheBug } from './SpotTheBug';
import { BoundaryBlitz } from './BoundaryBlitz';

const GAMES: {
  id: GameId;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'locator',
    title: 'Locator Arena',
    subtitle: 'Playwright resilience · 6 rounds',
  },
  {
    id: 'bugs',
    title: 'Spot the Bug',
    subtitle: 'Interactive UI audit · 5 widgets',
  },
  {
    id: 'boundary',
    title: 'Boundary Blitz',
    subtitle: 'Edge-case sprint · 6 specs',
  },
];

export function QaLab() {
  const [activeGame, setActiveGame] = useState<GameId>('locator');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const { bestScores, recordScore } = useBestScores();

  const totalBest =
    (bestScores.locator?.score ?? 0) +
    (bestScores.bugs?.score ?? 0) +
    (bestScores.boundary?.score ?? 0);
  const hasAnyScore = Boolean(bestScores.locator || bestScores.bugs || bestScores.boundary);

  const handleCopySummary = async () => {
    const parts = [
      bestScores.locator ? `Locator Arena: ${bestScores.locator.score}/${bestScores.locator.total}` : null,
      bestScores.bugs ? `Spot the Bug: ${bestScores.bugs.score}/${bestScores.bugs.total}` : null,
      bestScores.boundary ? `Boundary Blitz: ${bestScores.boundary.score}/${bestScores.boundary.total}` : null,
    ].filter(Boolean);
    const text = `My QA Lab scores on kartiksuvarna.me — ${parts.join(' · ')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="qa-lab"
      className="border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-28">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
              Try the QA Lab
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-[1.6] text-[var(--ink-secondary)]">
              Three quick browser challenges built around real SDET habits — resilient locators, exploratory bug hunting, and boundary testing. Scores save locally.
            </p>
          </div>

          {hasAnyScore && (
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                Best total: {totalBest}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleCopySummary}
                className="btn-secondary inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium cursor-pointer"
              >
                {copiedSummary ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
                    Share scores
                  </>
                )}
              </motion.button>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          {/* Animated sliding underline tabs */}
          <div
            role="tablist"
            aria-label="QA Lab mini-games"
            className="flex flex-col divide-y divide-[var(--border)] border-b border-[var(--border)] sm:flex-row sm:divide-x sm:divide-y-0"
          >
            {GAMES.map((game) => {
              const isActive = activeGame === game.id;
              const best = bestScores[game.id];
              return (
                <button
                  key={game.id}
                  type="button"
                  role="tab"
                  id={`qalab-tab-${game.id}`}
                  aria-selected={isActive}
                  aria-controls={`qalab-panel-${game.id}`}
                  onClick={() => setActiveGame(game.id)}
                  className={`relative flex flex-1 items-center justify-between gap-3 px-6 py-4 text-left transition-colors duration-150 ease-ui cursor-pointer ${
                    isActive
                      ? 'bg-[var(--surface)] text-[var(--ink)]'
                      : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="qaLabTabUnderline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute right-0 bottom-0 left-0 h-0.5 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <div className="text-sm font-medium">{game.title}</div>
                    <div className="mt-0.5 text-xs text-[var(--ink-muted)]">{game.subtitle}</div>
                  </div>
                  {best && (
                    <span className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
                      {best.score}/{best.total}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame}
              role="tabpanel"
              id={`qalab-panel-${activeGame}`}
              aria-labelledby={`qalab-tab-${activeGame}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_UI }}
              className="p-6 sm:p-8"
            >
              {activeGame === 'locator' && (
                <LocatorArena
                  bestScore={bestScores.locator}
                  onComplete={(score, total) => recordScore('locator', score, total)}
                />
              )}
              {activeGame === 'bugs' && (
                <SpotTheBug
                  bestScore={bestScores.bugs}
                  onComplete={(score, total) => recordScore('bugs', score, total)}
                />
              )}
              {activeGame === 'boundary' && (
                <BoundaryBlitz
                  bestScore={bestScores.boundary}
                  onComplete={(score, total) => recordScore('boundary', score, total)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
