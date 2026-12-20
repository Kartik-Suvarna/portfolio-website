import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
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
      className="section-rule mx-auto max-w-[1120px] px-5 pt-16 pb-12 sm:px-8 sm:pt-20"
    >
      <div className="surface-card rounded-xl p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              06 · Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Let&apos;s talk QA automation &amp; AI workflows.
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
              Open to conversations around SDET / QA Automation engineering, Playwright migrations, and practical agentic testing setups.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume PDF
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-sm lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {PROFILE.email}
              </span>
            </a>
            <a
              href={PROFILE.phoneHref}
              className="flex items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {PROFILE.phone}
              </span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                linkedin.com/{PROFILE.linkedinHandle}
              </span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                github.com/{PROFILE.githubHandle}
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-3 font-mono text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.domain}</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          E2E smoke-tested with Playwright in CI
        </span>
      </div>
    </footer>
  );
}
