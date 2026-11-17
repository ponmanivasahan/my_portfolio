import React from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { AchievementCard } from '../components/cards/AchievementCard';
import { achievementsData } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Credentials & Recognition"
          title="Achievements & Certifications"
          subtitle="Documented milestones, competitive rankings, and verified industry credentials achieved throughout my engineering development."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {achievementsData.map((item) => (
            <AchievementCard key={item.id} achievement={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
