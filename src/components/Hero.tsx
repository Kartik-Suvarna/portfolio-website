import { ArrowDownRight, Download, Gamepad2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1120px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{PROFILE.title}</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <span>Mumbai, IN</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-[var(--ink-secondary)] sm:text-[1.15rem]">
            {PROFILE.heroSummary}
          </p>

          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-muted)]">
            Playwright &amp; AI Automation SME at Capgemini&apos;s Automation COE — shipping resilient web, mobile, and API suites with measurable CI impact.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              View Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#qa-lab"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              Play QA Lab
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume PDF
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[var(--ink-secondary)]">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs">{PROFILE.githubHandle}</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs">{PROFILE.linkedinHandle}</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs">{PROFILE.email}</span>
            </a>
          </div>
        </div>

        {/* Corporate portrait */}
        <div className="lg:col-span-4">
          <figure className="mx-auto max-w-[300px] lg:ml-auto lg:mr-0">
            <div className="surface-card overflow-hidden rounded-xl p-1.5">
              <picture>
                <source srcSet="/images/profile.webp" type="image/webp" />
                <img
                  src="/images/profile.jpg"
                  alt="Portrait of Kartik Suvarna, QA Automation Engineer and SDET"
                  width={640}
                  height={880}
                  className="aspect-[3/4] w-full rounded-lg object-cover object-top"
                  loading="eager"
                />
              </picture>
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-[var(--ink-muted)]">
              <span>{PROFILE.availability}</span>
              <span className="text-[var(--accent)] font-semibold">PASS</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
