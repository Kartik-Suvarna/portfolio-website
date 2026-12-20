import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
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
        ? 'Perfect EP/BVA precision — off-by-one bugs don’t stand a chance.'
        : score >= 4
          ? 'Strong boundary selection under pressure.'
          : 'Focus on min−1, min, max, and max+1 rather than middle nominal values.';
    return (
      <div className="py-6 text-center">
        <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
          {mode === 'sprint' ? 'SPRINT COMPLETE' : 'PRACTICE COMPLETE'} · BOUNDARY BLITZ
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
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => handleReset('practice')}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Practice Mode
          </button>
          <button
            type="button"
            onClick={() => handleReset('sprint')}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            60s Sprint
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] tabular-nums">
            Spec {roundIdx + 1} of {total} · {round.title}
          </div>
          <h3 className="mt-1 text-base font-bold text-[var(--ink)]">
            {round.spec}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
            Select all <strong>4 boundary inputs</strong> that best catch off-by-one and edge bugs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => handleReset('practice')}
              className={`rounded px-2 py-1 cursor-pointer ${
                mode === 'practice'
                  ? 'bg-[var(--surface)] font-semibold text-[var(--ink)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              Untimed
            </button>
            <button
              type="button"
              onClick={() => handleReset('sprint')}
              className={`rounded px-2 py-1 cursor-pointer ${
                mode === 'sprint'
                  ? 'bg-[var(--surface)] font-semibold text-[var(--ink)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              60s
            </button>
          </div>
          {mode === 'sprint' && (
            <span
              className={`inline-flex items-center gap-1 font-mono text-xs font-semibold tabular-nums ${
                secondsLeft <= 10 ? 'text-[var(--fail)]' : 'text-[var(--ink)]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {secondsLeft}s
            </span>
          )}
          <span className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
            Score: {score}/{total}
          </span>
        </div>
      </div>

      {/* Candidate grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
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
              classes = 'border-[var(--border)] bg-[var(--bg)] opacity-65';
            }
          }

          return (
            <button
              key={cand.value}
              type="button"
              onClick={() => toggleValue(cand.value)}
              disabled={checked}
              aria-pressed={isPicked}
              className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors ${classes} ${
                checked ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-base font-bold text-[var(--ink)] tabular-nums">
                  {cand.value}
                </span>
                {checked && cand.isBoundary && (
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      isPicked ? 'text-[var(--accent)]' : 'text-[var(--warn)]'
                    }`}
                    aria-hidden="true"
                  />
                )}
                {checked && !cand.isBoundary && isPicked && (
                  <XCircle className="h-4 w-4 shrink-0 text-[var(--fail)]" aria-hidden="true" />
                )}
              </div>
              {checked ? (
                <span className="mt-1 font-mono text-[10px] text-[var(--ink-secondary)]">
                  {cand.note}
                </span>
              ) : (
                <span className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  {isPicked ? 'Selected' : 'Tap to include'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Action / feedback footer */}
      {!checked ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            Selected: {selected.length} / {expectedValues.length}
          </span>
          <button
            type="button"
            onClick={handleCheck}
            disabled={selected.length === 0}
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Check Boundaries
          </button>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm">
            <div className="font-mono text-xs font-semibold">
              {lastRoundExact ? (
                <span className="text-[var(--accent)]">PASS · Exact boundary set</span>
              ) : (
                <span className="text-[var(--warn)]">PARTIAL · Compare highlighted edges</span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {round.explanation}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            {roundIdx + 1 >= total ? 'Finish Blitz' : 'Next Spec'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
