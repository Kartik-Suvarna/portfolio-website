import { useState } from 'react';
import { ArrowRight, CheckCircle2, RefreshCw, RotateCcw, XCircle } from 'lucide-react';
import { LOCATOR_ROUNDS } from '../../data/games';

interface LocatorArenaProps {
  bestScore?: { score: number; total: number };
  onComplete: (score: number, total: number) => void;
}

export function LocatorArena({ bestScore, onComplete }: LocatorArenaProps) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showRefactor, setShowRefactor] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = LOCATOR_ROUNDS.length;
  const round = LOCATOR_ROUNDS[roundIdx];
  const chosenOption = round.options.find((opt) => opt.id === selectedId);
  const isAnswered = Boolean(chosenOption);

  const handleSelect = (optionId: string) => {
    if (isAnswered) return;
    setSelectedId(optionId);
    const picked = round.options.find((opt) => opt.id === optionId);
    if (picked?.rating === 'best') {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 >= total) {
      setFinished(true);
      onComplete(score, total);
      return;
    }
    setRoundIdx((prev) => prev + 1);
    setSelectedId(null);
    setShowRefactor(false);
  };

  const handleReset = () => {
    setRoundIdx(0);
    setSelectedId(null);
    setShowRefactor(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const verdict =
      score === total
        ? 'Rock-solid locator instincts — zero flaky selectors.'
        : score >= 4
          ? 'Strong suite. Most of your selectors survive UI refactors.'
          : 'Good warmup — lean on roles, labels, and scoped contracts over CSS/XPath.';

    return (
      <div className="py-6 text-center">
        <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
          SUITE COMPLETE · LOCATOR ARENA
        </div>
        <div className="mt-4 font-mono text-4xl font-bold text-[var(--ink)] tabular-nums">
          {score} / {total}
        </div>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
          {verdict}
        </p>
        {bestScore && (
          <p className="mt-2 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            Personal best: {Math.max(bestScore.score, score)} / {total}
          </p>
        )}
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Header status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] tabular-nums">
            Round {roundIdx + 1} of {total} · {round.title}
          </div>
          <h3 className="mt-1 text-base font-bold text-[var(--ink)]">
            {round.target}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
            {round.context}
          </p>
        </div>
        <div className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
          Score: {score}/{total}
        </div>
      </div>

      {/* DOM snippet + refactor toggle */}
      <div className="mt-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
            {showRefactor ? 'AFTER UI REFACTOR (DOM mutated)' : 'BEFORE REFACTOR (current DOM)'}
          </span>
          <button
            type="button"
            onClick={() => setShowRefactor((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            {showRefactor ? 'Show Original DOM' : 'Simulate Refactor'}
          </button>
        </div>

        <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-4 text-xs leading-relaxed text-[var(--code-ink)]">
          <code>{showRefactor ? round.htmlAfter : round.htmlBefore}</code>
        </pre>
        {showRefactor && (
          <p className="mt-2 font-mono text-[11px] text-[var(--warn)]">
            Refactor diff: {round.refactorNote}
          </p>
        )}
      </div>

      {/* Options grid */}
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {round.options.map((opt) => {
          const isPicked = selectedId === opt.id;
          const isBest = opt.rating === 'best';
          let stateClasses =
            'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]';
          if (isAnswered) {
            if (isBest) {
              stateClasses = 'border-[var(--accent)] bg-[var(--accent-soft)]';
            } else if (isPicked) {
              stateClasses = 'border-[var(--fail)] bg-[var(--fail-soft)]';
            } else {
              stateClasses = 'border-[var(--border)] bg-[var(--bg)] opacity-70';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              disabled={isAnswered}
              className={`rounded-lg border p-3.5 text-left transition-colors ${stateClasses} ${
                isAnswered ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <code className="text-xs font-medium text-[var(--ink)] break-all">
                  {opt.code}
                </code>
                {isAnswered && isBest && (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
                {isAnswered && isPicked && !isBest && (
                  <XCircle
                    className="h-4 w-4 shrink-0 text-[var(--fail)]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                <span>{opt.label}</span>
                {isAnswered && (
                  <span className={opt.survivesRefactor ? 'text-[var(--accent)]' : 'text-[var(--fail)]'}>
                    {opt.survivesRefactor ? 'Survives refactor' : 'Breaks on refactor'}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback & next action */}
      {isAnswered && chosenOption && (
        <div className="mt-5 flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm">
            <div className="font-mono text-xs font-semibold">
              {chosenOption.rating === 'best' ? (
                <span className="text-[var(--accent)]">PASS · Most resilient choice</span>
              ) : (
                <span className="text-[var(--fail)]">FAIL · Fragile under DOM change</span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {chosenOption.reason}
              {chosenOption.rating !== 'best' && (
                <>
                  {' '}
                  Better:{' '}
                  <code className="font-mono text-[var(--ink)]">
                    {round.options.find((o) => o.rating === 'best')?.label}
                  </code>
                  .
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            {roundIdx + 1 >= total ? 'Finish Suite' : 'Next Round'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
