import { useState } from 'react';
import { Bug, Check, Copy, Crosshair, SlidersHorizontal, Trophy } from 'lucide-react';
import { useBestScores, type GameId } from '../../hooks/useBestScores';
import { LocatorArena } from './LocatorArena';
import { SpotTheBug } from './SpotTheBug';
import { BoundaryBlitz } from './BoundaryBlitz';

const GAMES: {
  id: GameId;
  title: string;
  subtitle: string;
  icon: typeof Crosshair;
  totalLabel: string;
}[] = [
  {
    id: 'locator',
    title: 'Locator Arena',
    subtitle: 'Playwright resilience',
    icon: Crosshair,
    totalLabel: '6 rounds',
  },
  {
    id: 'bugs',
    title: 'Spot the Bug',
    subtitle: 'Interactive UI audit',
    icon: Bug,
    totalLabel: '5 widgets',
  },
  {
    id: 'boundary',
    title: 'Boundary Blitz',
    subtitle: 'Edge-case sprint',
    icon: SlidersHorizontal,
    totalLabel: '6 specs',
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
      className="section-rule mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            04 · Interactive QA Lab
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Three Quick QA Challenges
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm text-[var(--ink-secondary)]">
            Client-side mini-games built around real SDET habits — resilient Playwright locators, exploratory bug hunting, and boundary-value testing. Best scores save locally in your browser.
          </p>
        </div>

        {hasAnyScore && (
          <div className="flex items-center gap-2 self-start sm:self-end">
            <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] tabular-nums">
              <Trophy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              Best total: {totalBest}
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Share
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Game selector tabs */}
      <div
        role="tablist"
        aria-label="QA Lab mini-games"
        className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {GAMES.map((game) => {
          const Icon = game.icon;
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
              className={`flex items-start justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)]'
                      : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[var(--ink)]">{game.title}</div>
                  <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    {game.subtitle} · {game.totalLabel}
                  </div>
                </div>
              </div>
              {best && (
                <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)] tabular-nums">
                  {best.score}/{best.total}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active game panel */}
      <div
        role="tabpanel"
        id={`qalab-panel-${activeGame}`}
        aria-labelledby={`qalab-tab-${activeGame}`}
        className="surface-card rounded-xl p-5 sm:p-7"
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
      </div>
    </section>
  );
}
