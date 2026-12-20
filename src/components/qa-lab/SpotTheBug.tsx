import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { BUG_SCENARIOS } from '../../data/games';

interface SpotTheBugProps {
  bestScore?: { score: number; total: number };
  onComplete: (score: number, total: number) => void;
}

/* --- Live intentionally buggy mini-widgets --- */

function BuggyCartWidget() {
  const unitPrice = 499;
  const [qty, setQty] = useState(1);
  // Intentional bug: stale displayed subtotal lags one click behind on "+"
  const [shownTotal, setShownTotal] = useState(499);

  const handleInc = () => {
    setShownTotal(qty * unitPrice); // BUG: uses previous qty!
    setQty((prev) => prev + 1);
  };

  const handleDec = () => {
    const next = Math.max(1, qty - 1);
    setQty(next);
    setShownTotal(next * unitPrice);
  };

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-[var(--ink)]">Mechanical Keycap Set</div>
          <div className="font-mono text-xs text-[var(--ink-muted)]">₹{unitPrice} each</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDec}
            aria-label="Decrease quantity"
            className="h-7 w-7 rounded border border-[var(--border-strong)] font-mono text-sm hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            −
          </button>
          <span className="w-6 text-center font-mono text-sm font-semibold tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            onClick={handleInc}
            aria-label="Increase quantity"
            className="h-7 w-7 rounded border border-[var(--border-strong)] font-mono text-sm hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            +
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <span className="text-xs text-[var(--ink-secondary)]">Subtotal</span>
        <span className="font-mono text-sm font-bold text-[var(--ink)] tabular-nums">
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
    // Intentional off-by-one bug: uses > 500 instead of >= 500
    if (code.trim().toUpperCase() === 'SAVE10' && total > 500) {
      setIsOk(true);
      setMessage(`Applied! 10% off → ₹${(total * 0.9).toFixed(0)} payable.`);
    } else if (code.trim().toUpperCase() !== 'SAVE10') {
      setIsOk(false);
      setMessage('Invalid promo code. Try SAVE10.');
    } else {
      setIsOk(false);
      setMessage('Order must be ₹500 or more to use SAVE10.');
    }
  };

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-3 font-mono text-[11px] text-[var(--ink-muted)]">
        Spec: SAVE10 gives 10% off on orders of ₹500 or more.
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Order Total (₹)
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Promo Code
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)]"
          />
        </label>
        <div className="flex items-end">
          <button
            type="button"
            onClick={handleApply}
            className="w-full rounded bg-[var(--ink)] px-3 py-1.5 text-xs font-semibold text-[var(--bg)] hover:opacity-90 cursor-pointer"
          >
            Apply Code
          </button>
        </div>
      </div>
      {message && (
        <div
          className={`mt-3 font-mono text-xs ${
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
  // Intentional bug: UI says "8+ chars & 1 digit", code secretly requires uppercase!
  const isValid = pwd.length >= 8 && /\d/.test(pwd) && /[A-Z]/.test(pwd);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <label className="flex flex-col gap-1.5 text-xs text-[var(--ink-secondary)]">
        New Password
        <input
          type="text"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="Try test1234 vs Test1234"
          className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)]"
        />
      </label>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[var(--ink-muted)]">
          Rule: 8+ characters and at least 1 number.
        </span>
        <span
          className={`font-mono font-semibold ${
            isValid ? 'text-[var(--accent)]' : 'text-[var(--fail)]'
          }`}
        >
          {isValid ? 'PASS · Accepted' : 'FAIL · Rejected'}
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
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Check-in
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
          Check-out
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)]"
          />
        </label>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-xs">
        <span className="text-[var(--ink-secondary)]">Stay duration: {nights} night(s)</span>
        <span className="font-bold text-[var(--ink)] tabular-nums">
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
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex flex-col gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          aria-label="Email address"
          className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)]"
        />
        {/* Intentional a11y bug: disconnected label text */}
        <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
          <input
            type="checkbox"
            checked={subscribed}
            onChange={(e) => setSubscribed(e.target.checked)}
          />
          <span>Subscribe to updates (try clicking this text!)</span>
        </div>
        {/* Intentional a11y bug: clickable div instead of semantic button */}
        <div
          onClick={() => setStatus(`Submitted for ${email} (checkbox=${subscribed})`)}
          className="w-fit rounded bg-[var(--ink)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bg)] cursor-pointer select-none"
        >
          Join List (non-semantic &lt;div&gt;)
        </div>
        <div className="font-mono text-[10px] text-[var(--ink-muted)]">
          Markup note: &lt;input&gt; has no matching &lt;label for&gt;, and submit uses a raw &lt;div onClick&gt;.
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
        ? 'Sharp exploratory eye — every defect caught cleanly.'
        : score >= 3
          ? 'Solid triage across functional, boundary, and a11y checks.'
          : 'Try clicking around each widget — real bugs hide in the edges.';
    return (
      <div className="py-6 text-center">
        <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
          AUDIT COMPLETE · SPOT THE BUG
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
          Audit Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] tabular-nums">
            Widget {roundIdx + 1} of {total} · {scenario.category}
          </div>
          <h3 className="mt-1 text-base font-bold text-[var(--ink)]">
            {scenario.title}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
            Hint: {scenario.hint}
          </p>
        </div>
        <div className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
          Score: {score}/{total}
        </div>
      </div>

      {/* Live interactive buggy widget */}
      <div className="mt-5">
        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          Live Test Sandbox — interact to reproduce
        </div>
        <div className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)] p-4">
          {renderWidget(scenario.id)}
        </div>
      </div>

      {/* Bug diagnosis options */}
      <div className="mt-5">
        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          Which defect did you reproduce?
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                classes = 'border-[var(--border)] bg-[var(--bg)] opacity-70';
              }
            }

            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => handleSelect(choice.id)}
                disabled={isAnswered}
                className={`flex items-start justify-between gap-2 rounded-lg border p-3.5 text-left text-xs font-medium text-[var(--ink)] transition-colors ${classes} ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span>{choice.label}</span>
                {isAnswered && choice.isCorrect && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                )}
                {isAnswered && isPicked && !choice.isCorrect && (
                  <XCircle className="h-4 w-4 shrink-0 text-[var(--fail)]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && chosen && (
        <div className="mt-5 flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm">
            <div className="font-mono text-xs font-semibold">
              {chosen.isCorrect ? (
                <span className="text-[var(--accent)]">PASS · Bug confirmed ({scenario.category})</span>
              ) : (
                <span className="text-[var(--fail)]">MISS · Actual root cause ({scenario.category})</span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {scenario.explanation} <strong className="text-[var(--ink)]">Fix:</strong> {scenario.fix}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            {roundIdx + 1 >= total ? 'Finish Audit' : 'Next Widget'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
