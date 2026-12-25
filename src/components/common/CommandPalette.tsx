import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  FolderGit2,
  Code2,
  GraduationCap,
  Award,
  Send,
  FileText,
  ExternalLink,
  Laptop,
  Mail,
} from 'lucide-react';
import { smoothScrollTo } from '../../utils/scroll';
import { siteConfig } from '../../config/siteConfig';
import { getMailtoUrl } from '../../config/contact';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle?: () => void;
}

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  action: () => void;
  category: 'Navigation' | 'Projects' | 'Links';
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onToggle }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (onToggle) {
          onToggle();
        } else if (isOpen) {
          onClose();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onToggle]);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      smoothScrollTo(id, 80);
    }, 120);
  };

  const commands: CommandItem[] = [
    {
      id: 'nav-about',
      title: 'About Ponmanivasahan',
      subtitle: 'Background, education at BIT, and what drives me',
      icon: <GraduationCap className="w-4 h-4 text-blue-500" />,
      action: () => scrollTo('about'),
      category: 'Navigation',
    },
    {
      id: 'nav-skills',
      title: 'Technical Skills Dashboard',
      subtitle: 'Languages, React, Node, MySQL, Flutter, and tooling',
      icon: <Code2 className="w-4 h-4 text-emerald-500" />,
      action: () => scrollTo('skills'),
      category: 'Navigation',
    },
    {
      id: 'nav-projects',
      title: 'Featured Projects Showcase',
      subtitle: 'Mosh Automation & TripZo Transportation Management',
      icon: <FolderGit2 className="w-4 h-4 text-indigo-500" />,
      action: () => scrollTo('projects'),
      category: 'Navigation',
    },
    {
      id: 'nav-mosh',
      title: 'Project: Mosh Automation',
      subtitle: 'Live industrial water-level and pump automation SaaS',
      icon: <FolderGit2 className="w-4 h-4 text-amber-500" />,
      action: () => scrollTo('projects'),
      category: 'Projects',
    },
    {
      id: 'nav-tripzo',
      title: 'Project: Tripzo Transport Management',
      subtitle: 'Fleet dispatch, OTP attendance, and driver workflows',
      icon: <FolderGit2 className="w-4 h-4 text-cyan-500" />,
      action: () => scrollTo('projects'),
      category: 'Projects',
    },
    {
      id: 'nav-journey',
      title: 'Developer Journey Timeline',
      subtitle: 'C++, Python, CCBP 4.0, DSA Rank 70, to Production SaaS',
      icon: <Award className="w-4 h-4 text-rose-500" />,
      action: () => scrollTo('journey'),
      category: 'Navigation',
    },
    {
      id: 'nav-certifications',
      title: 'Certifications & Accreditations',
      subtitle: 'NXTWAVE CCBP 4.0 Academy verified certificates & credentials',
      icon: <Award className="w-4 h-4 text-amber-500" />,
      action: () => scrollTo('achievements'),
      category: 'Navigation',
    },
    {
      id: 'nav-setup',
      title: 'Developer Setup & Principles',
      subtitle: 'MacBook Air, VS Code, Zsh, and engineering principles',
      icon: <Laptop className="w-4 h-4 text-sky-500" />,
      action: () => scrollTo('setup'),
      category: 'Navigation',
    },
    {
      id: 'nav-github',
      title: 'GitHub Repositories',
      subtitle: 'Live synced repositories and code contributions',
      icon: <ExternalLink className="w-4 h-4 text-slate-500" />,
      action: () => scrollTo('github'),
      category: 'Navigation',
    },
    {
      id: 'nav-resume',
      title: 'Download Resume PDF',
      subtitle: 'Download Ponmanivasahan T ATS-ready developer resume',
      icon: <FileText className="w-4 h-4 text-red-500" />,
      action: () => {
        onClose();
        const link = document.createElement('a');
        link.href = siteConfig.resume.downloadPath;
        link.download = siteConfig.resume.fileName;
        link.click();
      },
      category: 'Links',
    },
    {
      id: 'nav-contact',
      title: 'Contact Ponmanivasahan',
      subtitle: 'Send an inquiry or connection message via EmailJS',
      icon: <Send className="w-4 h-4 text-teal-500" />,
      action: () => scrollTo('contact'),
      category: 'Navigation',
    },
    {
      id: 'ext-github',
      title: 'Open GitHub Profile',
      subtitle: 'https://github.com/ponmanivasahan',
      icon: <ExternalLink className="w-4 h-4 text-slate-500" />,
      action: () => {
        window.open(siteConfig.social.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
      category: 'Links',
    },
    {
      id: 'ext-mosh',
      title: 'Visit Mosh Automation Live',
      subtitle: 'https://moshautomation.com',
      icon: <ExternalLink className="w-4 h-4 text-blue-500" />,
      action: () => {
        window.open('https://moshautomation.com', '_blank', 'noopener,noreferrer');
        onClose();
      },
      category: 'Links',
    },
    {
      id: 'ext-whatsapp',
      title: 'Chat on WhatsApp',
      subtitle: 'Open direct conversation with Ponmanivasahan (+91 6384862244)',
      icon: <ExternalLink className="w-4 h-4 text-emerald-500" />,
      action: () => {
        window.open(siteConfig.whatsapp.getLink(), '_blank', 'noopener,noreferrer');
        onClose();
      },
      category: 'Links',
    },
    {
      id: 'ext-email',
      title: 'Compose Email',
      subtitle: 'Open email client for vasupks01@gmail.com',
      icon: <Mail className="w-4 h-4 text-blue-500" />,
      action: () => {
        window.location.href = getMailtoUrl();
        onClose();
      },
      category: 'Links',
    },
  ];

  const filteredCommands = query
    ? commands.filter(
        (c) =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          c.category.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Palette Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
          >
            {/* Input Header */}
            <div className="flex items-center px-4 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search sections..."
                autoFocus
                className="w-full py-4 text-base bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-slate-800/50">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500">
                  No results found for &quot;{query}&quot;
                </div>
              ) : (
                filteredCommands.map((command) => (
                  <button
                    key={command.id}
                    onClick={command.action}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group font-bold"
                  >
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700 transition-colors">
                      {command.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {command.title}
                      </div>
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400 truncate">
                        {command.subtitle}
                      </div>
                    </div>
                    <span className="text-[10px] uppercase font-black text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                      {command.category}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span>Navigate with mouse or touch</span>
              <span className="font-mono bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                ESC to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
