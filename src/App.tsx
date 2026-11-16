import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ScrollProgress } from './components/common/ScrollProgress';
import { BackToTop } from './components/common/BackToTop';
import { CommandPalette } from './components/common/CommandPalette';

import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AcademicSection } from './sections/AcademicSection';
import { JourneySection } from './sections/JourneySection';
import { AchievementsSection } from './sections/AchievementsSection';
import { EducationSection } from './sections/EducationSection';
import { WorkflowSection } from './sections/WorkflowSection';
import { SetupSection } from './sections/SetupSection';
import { LearningSection } from './sections/LearningSection';
import { GitHubSection } from './sections/GitHubSection';
import { ResumeSection } from './sections/ResumeSection';
import { ContactSection } from './sections/ContactSection';

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500/20 selection:text-blue-600 transition-colors duration-300">
      {/* Top Scroll Reading Progress */}
      <ScrollProgress />

      {/* Global Navigation Bar */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        openCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <AcademicSection />
        <JourneySection />
        <AchievementsSection />
        <EducationSection />
        <WorkflowSection />
        <SetupSection />
        <LearningSection />
        <GitHubSection />
        <ResumeSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Global Cmd+K / Ctrl+K Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />
    </div>
  );
}

export default App;
