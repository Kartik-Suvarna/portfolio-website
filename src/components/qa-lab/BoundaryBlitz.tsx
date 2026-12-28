import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { BOUNDARY_ROUNDS } from '../../data/games';

interface BoundaryBlitzProps {
  bestScore?: { score: number; total: number };
  onComplete: (score: number, total: number) => void;
}

const SPRINT_SECONDS = 60;

export function BoundaryBlitz({ bestScore, onComplete }: BoundaryBlitzProps) {
  const [mode, setMode] = useState<'practice' | 'sprint'>('practice');
  const [roundIdx, setRoundIdx] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SPRINT_SECONDS);
  const [finished, setFinished] = useState(false);

  const total = BOUNDARY_ROUNDS.length;
  const round = BOUNDARY_ROUNDS[roundIdx];
  const expectedValues = round.candidates
    .filter((c) => c.isBoundary)
    .map((c) => c.value);

  useEffect(() => {
    if (mode !== 'sprint' || finished) return;
    if (secondsLeft <= 0) {
      setFinished(true);
      onComplete(score, total);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, finished, secondsLeft, score, total, onComplete]);

  const toggleValue = (value: string) => {
    if (checked) return;
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleCheck = () => {
    if (checked || selected.length === 0) return;
    const isExact =
      selected.length === expectedValues.length &&
      expectedValues.every((val) => selected.includes(val));
    if (isExact) {
      setScore((prev) => prev + 1);
    }
    setChecked(true);
  };

  const handleNext = () => {
    if (roundIdx + 1 >= total) {
      setFinished(true);
      onComplete(score, total);
      return;
    }
    setRoundIdx((prev) => prev + 1);
    setSelected([]);
    setChecked(false);
  };

  const handleReset = (nextMode: 'practice' | 'sprint' = mode) => {
    setMode(nextMode);
    setRoundIdx(0);
    setSelected([]);
    setChecked(false);
    setScore(0);
    setSecondsLeft(SPRINT_SECONDS);
    setFinished(false);
  };

  const lastRoundExact =
    checked &&
    selected.length === expectedValues.length &&
    expectedValues.every((val) => selected.includes(val));

  if (finished) {
    const verdict =
      score === total
        ? 'Exact boundary coverage on every specification.'
        : score >= 4
          ? 'Solid edge selection across inclusive and exclusive limits.'
          : 'Focus on min−1, min, max, and max+1 instead of middle nominal values.';
    return (
      <div className="py-8 text-center">
        <p className="text-xs font-medium text-[var(--ink-muted)]">
          Boundary Blitz complete ({mode === 'sprint' ? '60s sprint' : 'untimed'})
        </p>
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
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => handleReset('practice')}
            className="btn-primary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Practice mode
          </button>
          <button
            type="button"
            onClick={() => handleReset('sprint')}
            className="btn-secondary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium cursor-pointer"
          >
            <Clock className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
            60s sprint
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-xs text-[var(--ink-muted)] tabular-nums">
            Spec {roundIdx + 1} of {total} · {round.title}
          </p>
          <h3 className="mt-1.5 text-lg font-medium text-[var(--ink)]">
            {round.spec}
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Select all 4 boundary inputs that catch off-by-one and edge bugs
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => handleReset('practice')}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                mode === 'practice'
                  ? 'bg-[var(--surface)] font-medium text-[var(--ink)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              Untimed
            </button>
            <button
              type="button"
              onClick={() => handleReset('sprint')}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                mode === 'sprint'
                  ? 'bg-[var(--surface)] font-medium text-[var(--ink)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              60s
            </button>
          </div>
          {mode === 'sprint' && (
            <span
              className={`inline-flex items-center gap-1 font-mono text-xs font-medium tabular-nums ${
                secondsLeft <= 10 ? 'text-[var(--fail)]' : 'text-[var(--ink)]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              {secondsLeft}s
            </span>
          )}
          <span className="font-mono text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
            Score {score}/{total}
          </span>
        </div>
      </div>

      {/* Candidate grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {round.candidates.map((cand) => {
          const isPicked = selected.includes(cand.value);
          let classes =
            'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]';
          if (!checked && isPicked) {
            classes = 'border-[var(--accent)] bg-[var(--accent-soft)]';
          }
          if (checked) {
            if (cand.isBoundary && isPicked) {
              classes = 'border-[var(--accent)] bg-[var(--accent-soft)]';
            } else if (cand.isBoundary && !isPicked) {
              classes = 'border-[var(--warn)] bg-[var(--warn-soft)]';
            } else if (!cand.isBoundary && isPicked) {
              classes = 'border-[var(--fail)] bg-[var(--fail-soft)]';
            } else {
              classes = 'border-[var(--border)] bg-[var(--bg)] opacity-60';
            }
          }

          return (
            <button
              key={cand.value}
              type="button"
              onClick={() => toggleValue(cand.value)}
              disabled={checked}
              aria-pressed={isPicked}
              className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors duration-150 ease-ui ${classes} ${
                checked ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-base font-medium text-[var(--ink)] tabular-nums">
                  {cand.value}
                </span>
                {checked && cand.isBoundary && (
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      isPicked ? 'text-[var(--accent)]' : 'text-[var(--warn)]'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
                {checked && !cand.isBoundary && isPicked && (
                  <XCircle className="h-4 w-4 shrink-0 text-[var(--fail)]" strokeWidth={1.5} aria-hidden="true" />
                )}
              </div>
              {checked ? (
                <span className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                  {cand.note}
                </span>
              ) : (
                <span className="mt-1.5 text-xs text-[var(--ink-muted)]">
                  {isPicked ? 'Selected' : 'Select'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Action / feedback footer */}
      {!checked ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            Selected {selected.length} / {expectedValues.length}
          </span>
          <button
            type="button"
            onClick={handleCheck}
            disabled={selected.length === 0}
            className="btn-primary inline-flex h-9 items-center rounded-lg px-4 text-xs font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Check boundaries
          </button>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-medium">
              {lastRoundExact ? (
                <span className="text-[var(--accent)]">Pass — exact boundary set</span>
              ) : (
                <span className="text-[var(--warn)]">Partial match — review highlighted edges</span>
              )}
            </div>
            <p className="mt-1.5 max-w-[64ch] text-xs leading-relaxed text-[var(--ink-secondary)]">
              {round.explanation}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="accent-solid inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-4 text-xs font-medium cursor-pointer"
          >
            {roundIdx + 1 >= total ? 'Finish blitz' : 'Next spec'}
          </button>
        </div>
      )}
    </div>
  );
}
