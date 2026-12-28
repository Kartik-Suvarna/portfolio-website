import { useState } from 'react';
import { CheckCircle2, RefreshCw, RotateCcw, XCircle } from 'lucide-react';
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
        ? 'Every locator picked survives UI refactors cleanly.'
        : score >= 4
          ? 'Strong instincts — most selectors hold up when markup shifts.'
          : 'Try favoring user-facing roles, labels, and scoped contracts over CSS or XPath.';

    return (
      <div className="py-8 text-center">
        <p className="text-xs font-medium text-[var(--ink-muted)]">Locator Arena complete</p>
        <div className="mt-3 font-mono text-4xl font-medium text-[var(--ink)] tabular-nums">
          {score} / {total}
        </div>
        <p className="mx-auto mt-3 max-w-md text-sm text-[var(--ink-secondary)]">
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
          className="btn-primary mt-6 inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Play again
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-xs text-[var(--ink-muted)] tabular-nums">
            Round {roundIdx + 1} of {total} · {round.title}
          </p>
          <h3 className="mt-1.5 text-lg font-medium text-[var(--ink)]">
            {round.target}
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            {round.context}
          </p>
        </div>
        <span className="font-mono text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
          Score {score}/{total}
        </span>
      </div>

      {/* DOM snippet + refactor toggle */}
      <div className="mt-6">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[var(--ink-muted)]">
            {showRefactor ? 'After UI refactor (DOM mutated)' : 'Current DOM markup'}
          </span>
          <button
            type="button"
            onClick={() => setShowRefactor((prev) => !prev)}
            className="btn-secondary inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
            {showRefactor ? 'Show original DOM' : 'Simulate refactor'}
          </button>
        </div>

        <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 text-[13px] leading-relaxed text-[var(--code-ink)]">
          <code>{showRefactor ? round.htmlAfter : round.htmlBefore}</code>
        </pre>
        {showRefactor && (
          <p className="mt-2.5 text-xs text-[var(--warn)]">
            Refactor diff: {round.refactorNote}
          </p>
        )}
      </div>

      {/* Candidate locators */}
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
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
              stateClasses = 'border-[var(--border)] bg-[var(--bg)] opacity-60';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              disabled={isAnswered}
              className={`rounded-lg border p-4 text-left transition-colors duration-150 ease-ui ${stateClasses} ${
                isAnswered ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <code className="text-xs leading-relaxed text-[var(--ink)] break-all">
                  {opt.code}
                </code>
                {isAnswered && isBest && (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
                {isAnswered && isPicked && !isBest && (
                  <XCircle
                    className="h-4 w-4 shrink-0 text-[var(--fail)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-[var(--ink-muted)]">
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

      {/* Feedback row */}
      {isAnswered && chosenOption && (
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-medium">
              {chosenOption.rating === 'best' ? (
                <span className="text-[var(--accent)]">Pass — most resilient choice</span>
              ) : (
                <span className="text-[var(--fail)]">Fragile under DOM change</span>
              )}
            </div>
            <p className="mt-1.5 max-w-[64ch] text-xs leading-relaxed text-[var(--ink-secondary)]">
              {chosenOption.reason}
              {chosenOption.rating !== 'best' && (
                <>
                  {' '}
                  Better choice: <span className="font-medium text-[var(--ink)]">{round.options.find((o) => o.rating === 'best')?.label}</span>.
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="accent-solid inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-4 text-xs font-medium cursor-pointer"
          >
            {roundIdx + 1 >= total ? 'Finish suite' : 'Next round'}
          </button>
        </div>
      )}
    </div>
  );
}
