import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { BUG_SCENARIOS } from '../../data/games';

interface SpotTheBugProps {
  bestScore?: { score: number; total: number };
  onComplete: (score: number, total: number) => void;
}

function BuggyCartWidget() {
  const unitPrice = 499;
  const [qty, setQty] = useState(1);
  // Intentional bug: stale displayed subtotal lags one click behind on "+"
  const [shownTotal, setShownTotal] = useState(499);

  const handleInc = () => {
    setShownTotal(qty * unitPrice);
    setQty((prev) => prev + 1);
  };

  const handleDec = () => {
    const next = Math.max(1, qty - 1);
    setQty(next);
    setShownTotal(next * unitPrice);
  };

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-[var(--ink)]">Mechanical keycap set</div>
          <div className="mt-0.5 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            ₹{unitPrice} each
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDec}
            aria-label="Decrease quantity"
            className="h-8 w-8 rounded-md border border-[var(--border-strong)] font-mono text-sm transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            −
          </button>
          <span className="w-6 text-center font-mono text-sm font-medium tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            onClick={handleInc}
            aria-label="Increase quantity"
            className="h-8 w-8 rounded-md border border-[var(--border-strong)] font-mono text-sm transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            +
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <span className="text-xs text-[var(--ink-secondary)]">Subtotal</span>
        <span className="font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
          ₹{shownTotal.toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  );
}

function BuggyCouponWidget() {
  const [amount, setAmount] = useState('500');
  const [code, setCode] = useState('SAVE10');
  const [message, setMessage] = useState<string | null>(null);
  const [isOk, setIsOk] = useState(false);

  const handleApply = () => {
    const total = Number(amount);
    if (code.trim().toUpperCase() === 'SAVE10' && total > 500) {
      setIsOk(true);
      setMessage(`Applied. 10% off gives ₹${(total * 0.9).toFixed(0)} payable`);
    } else if (code.trim().toUpperCase() !== 'SAVE10') {
      setIsOk(false);
      setMessage('Invalid promo code. Try SAVE10');
    } else {
      setIsOk(false);
      setMessage('Order must be ₹500 or more to use SAVE10');
    }
  };

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="mb-3 text-xs text-[var(--ink-muted)]">
        Spec: SAVE10 gives 10% off on orders of ₹500 or more
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Order total (₹)
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 font-mono text-xs text-[var(--ink)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Promo code
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 font-mono text-xs text-[var(--ink)]"
          />
        </label>
        <div className="flex items-end">
          <button
            type="button"
            onClick={handleApply}
            className="btn-primary h-9 w-full rounded-md px-3 text-xs font-medium cursor-pointer"
          >
            Apply code
          </button>
        </div>
      </div>
      {message && (
        <div
          className={`mt-3 text-xs ${
            isOk ? 'text-[var(--accent)]' : 'text-[var(--fail)]'
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}

function BuggyPasswordWidget() {
  const [pwd, setPwd] = useState('test1234');
  const isValid = pwd.length >= 8 && /\d/.test(pwd) && /[A-Z]/.test(pwd);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
      <label className="flex flex-col gap-1.5 text-xs text-[var(--ink-secondary)]">
        New password
        <input
          type="text"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="Try test1234 vs Test1234"
          className="h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 font-mono text-xs text-[var(--ink)]"
        />
      </label>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[var(--ink-muted)]">
          Rule: 8+ characters and at least 1 number
        </span>
        <span
          className={`font-medium ${
            isValid ? 'text-[var(--accent)]' : 'text-[var(--fail)]'
          }`}
        >
          {isValid ? 'Accepted' : 'Rejected'}
        </span>
      </div>
    </div>
  );
}

function BuggyDateWidget() {
  const [checkIn, setCheckIn] = useState('2026-12-12');
  const [checkOut, setCheckOut] = useState('2026-12-10');
  const nights = Math.round(
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
  );
  const price = nights * 3500;

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Check-in
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 font-mono text-xs text-[var(--ink)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Check-out
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 font-mono text-xs text-[var(--ink)]"
          />
        </label>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-xs tabular-nums">
        <span className="text-[var(--ink-secondary)]">Stay duration: {nights} night(s)</span>
        <span className="font-medium text-[var(--ink)]">
          Total: ₹{price.toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  );
}

function BuggyA11yWidget() {
  const [email, setEmail] = useState('qa@example.com');
  const [subscribed, setSubscribed] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-col gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          aria-label="Email address"
          className="h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 font-mono text-xs text-[var(--ink)]"
        />
        <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
          <input
            type="checkbox"
            checked={subscribed}
            onChange={(e) => setSubscribed(e.target.checked)}
          />
          <span>Subscribe to updates (try clicking this text)</span>
        </div>
        <div
          onClick={() => setStatus(`Submitted for ${email} (checkbox=${subscribed})`)}
          className="btn-primary inline-flex h-9 w-fit items-center rounded-md px-4 text-xs font-medium cursor-pointer select-none"
        >
          Join list (div element)
        </div>
        <div className="text-xs text-[var(--ink-muted)]">
          Markup note: input has no matching label for attribute, and submit uses a raw div click handler
        </div>
        {status && (
          <div className="font-mono text-xs text-[var(--accent)]">{status}</div>
        )}
      </div>
    </div>
  );
}

function renderWidget(scenarioId: string) {
  switch (scenarioId) {
    case 'cart-qty':
      return <BuggyCartWidget />;
    case 'coupon-boundary':
      return <BuggyCouponWidget />;
    case 'password-meter':
      return <BuggyPasswordWidget />;
    case 'date-range':
      return <BuggyDateWidget />;
    case 'a11y-submit':
      return <BuggyA11yWidget />;
    default:
      return null;
  }
}

export function SpotTheBug({ bestScore, onComplete }: SpotTheBugProps) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = BUG_SCENARIOS.length;
  const scenario = BUG_SCENARIOS[roundIdx];
  const chosen = scenario.choices.find((c) => c.id === selectedId);
  const isAnswered = Boolean(chosen);

  const handleSelect = (choiceId: string) => {
    if (isAnswered) return;
    setSelectedId(choiceId);
    if (scenario.choices.find((c) => c.id === choiceId)?.isCorrect) {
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
  };

  const handleReset = () => {
    setRoundIdx(0);
    setSelectedId(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const verdict =
      score === total
        ? 'Every defect caught cleanly across all five widgets.'
        : score >= 3
          ? 'Solid triage across functional, boundary, and accessibility checks.'
          : 'Interact with each edge case directly — real bugs hide at state transitions.';
    return (
      <div className="py-8 text-center">
        <p className="text-xs font-medium text-[var(--ink-muted)]">Spot the Bug complete</p>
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
          Audit again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-xs text-[var(--ink-muted)] tabular-nums">
            Widget {roundIdx + 1} of {total} · {scenario.category}
          </p>
          <h3 className="mt-1.5 text-lg font-medium text-[var(--ink)]">
            {scenario.title}
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            {scenario.hint}
          </p>
        </div>
        <span className="font-mono text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
          Score {score}/{total}
        </span>
      </div>

      {/* Live widget sandbox */}
      <div className="mt-6">
        <div className="mb-2.5 text-xs text-[var(--ink-muted)]">
          Test sandbox — interact to reproduce
        </div>
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg)] p-4">
          {renderWidget(scenario.id)}
        </div>
      </div>

      {/* Diagnosis choices */}
      <div className="mt-6">
        <div className="mb-2.5 text-xs text-[var(--ink-muted)]">
          Which defect did you reproduce?
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {scenario.choices.map((choice) => {
            const isPicked = selectedId === choice.id;
            let classes =
              'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]';
            if (isAnswered) {
              if (choice.isCorrect) {
                classes = 'border-[var(--accent)] bg-[var(--accent-soft)]';
              } else if (isPicked) {
                classes = 'border-[var(--fail)] bg-[var(--fail-soft)]';
              } else {
                classes = 'border-[var(--border)] bg-[var(--bg)] opacity-60';
              }
            }

            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => handleSelect(choice.id)}
                disabled={isAnswered}
                className={`flex items-start justify-between gap-3 rounded-lg border p-4 text-left text-xs leading-relaxed text-[var(--ink)] transition-colors duration-150 ease-ui ${classes} ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span>{choice.label}</span>
                {isAnswered && choice.isCorrect && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                )}
                {isAnswered && isPicked && !choice.isCorrect && (
                  <XCircle className="h-4 w-4 shrink-0 text-[var(--fail)]" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && chosen && (
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-medium">
              {chosen.isCorrect ? (
                <span className="text-[var(--accent)]">Pass — bug confirmed ({scenario.category})</span>
              ) : (
                <span className="text-[var(--fail)]">Actual root cause ({scenario.category})</span>
              )}
            </div>
            <p className="mt-1.5 max-w-[64ch] text-xs leading-relaxed text-[var(--ink-secondary)]">
              {scenario.explanation} <span className="font-medium text-[var(--ink)]">Fix:</span> {scenario.fix}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="accent-solid inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-4 text-xs font-medium cursor-pointer"
          >
            {roundIdx + 1 >= total ? 'Finish audit' : 'Next widget'}
          </button>
        </div>
      )}
    </div>
  );
}
