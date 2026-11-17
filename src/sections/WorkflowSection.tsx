import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { workflowSteps } from '../data/portfolioData';
import {
  Search,
  Layers,
  Palette,
  Code2,
  Database,
  CheckCircle2,
  Wrench,
  Rocket,
  TrendingUp,
} from 'lucide-react';

export const WorkflowSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="workflow" className="py-20 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Engineering Lifecycle"
          title="My Development Workflow"
          subtitle="A disciplined, step-by-step engineering methodology ensuring robust code quality, responsive interfaces, and reliable deployments."
        />

        {/* 9 Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {workflowSteps.map((step) => {
            const isSelected = activeStep === step.step;

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: step.step * 0.04 }}
                onClick={() => setActiveStep(step.step)}
                className={`cursor-pointer p-6 rounded-3xl transition-all duration-200 border font-bold ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 border-blue-500 ring-2 ring-blue-500/20'
                    : 'bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={`p-2.5 rounded-2xl ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {getStepIcon(step.icon)}
                  </div>
                  <span className="text-xs font-mono font-black text-slate-500">
                    Step {String(step.step).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {step.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  {step.details.map((detail, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-400"
                    >
                      <span className="w-1 h-1 rounded-full bg-blue-500" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
