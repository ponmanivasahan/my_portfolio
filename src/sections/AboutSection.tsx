import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Database,
  Compass,
  Sparkles,
  Layers,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';

export const AboutSection: React.FC = () => {
  const whatDrivesMe = [
    {
      title: 'Building Practical Solutions',
      description:
        'I am motivated by creating software that addresses real human and commercial friction, like automated water management and fleet transit operations.',
      icon: <CheckCircle2 className="w-5 h-5 text-blue-500" />,
    },
    {
      title: 'Learning New Technologies',
      description:
        'Continuously expanding my capabilities from C++ and Python fundamentals into React, TypeScript, Flutter, Node.js, and AI voice pipelines.',
      icon: <Lightbulb className="w-5 h-5 text-amber-500" />,
    },
    {
      title: 'Improving Existing Applications',
      description:
        'Refactoring codebases for speed, optimizing relational database schemas, and modernizing user workflows with responsive interfaces.',
      icon: <Layers className="w-5 h-5 text-emerald-500" />,
    },
    {
      title: 'Exploring Software Architecture',
      description:
        'Understanding how frontend components, REST APIs, databases, authentication, and payment gateways operate harmoniously at scale.',
      icon: <Database className="w-5 h-5 text-indigo-500" />,
    },
    {
      title: 'Turning Ideas Into Working Products',
      description:
        'Bridging the gap between conceptual requirements and fully deployed, functional applications available to actual users on the web.',
      icon: <Sparkles className="w-5 h-5 text-rose-500" />,
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/60 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Me"
          title="Developer Story & Vision"
          subtitle="A passionate B.Tech student and full-stack software developer turning complex problems into clean, reliable, and user-centric applications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-start">
          {/* Main Story Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 font-bold">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <span>My Developer Journey</span>
              </h3>

              <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
                I am a B.Tech student at{' '}
                <strong className="text-slate-900 dark:text-white font-black">
                  Bannari Amman Institute of Technology
                </strong>{' '}
                with a strong academic foundation (8.0 CGPA) and a dedicated passion for modern software engineering. My technical journey began with algorithmic problem-solving in C++ and Python, which laid the bedrock for understanding time complexities, memory models, and clean program design.
              </p>

              <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
                As I expanded into full-stack development through intensive training with the{' '}
                <strong className="text-slate-900 dark:text-white font-black">
                  NxtWave CCBP 4.0 program
                </strong>
                —where I achieved the{' '}
                <span className="text-blue-600 dark:text-blue-400 font-black">
                  70th rank in Data Structures & Algorithms
                </span>
                —I transitioned from theoretical coding into designing production applications.
              </p>

              <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
                This drive led directly to architecting and deploying{' '}
                <a
                  href="https://moshautomation.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-black text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Mosh Automation
                </a>
                , a full-stack platform featuring customer authentication, product management, dynamic estimation, automated PDF invoice generation, and Razorpay payment integration. Currently, I am also developing Tripzo, a mobile transportation management system built with Flutter and Node.js.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-center font-bold">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400">
                    8.0
                  </div>
                  <div className="text-[11px] font-bold text-slate-500">B.Tech CGPA</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    #70
                  </div>
                  <div className="text-[11px] font-bold text-slate-500">DSA Rank CCBP</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-indigo-400">
                    30+
                  </div>
                  <div className="text-[11px] font-bold text-slate-500">GitHub Repos</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div className="text-xl sm:text-2xl font-black text-rose-600 dark:text-rose-400">
                    100%
                  </div>
                  <div className="text-[11px] font-bold text-slate-500">Verified Work</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* What Drives Me */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-2 font-bold"
          >
            <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-bold">
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>What Drives Me</span>
              </h3>

              <div className="space-y-2">
                {whatDrivesMe.map((item, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-start gap-2 hover:border-slate-200 dark:hover:border-slate-700 transition-colors font-bold"
                  >
                    <div className="p-1.5 rounded-xl bg-white dark:bg-slate-900 shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h4>
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
