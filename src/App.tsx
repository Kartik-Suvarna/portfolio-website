import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ToolMarquee } from './components/ToolMarquee';
import { AboutProof } from './components/AboutProof';
import { CaseStudies } from './components/CaseStudies';
import { AgentWorkbench } from './components/AgentWorkbench';
import { QaLab } from './components/qa-lab/QaLab';
import { TechStack } from './components/TechStack';
import { Education } from './components/Education';
import { ContactFooter } from './components/ContactFooter';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--btn-primary-bg)] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--btn-primary-ink)]"
        >
          Skip to content
        </a>

        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <ToolMarquee />
          <AboutProof />
          <CaseStudies />
          <AgentWorkbench />
          <QaLab />
          <TechStack />
          <Education />
        </main>

        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
