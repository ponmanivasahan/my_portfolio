import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { LoadingScreen } from './components/common/LoadingScreen';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ScrollProgress } from './components/common/ScrollProgress';
import { BackToTop } from './components/common/BackToTop';
import { FloatingWhatsAppButton } from './components/common/FloatingWhatsAppButton';
import { CommandPalette } from './components/common/CommandPalette';
import { TechMarquee } from './components/common/TechMarquee';

import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { JourneySection } from './sections/JourneySection';
import { AchievementsSection } from './sections/AchievementsSection';
import { EducationSection } from './sections/EducationSection';
import { SetupSection } from './sections/SetupSection';
import { ContactSection } from './sections/ContactSection';

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Global keyboard shortcut: Cmd+K (Mac) / Ctrl+K (Windows/Linux)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-teal-500/20 selection:text-teal-400 transition-colors duration-300 relative overflow-x-hidden">
      {/* Living Ambient Background Orbs that float softly across all scroll positions */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -30, 30, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 40, -30, 0],
            scale: [1, 0.95, 1.15, 1],
          }}
          transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[140px]"
        />
        <motion.div
          animate={{
            x: [0, 30, -40, 0],
            y: [0, -35, 25, 0],
            scale: [1, 1.1, 0.92, 1],
          }}
          transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }}
          className="absolute bottom-1/4 -left-40 w-[550px] h-[550px] rounded-full bg-indigo-600/10 blur-[135px]"
        />
      </div>

      {/* Initial Page Loading Experience */}
      <LoadingScreen onComplete={() => setIsLoaded(true)} />

      {/* Top Scroll Reading Progress */}
      <ScrollProgress />

      {/* Global Navigation Bar */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        openCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Main Content Sections (Strict Homepage Priority) */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <HeroSection isLoaded={isLoaded} />

        {/* 2. Featured Projects (Immediately after Hero) */}
        <ProjectsSection />

        {/* 3. About Me */}
        <AboutSection />

        {/* 4. Technical Skills */}
        <SkillsSection />

        {/* 5. Experience and Developer Journey */}
        <JourneySection />

        {/* 6. Achievements */}
        <AchievementsSection />

        {/* 7. Education */}
        <EducationSection />

        {/* 8. Developer Workspace */}
        <SetupSection />

        {/* 9. Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive Controls */}
      <BackToTop />
      <FloatingWhatsAppButton />

      {/* Fixed Bottom Auto-Scrolling Tech Stack Marquee */}
      {isLoaded && <TechMarquee />}

      {/* Global Cmd+K / Ctrl+K Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onToggle={() => setIsCommandPaletteOpen((prev) => !prev)}
      />
    </div>
  );
}

export default App;
