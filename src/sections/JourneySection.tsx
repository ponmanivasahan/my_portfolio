import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { journeyMilestones } from '../data/portfolioData';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="py-20 bg-slate-50/60 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Evolution"
          title="My Developer Journey"
          subtitle="From algorithmic problem solving and foundational programming to full-stack production deployments and intelligent systems."
        />

        <div className="relative max-w-4xl mx-auto mt-8">
          {/* Progressive Animated Vertical Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute left-4 sm:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-sky-400 opacity-60 rounded-full"
          />

          <div className="space-y-4">
            {journeyMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, x: isEven ? 30 : -30, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: (idx % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-2`}
                >
                  {/* Timeline Node Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: (idx % 2) * 0.1 + 0.08 }}
                    className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-600 dark:border-blue-400 flex items-center justify-center text-blue-600 dark:text-blue-400 z-10 font-bold shadow-sm"
                  >
                    {milestone.highlight ? (
                      <Award className="w-4 h-4 text-amber-500" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                  </motion.div>

                  {/* Content Card with Subtle Hover Lift */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className={`p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-sm transition-all font-bold ${
                        milestone.highlight
                          ? 'border-blue-300 dark:border-blue-700 ring-1 ring-blue-500/10'
                          : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          {milestone.period}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {milestone.category}
                        </span>
                      </div>

                      {milestone.highlight && (
                        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800 mb-2">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>{milestone.highlight}</span>
                        </div>
                      )}

                      <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-2">
                        {milestone.title}
                      </h3>

                      <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                        {milestone.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {milestone.skillsLearned.map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
