import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1160px] px-6 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="hero-enter lg:col-span-7">
          <h1 className="text-4xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink)] sm:text-5xl lg:text-[64px]">
            {PROFILE.name}
          </h1>

          <p className="mt-4 text-lg font-normal text-[var(--ink-secondary)] sm:text-xl">
            {PROFILE.title} in {PROFILE.location}
          </p>

          <p className="mt-6 max-w-[54ch] text-base leading-[1.65] text-[var(--ink-secondary)] sm:text-[17px]">
            {PROFILE.heroSummary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="btn-primary inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium"
            >
              See selected work
            </a>
            <a
              href="#qa-lab"
              className="btn-secondary inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium"
            >
              Open QA Lab
            </a>
          </div>
        </div>

        {/* Seamless portrait matched to cool neutral ground */}
        <div className="hero-enter-delay lg:col-span-5">
          <figure className="mx-auto max-w-[340px] lg:ml-auto lg:mr-0 lg:max-w-[380px]">
            <div className="overflow-hidden rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border)]">
              <picture>
                <source srcSet="/images/profile.webp" type="image/webp" />
                <img
                  src="/images/profile.jpg"
                  alt="Portrait of Kartik Suvarna, QA Automation Engineer and SDET"
                  width={640}
                  height={880}
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
              </picture>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
