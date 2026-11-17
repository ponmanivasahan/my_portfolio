import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, MapPin, CheckCircle } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { educationData } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Academic Background"
          title="Education & Coursework"
          subtitle="Rigorous engineering curriculum providing solid foundations in systems architecture, algorithms, and applied software engineering."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto p-7 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-bold"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-start gap-2">
              <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {educationData.institution}
                </h3>
                <p className="text-sm font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                  {educationData.degree} — {educationData.field}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{educationData.location}</span>
                  <span>•</span>
                  <span>{educationData.period}</span>
                </div>
              </div>
            </div>

            {/* CGPA Badge */}
            <div className="sm:text-right bg-slate-50 dark:bg-slate-800/80 p-3 sm:px-5 sm:py-3 rounded-2xl border border-slate-100 dark:border-slate-800 self-start sm:self-center font-bold">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Cumulative CGPA
              </div>
              <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
                {educationData.cgpa}
              </div>
            </div>
          </div>

          {/* Overview */}
          <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 leading-relaxed py-4">
            {educationData.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
            {/* Relevant Coursework */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <span>Core Computer Science Curriculum</span>
              </h4>
              <ul className="space-y-1.5">
                {educationData.coursework.map((course, idx) => (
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

            {/* Academic Highlights */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Academic & Campus Highlights</span>
              </h4>
              <ul className="space-y-1.5">
                {educationData.achievements.map((ach, idx) => (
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};
