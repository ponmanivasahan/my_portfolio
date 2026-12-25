import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUp, Code2, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from './Icons';
import { siteConfig } from '../../config/siteConfig';
import { contactConfig, getWhatsAppUrl, getMailtoUrl } from '../../config/contact';
import { smoothScrollTo } from '../../utils/scroll';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Journey', href: '#journey', id: 'journey' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Workspace', href: '#setup', id: 'setup' },
    { name: 'Contact Form', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    smoothScrollTo(id, 80);
  };

  const autoRotate = (duration: number = 7) => ({
    animate: { rotate: 360 },
    transition: {
      repeat: Infinity,
      duration,
      ease: 'linear' as const,
    },
  });

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-2">
            <div className="flex items-center gap-2">
              <motion.div
                {...autoRotate(12)}
                whileHover={{ scale: 1.1 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-black text-sm tracking-wider cursor-pointer origin-center"
              >
                {siteConfig.personal.initials}
              </motion.div>
              <span className="text-lg font-black text-slate-900 dark:text-white">
                {siteConfig.personal.name}
              </span>
            </div>
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300 max-w-md leading-relaxed">
              &quot;{siteConfig.personal.tagline}&quot;
            </p>
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 max-w-md">
              Undergraduate at {siteConfig.personal.education}. Focused on full-stack architecture, clean code standards, and production-ready digital applications.
            </p>

            {/* Social Icons Strip */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 transition-colors group"
              >
                <motion.div
                  {...autoRotate(8)}
                  whileHover={{ scale: 1.25 }}
                  className="flex items-center justify-center origin-center"
                >
                  <GithubIcon className="w-4 h-4" />
                </motion.div>
              </a>

              <a
                href={contactConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 transition-colors group"
              >
                <motion.div
                  {...autoRotate(9)}
                  whileHover={{ scale: 1.25 }}
                  className="flex items-center justify-center origin-center"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </motion.div>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat directly on WhatsApp"
                title="Chat directly on WhatsApp"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-400 transition-colors group"
              >
                <motion.div
                  {...autoRotate(8.5)}
                  whileHover={{ scale: 1.25 }}
                  className="flex items-center justify-center origin-center"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                </motion.div>
              </a>

              <a
                href={getMailtoUrl()}
                aria-label="Send email to vasupks01@gmail.com"
                title="Send email to vasupks01@gmail.com"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 transition-colors group"
              >
                <motion.div
                  {...autoRotate(7.5)}
                  whileHover={{ scale: 1.25 }}
                  className="flex items-center justify-center origin-center"
                >
                  <Mail className="w-4 h-4" />
                </motion.div>
              </a>

              <a
                href="https://moshautomation.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Mosh Automation project"
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 transition-colors group"
              >
                <motion.div
                  {...autoRotate(10)}
                  whileHover={{ scale: 1.25 }}
                  className="flex items-center justify-center origin-center"
                >
                  <Globe className="w-4 h-4" />
                </motion.div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white mb-2">
              Explore Portfolio
            </h3>
            <ul className="space-y-1 text-sm font-bold">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <button
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left cursor-pointer font-bold"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Additional Sections */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white mb-2">
              Work & Credentials
            </h3>
            <ul className="space-y-1 text-sm font-bold">
              {navLinks.slice(4).map((link) => (
                <li key={link.name}>
                  <button
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left cursor-pointer font-bold"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.resume.downloadPath}
                  download={siteConfig.resume.fileName}
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:underline pt-1 group"
                >
                  <motion.div
                    {...autoRotate(6)}
                    className="flex items-center justify-center origin-center"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                  </motion.div>
                  <span>Download Resume PDF</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 pb-10 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-bold text-slate-600 dark:text-slate-400">
          <p className="flex items-center gap-2 font-bold">
            Built with React 19, TypeScript, Vite & Tailwind CSS by{' '}
            <span className="font-black text-slate-800 dark:text-slate-200">
              {siteConfig.personal.name}
            </span>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group cursor-pointer font-bold"
          >
            <span>Back to top</span>
            <motion.div
              {...autoRotate(5)}
              className="flex items-center justify-center origin-center"
            >
              <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            </motion.div>
          </button>
        </div>
      </div>
    </motion.footer>
  );
};
