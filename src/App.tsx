import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ImpactStrip } from './components/ImpactStrip';
import { Experience } from './components/Experience';
import { FeaturedProject } from './components/FeaturedProject';
import { SkillsMatrix } from './components/SkillsMatrix';
import { QaLab } from './components/qa-lab/QaLab';
import { Education } from './components/Education';
import { ContactFooter } from './components/ContactFooter';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <ImpactStrip />
        <Experience />
        <FeaturedProject />
        <SkillsMatrix />
        <QaLab />
        <Education />
      </main>

      <ContactFooter />
    </div>
  );
}
