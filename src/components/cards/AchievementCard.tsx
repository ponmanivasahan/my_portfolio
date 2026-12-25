import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import type { Achievement } from '../../types';
import { sanitizeUrl } from '../../utils/security';

interface AchievementCardProps {
  achievement: Achievement;
  index?: number;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between font-bold"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60"
          >
            <Award className="w-5 h-5" />
          </motion.div>
          {achievement.badgeText && (
            <motion.span
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 + 0.15 }}
              className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60"
            >
              {achievement.badgeText}
            </motion.span>
          )}
        </div>

        <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
          {achievement.title}
        </h3>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
          <span>{achievement.issuer}</span>
          <span>•</span>
          <span>{achievement.date}</span>
        </div>

        <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
          {achievement.description}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-2 font-bold">
          <CheckCircle className="w-3.5 h-3.5" />
          Verified Credential
        </span>

        {sanitizeUrl(achievement.verificationUrl) && (
          <a
            href={sanitizeUrl(achievement.verificationUrl)!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span>View Link</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
};
