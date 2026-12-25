import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Smartphone, Database, Wrench, Cpu, Compass } from 'lucide-react';
import type { SkillItem } from '../../types';

interface SkillCardProps {
  skill: SkillItem;
  index?: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, index = 0 }) => {
  const getCategoryIcon = (category: SkillItem['category']) => {
    switch (category) {
      case 'programming':
        return <Code className="w-4 h-4 text-blue-500" />;
      case 'frontend':
        return <Compass className="w-4 h-4 text-cyan-500" />;
      case 'backend':
        return <Server className="w-4 h-4 text-emerald-500" />;
      case 'mobile':
        return <Smartphone className="w-4 h-4 text-purple-500" />;
      case 'database':
        return <Database className="w-4 h-4 text-amber-500" />;
      case 'tools':
        return <Wrench className="w-4 h-4 text-indigo-500" />;
      case 'concepts':
        return <Cpu className="w-4 h-4 text-rose-500" />;
    }
  };

  const getLevelBadge = (level?: SkillItem['level']) => {
    switch (level) {
      case 'Advanced':
        return 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Core':
        return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
      case 'Currently Learning':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      default:
        return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.35, delay: (index % 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 shadow-sm transition-all group font-bold"
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.15 }}
            className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 transition-transform"
          >
            {getCategoryIcon(skill.category)}
          </motion.div>
          <span className="text-sm font-black text-slate-900 dark:text-white">
            {skill.name}
          </span>
        </div>
        {skill.level && (
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getLevelBadge(
              skill.level
            )}`}
          >
            {skill.level}
          </span>
        )}
      </div>

      {skill.tags && (
        <div className="flex flex-wrap gap-2 mt-2">
          {skill.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
};
