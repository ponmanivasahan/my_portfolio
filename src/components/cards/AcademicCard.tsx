import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import type { AcademicProject } from '../../types';
import { sanitizeUrl } from '../../utils/security';

interface AcademicCardProps {
  project: AcademicProject;
}

export const AcademicCard: React.FC<AcademicCardProps> = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all font-bold"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {project.topic}
          </span>
          <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
            {project.language}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-1 mb-2">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Complexity badge if available */}
        {project.complexity && (
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 px-2.5 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800 mb-3">
            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="truncate">{project.complexity}</span>
          </div>
        )}

        {/* Concepts used */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.conceptsUsed.map((concept) => (
            <span
              key={concept}
              className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              {concept}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-500 font-bold italic">Academic & Practice Code</span>
        {sanitizeUrl(project.githubUrl) && (
          <a
            href={sanitizeUrl(project.githubUrl)!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>View Code</span>
          </a>
        )}
      </div>
    </motion.div>
  );
};
