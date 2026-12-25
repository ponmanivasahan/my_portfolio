import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, Sparkles } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import type { Project } from '../../types';
import { sanitizeUrl } from '../../utils/security';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails, index = 0 }) => {
  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
      case 'In Progress':
        return 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'Concept':
        return 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-400 border-purple-200 dark:border-purple-800';
      case 'Idea':
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800';
    }
  };

  const getStatusText = (status: Project['status']) => {
    switch (status) {
      case 'Completed':
        return 'Completed • Live';
      case 'In Progress':
        return 'In Progress';
      case 'Concept':
        return 'Concept / Prototype';
      case 'Idea':
        return 'Planned';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400/80 dark:hover:border-blue-500/70 shadow-sm hover:shadow-xl transition-all duration-300 font-bold"
    >
      <div>
        {/* Project Screenshot / Visual Preview Banner */}
        {project.image && (
          <div className="relative mb-4 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 aspect-[16/9] group/img">
            <img
              src={project.image}
              alt={`${project.title} screenshot preview`}
              loading="lazy"
              className="w-full h-full object-cover object-top transform group-hover/img:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
          </div>
        )}

        {/* Top bar: status and category */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                project.status
              )}`}
            >
              {getStatusText(project.status)}
            </span>
            {project.isFeatured && (
              <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Featured
              </span>
            )}
          </div>
          <span className="text-[10px] uppercase tracking-wider font-black text-slate-500">
            {project.category}
          </span>
        </div>

        {/* Title & subtitle */}
        <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1 mb-2.5">
          {project.subtitle}
        </p>

        {/* Short description */}
        <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed mb-3.5 line-clamp-3">
          {project.description}
        </p>

        {/* Metrics or Highlights if available */}
        {project.metrics && (
          <div className="grid grid-cols-2 gap-2 mb-3.5 p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            {project.metrics.map((m, i) => (
              <div key={i}>
                <div className="text-[9px] uppercase font-bold text-slate-500">{m.label}</div>
                <div className="text-xs font-black text-slate-800 dark:text-slate-200 truncate">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-slate-500">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <button
          onClick={() => onOpenDetails(project)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group/btn cursor-pointer"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </button>

        <div className="flex items-center gap-2">
          {sanitizeUrl(project.githubUrl) && (
            <a
              href={sanitizeUrl(project.githubUrl)!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              title="View Source on GitHub"
              className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
          {sanitizeUrl(project.liveUrl) && (
            <a
              href={sanitizeUrl(project.liveUrl)!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live website for ${project.title}`}
              title="Visit Live Platform"
              className="p-2 rounded-xl text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
