import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { CertificateCard } from '../components/cards/CertificateCard';
import { CertificateModal } from '../components/cards/CertificateModal';
import { AchievementCard } from '../components/cards/AchievementCard';
import { certificationsData, type Certification } from '../data/certifications';
import { achievementsData } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<Certification | null>(null);

  return (
    <section id="achievements" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Verified Credentials"
          title="Certifications & Accreditations"
          subtitle="Official industry certifications from NXTWAVE CCBP 4.0 Academy backed by verifiable IDs, digital records, and downloadable original PDF documents."
        />

        {/* 4 Official CCBP Academy Certifications (2x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto mb-12">
          {certificationsData.map((cert, idx) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              index={idx}
              onView={(c) => setSelectedCertificate(c)}
            />
          ))}
        </div>

        {/* Key Honors & Competitive Milestones */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Competitive Milestones & Production Recognitions
              </h3>
              <p className="text-xs text-slate-500 font-bold">
                Competitive rankings, learning milestones, and commercial deployment achievements
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {achievementsData.map((item, idx) => (
              <AchievementCard key={item.id} achievement={item} index={idx} />
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Full-Size Preview Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
};
