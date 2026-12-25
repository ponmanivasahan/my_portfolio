import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, MapPin, CheckCircle, School } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { AnimatedCounter } from '../components/common/AnimatedCounter';
import { academicRecords } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const getTimelineIcon = (levelBadge: string) => {
    switch (levelBadge) {
      case 'B.Tech':
        return <GraduationCap className="w-5 h-5 text-white" />;
      case '12th Standard':
        return <School className="w-5 h-5 text-white" />;
      case '10th Standard':
        return <BookOpen className="w-5 h-5 text-white" />;
      default:
        return <Award className="w-5 h-5 text-white" />;
    }
  };

  const getNodeColor = (levelBadge: string) => {
    switch (levelBadge) {
      case 'B.Tech':
        return 'bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-950/60';
      case '12th Standard':
        return 'bg-indigo-600 ring-4 ring-indigo-100 dark:ring-indigo-950/60';
      case '10th Standard':
        return 'bg-emerald-600 ring-4 ring-emerald-100 dark:ring-emerald-950/60';
      default:
        return 'bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-950/60';
    }
  };

  return (
    <section id="education" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Academic Background"
          title="Education & Academic Journey"
          subtitle="A comprehensive record of my academic milestones, technical foundations, and engineering qualifications."
        />

        {/* Vertical Academic Timeline */}
        <div className="max-w-4xl mx-auto relative pl-8 sm:pl-12 space-y-8 font-bold">
          {/* Animated Progressive Timeline Line */}
          <motion.div
            initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute left-0 top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-600 to-emerald-500 rounded-full"
          />

          {academicRecords.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -28, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Timeline Milestone Node */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35, delay: (index % 3) * 0.1 + 0.08 }}
                className={`absolute -left-[20px] sm:-left-[22px] top-6 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full ${getNodeColor(
                  item.levelBadge
                )}`}
              >
                {getTimelineIcon(item.levelBadge)}
              </motion.div>

              {/* Academic Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-bold space-y-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50">
                        {item.levelBadge}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {item.level}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                      {item.institution}
                    </h3>

                    <p className="text-sm sm:text-base font-bold text-blue-600 dark:text-blue-400">
                      {item.degree} {item.field ? `— ${item.field}` : ''}
                    </p>

                    {item.location && (
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 pt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{item.location}</span>
                        {item.period && <span>• {item.period}</span>}
                      </div>
                    )}
                  </div>

                  {/* Highlighted Score Callout with Live Count-up Animation */}
                  <div className="bg-slate-50 dark:bg-slate-800/80 p-3 sm:px-5 sm:py-3 rounded-2xl border border-slate-100 dark:border-slate-800 font-bold self-start sm:self-center shrink-0 min-w-[140px] text-left sm:text-right">
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      {item.scoreLabel}
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400">
                      {item.id === 'btech' ? (
                        <AnimatedCounter value={8.06} decimals={2} suffix=" / 10.0" />
                      ) : item.id === '12th-standard' ? (
                        <AnimatedCounter value={573} suffix=" / 600" />
                      ) : (
                        <AnimatedCounter value={404} suffix=" / 500" />
                      )}
                    </div>
                    {item.percentage && (
                      <div className="inline-block mt-1 px-2 py-0.5 rounded-lg text-xs font-black bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
                        <AnimatedCounter
                          value={parseFloat(item.percentage)}
                          decimals={1}
                          suffix="% Aggregate"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                {item.description && (
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                )}

                {/* Coursework & Achievements for B.Tech */}
                {item.coursework && item.coursework.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>Core Computer Science Curriculum</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {item.coursework.map((course, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>{course}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.achievements && item.achievements.length > 0 && (
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                          <Award className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>Academic & Campus Highlights</span>
                        </h4>
                        <ul className="space-y-1.5">
                          {item.achievements.map((ach, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300"
                            >
                              <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Highlights for 12th & 10th Standard */}
                {(!item.coursework || item.coursework.length === 0) &&
                  item.achievements &&
                  item.achievements.length > 0 && (
                    <div className="pt-1">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {item.achievements.map((ach, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
