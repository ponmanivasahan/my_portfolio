import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProjectDetailModal } from '../components/cards/ProjectDetailModal';
import { projectsData } from '../data/portfolioData';
import type { Project, ProjectCategory } from '../types';
import { LayoutGrid, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  // The 4 prominent featured projects requested
  const featuredProjectIds = ['mosh-automation', 'tripzo-tms', 'ai-telecaller', 'academic-projects'];
  const featuredProjects = featuredProjectIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter((p): p is Project => p !== undefined);

  const filterTabs: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack & Production' },
    { id: 'mobile', label: 'Mobile & Flutter' },
    { id: 'ai', label: 'AI & Speech' },
    { id: 'academic', label: 'Academic & Algorithms' },
    { id: 'concept', label: 'Concepts & Identity' },
  ];

  const displayedProjects = !showAllProjects
    ? featuredProjects
    : selectedCategory === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Featured Portfolio"
          title="Featured Projects"
          subtitle="Real-world production platforms, enterprise mobile solutions, and core systems architectures engineered with modern standards."
        />

        {/* View Mode Toggle Bar if user wants to filter or browse all */}
        {showAllProjects && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-8"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>
        )}

        {/* Projects Grid: 1 col on mobile, 2 cols on tablet/desktop for featured prominent view */}
        <motion.div
          layout
          className={`grid grid-cols-1 ${
            showAllProjects ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
          } gap-4 max-w-6xl mx-auto`}
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                index={idx}
                project={project}
                onOpenDetails={(p) => setActiveProjectModal(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects / Show Featured Toggle Button */}
        <div className="mt-12 text-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setShowAllProjects(!showAllProjects);
              if (showAllProjects) {
                setSelectedCategory('all');
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-black text-white bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-500/10 transition-all cursor-pointer"
          >
            {showAllProjects ? (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Show Featured Projects Only</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <LayoutGrid className="w-4 h-4" />
                <span>View All Projects ({projectsData.length})</span>
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Dedicated Project Detail Modal */}
      <ProjectDetailModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
      />
    </section>
  );
};
