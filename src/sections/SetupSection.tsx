import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { developerSetup, workingPrinciples } from '../data/portfolioData';
import { Laptop, Code, Layout, Sparkles, ShieldCheck, BookOpen, Compass } from 'lucide-react';

export const SetupSection: React.FC = () => {
  const getPrincipleIcon = (name: string) => {
    switch (name) {
      case 'Code':
        return <Code className="w-5 h-5 text-blue-500" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-indigo-500" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-rose-500" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-sky-500" />;
      default:
        return <Code className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <section id="setup" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Workspace & Philosophy"
          title="Developer Setup & Working Principles"
          subtitle="My daily engineering workstation, productivity tools, and the guiding engineering principles that direct my architectural decisions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2">
          {/* Workstation & Setup */}
          <div className="lg:col-span-5 space-y-2">
            <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Laptop className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>My Developer Setup</span>
            </h3>

            <div className="space-y-2">
              {developerSetup.map((category, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-sm transition-all font-bold"
                >
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
                    {category.category}
                  </h4>
                  <div className="space-y-2">
                    {category.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-black text-slate-900 dark:text-slate-100">
                            {item.name}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Working Principles */}
          <div className="lg:col-span-7 space-y-2">
            <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>My Working Principles</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {workingPrinciples.map((principle, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-sm transition-all flex flex-col justify-between font-bold"
                >
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 6 }}
                      className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 w-fit mb-3 transition-transform"
                    >
                      {getPrincipleIcon(principle.icon)}
                    </motion.div>
                    <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white mb-2">
                      {principle.title}
                    </h4>
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
