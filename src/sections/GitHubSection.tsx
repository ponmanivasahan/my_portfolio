import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { useGitHub } from '../hooks/useGitHub';
import { ExternalLink, Star, GitFork, RefreshCw, AlertCircle } from 'lucide-react';
import { GithubIcon } from '../components/common/Icons';
import { siteConfig } from '../config/siteConfig';
import { sanitizeUrl } from '../utils/security';

export const GitHubSection: React.FC = () => {
  const { repos, loading, error, repoCount } = useGitHub('ponmanivasahan');

  const getLanguageColor = (lang: string | null) => {
    switch (lang) {
      case 'JavaScript':
        return 'bg-amber-400';
      case 'TypeScript':
        return 'bg-blue-500';
      case 'Python':
        return 'bg-emerald-500';
      case 'C++':
        return 'bg-rose-500';
      case 'Java':
        return 'bg-orange-500';
      case 'HTML':
        return 'bg-red-500';
      case 'CSS':
        return 'bg-purple-500';
      default:
        return 'bg-slate-400';
    }
  };

  return (
    <section id="github" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Live Code Repositories"
          title="GitHub Activity & Repositories"
          subtitle="Real-time public repositories synchronized directly with the official GitHub API—reflecting actual commit activity and open-source code."
        />

        {/* Profile Info Strip */}
        <div className="mb-6 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 font-bold">
          <div className="flex items-center gap-2">
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white">
              <GithubIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  @ponmanivasahan
                </h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                  {repoCount} Public Repositories
                </span>
              </div>
              <p className="text-xs font-bold text-slate-500 mt-0.5">
                Official GitHub API Integration • Automated Rate-Limit Fallback Safe
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-black dark:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              GitHub API rate-limit reached for unauthenticated client. Displaying verified local repository snapshot so browsing continues without disruption.
            </span>
          </div>
        )}

        {/* Repositories Grid */}
        {loading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-2 font-bold">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-600" />
            <p className="text-sm font-bold text-slate-500">Synchronizing repositories from GitHub...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {repos.map((repo) => (
              <motion.div
                key={repo.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group font-bold"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-sm font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                      {repo.name}
                    </span>
                    <a
                      href={sanitizeUrl(repo.html_url) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed mb-4 line-clamp-2">
                    {repo.description || 'Public software engineering repository and source code.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${getLanguageColor(repo.language)}`}
                    />
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {repo.language || 'Code'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
                    <span className="flex items-center gap-2">
                      <Star className="w-3 h-3 text-slate-400" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-2">
                      <GitFork className="w-3 h-3 text-slate-400" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
