import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { EASE_UI } from './MotionPrimitives';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#lab', label: 'Lab' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--border)] backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)' }}
    >
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          className="text-[15px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-colors duration-150 ease-ui hover:text-[var(--ink-secondary)]"
        >
          {PROFILE.name}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal text-[var(--ink-secondary)] transition-colors duration-150 ease-ui hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}

          <span className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />

          <a
            href={PROFILE.resumeUrl}
            download
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-strong)] px-3.5 text-sm font-medium text-[var(--ink)] transition-colors duration-150 ease-ui hover:bg-[var(--surface-subtle)]"
          >
            <Download className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
            Resume
          </a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-secondary)] transition-colors duration-150 ease-ui hover:border-[var(--border-strong)] hover:text-[var(--ink)] cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </motion.button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-secondary)]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink)]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] origin-left bg-[var(--accent)]"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_UI }}
            aria-label="Mobile navigation"
            className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-10 items-center rounded-lg px-2 text-sm text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                download
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-[var(--border-strong)] px-3.5 text-sm font-medium text-[var(--ink)]"
              >
                <Download className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
                Resume PDF
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
