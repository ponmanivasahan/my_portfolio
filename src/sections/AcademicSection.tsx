import React from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { AcademicCard } from '../components/cards/AcademicCard';
import { academicProjectsData } from '../data/portfolioData';
import { BookOpen } from 'lucide-react';

export const AcademicSection: React.FC = () => {
  return (
    <section id="academic" className="py-20 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Foundations & Algorithms"
          title="Academic Projects & Technical Practice"
          subtitle="Fundamental computer science implementations, algorithm analysis, data structures, and practical software exercises built during academic studies and coursework."
        />

        <div className="mb-4 p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 flex items-center gap-2 text-xs sm:text-sm font-bold text-blue-900 dark:text-blue-300">
          <BookOpen className="w-5 h-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <span>
            These projects represent academic problem solving, algorithm design, and core programming practice implemented to master low-level memory and algorithmic complexities.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {academicProjectsData.map((project) => (
            <AcademicCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
