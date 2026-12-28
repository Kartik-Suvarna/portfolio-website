import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
              Get in touch
            </h2>
            <p className="mt-4 max-w-[50ch] text-base leading-[1.65] text-[var(--ink-secondary)]">
              Open to conversations about SDET and QA automation roles, Playwright migrations, and practical agentic testing workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-primary inline-flex h-11 items-center rounded-lg px-5 text-sm font-medium"
              >
                Send an email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary inline-flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex h-11 items-center gap-2 px-3 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
              >
                <Download className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
                Resume PDF
              </a>
            </div>
          </div>

          <dl className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] lg:col-span-5">
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="text-[var(--ink-muted)]">Email</dt>
              <dd>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  {PROFILE.email}
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="text-[var(--ink-muted)]">Phone</dt>
              <dd>
                <a
                  href={PROFILE.phoneHref}
                  className="font-mono text-xs text-[var(--ink)] tabular-nums transition-colors hover:text-[var(--accent)]"
                >
                  {PROFILE.phone}
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="text-[var(--ink-muted)]">LinkedIn</dt>
              <dd>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  {PROFILE.linkedinHandle}
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="text-[var(--ink-muted)]">GitHub</dt>
              <dd>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  {PROFILE.githubHandle}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <span>{PROFILE.name} · {PROFILE.domain}</span>
          <span>Deployed via GitHub Actions and Playwright smoke tests</span>
        </div>
      </div>
    </footer>
  );
}
