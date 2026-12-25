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
  ExternalLink,
  Code2,
} from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { AnimatedCounter } from '../components/common/AnimatedCounter';
import profileImg from '../assets/profile.png';
import { siteConfig } from '../config/siteConfig';

export const AboutSection: React.FC = () => {
  const whatDrivesMe = [
    {
      title: 'Building Practical Solutions',
      description:
        'I am motivated by creating software that addresses real human and commercial friction, like automated water management and fleet transit operations.',
      icon: <CheckCircle2 className="w-5 h-5 text-teal-400" />,
      color: 'from-teal-500/20 to-teal-500/5',
      border: 'hover:border-teal-500/50',
    },
    {
      title: 'Learning New Technologies',
      description:
        'Continuously expanding my capabilities from C++ and Python fundamentals into React, TypeScript, Flutter, Node.js, and AI voice pipelines.',
      icon: <Lightbulb className="w-5 h-5 text-amber-400" />,
      color: 'from-amber-500/20 to-amber-500/5',
      border: 'hover:border-amber-500/50',
    },
    {
      title: 'Improving Existing Applications',
      description:
        'Refactoring codebases for speed, optimizing relational database schemas, and modernizing user workflows with responsive interfaces.',
      icon: <Layers className="w-5 h-5 text-emerald-400" />,
      color: 'from-emerald-500/20 to-emerald-500/5',
      border: 'hover:border-emerald-500/50',
    },
    {
      title: 'Exploring Software Architecture',
      description:
        'Understanding how frontend components, REST APIs, databases, authentication, and payment gateways operate harmoniously at scale.',
      icon: <Database className="w-5 h-5 text-indigo-400" />,
      color: 'from-indigo-500/20 to-indigo-500/5',
      border: 'hover:border-indigo-500/50',
    },
    {
      title: 'Turning Ideas Into Working Products',
      description:
        'Bridging the gap between conceptual requirements and fully deployed, functional applications available to actual users on the web.',
      icon: <Sparkles className="w-5 h-5 text-cyan-400" />,
      color: 'from-cyan-500/20 to-cyan-500/5',
      border: 'hover:border-cyan-500/50',
    },
  ];

  const metrics = [
    {
      label: 'B.Tech CGPA',
      value: (
        <span className="text-cyan-400">
          <AnimatedCounter value={8.06} decimals={2} duration={1.2} />
        </span>
      ),
      subtext: 'Bannari Amman (BIT)',
      border: 'hover:border-cyan-500/60 hover:shadow-[0_0_25px_rgba(6,182,212,0.2)]',
    },
    {
      label: 'DSA Rank CCBP',
      value: (
        <span className="text-emerald-400">
          <AnimatedCounter value={70} prefix="#" duration={1.2} />
        </span>
      ),
      subtext: 'Algorithmic Efficiency',
      border: 'hover:border-emerald-500/60 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]',
    },
    {
      label: 'GitHub Repos',
      value: (
        <span className="text-indigo-400">
          <AnimatedCounter value={30} suffix="+" duration={1.2} />
        </span>
      ),
      subtext: 'Active Codebases',
      border: 'hover:border-indigo-500/60 hover:shadow-[0_0_25px_rgba(99,102,241,0.2)]',
    },
    {
      label: 'Verified Work',
      value: (
        <span className="text-teal-400">
          <AnimatedCounter value={100} suffix="%" duration={1.2} />
        </span>
      ),
      subtext: 'Production Deployed',
      border: 'hover:border-teal-500/60 hover:shadow-[0_0_25px_rgba(20,184,166,0.2)]',
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 relative font-bold overflow-hidden">
      {/* Decorative ambient glowing gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [-20, 20, -20],
            y: [-15, 15, -15],
            scale: [1, 1.08, 1],
          }}
          transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-teal-500/10 blur-[100px]"
        />
        <motion.div
          animate={{
            x: [20, -20, 20],
            y: [15, -15, 15],
            scale: [1.08, 1, 1.08],
          }}
          transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-blue-600/10 blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="About Me"
          title="Developer Story & Vision"
          subtitle="A passionate B.Tech student and full-stack software developer turning complex problems into clean, reliable, and user-centric applications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Story Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="relative group p-7 sm:p-9 rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-slate-800/80 hover:border-teal-500/40 shadow-2xl transition-all duration-300 space-y-5 font-bold">
              {/* Subtle top edge glow highlight */}
              <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />

              {/* Header with profile portrait layout */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-5 border-b border-slate-800">
                {/* Profile Portrait Container with glowing ring */}
                <motion.div
                  whileHover={{ scale: 1.04, rotate: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative shrink-0 w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden border-2 border-teal-500/30 shadow-[0_0_25px_rgba(20,184,166,0.2)] bg-slate-800 group cursor-pointer"
                >
                  <img
                    src={profileImg}
                    alt={`${siteConfig.personal.name} - Official Profile`}
                    width={768}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[53%_43%] scale-[1.9] transition-transform duration-300 ease-out group-hover:scale-[2.0]"
                  />
                  {/* Subtle inner glass overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 inset-x-1 text-center">
                    <span className="text-[9px] font-black tracking-wider uppercase text-teal-300 bg-slate-900/90 px-1.5 py-0.5 rounded-full border border-teal-500/30">
                      BIT Scholar
                    </span>
                  </div>
                </motion.div>

                {/* Narrative Intro Details */}
                <div className="space-y-1.5 text-center sm:text-left flex-1">
                  <h3 className="text-xl sm:text-2xl font-black text-white flex items-center justify-center sm:justify-start gap-2">
                    <motion.div
                      animate={{ rotate: [0, 8, -8, 0] }}
                      transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    >
                      <GraduationCap className="w-6 h-6 text-teal-400 shrink-0" />
                    </motion.div>
                    <span>My Developer Journey</span>
                  </h3>
                  <p className="text-xs font-bold text-teal-400">
                    B.Tech Student • Bannari Amman Institute of Technology
                  </p>
                  <p className="text-xs text-slate-400 font-bold">
                    Specializing in Full-Stack Architecture, Algorithms & Deployed Systems
                  </p>

                  {/* Highlights Pills */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-black bg-teal-950/70 text-teal-300 border border-teal-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                      8.06 CGPA
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-black bg-blue-950/70 text-blue-300 border border-blue-500/30">
                      DSA CCBP #70
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-black bg-emerald-950/70 text-emerald-300 border border-emerald-500/30">
                      Production Live
                    </span>
                  </div>
                </div>
              </div>

              {/* Story Narrative Paragraphs */}
              <p className="text-sm sm:text-base font-bold text-slate-300 leading-relaxed">
                I am a B.Tech student at{' '}
                <strong className="text-white font-black underline decoration-teal-500/60 underline-offset-4">
                  Bannari Amman Institute of Technology
                </strong>{' '}
                with a strong academic foundation (8.06 CGPA) and a dedicated passion for modern software engineering. My technical journey began with algorithmic problem-solving in C++ and Python, which laid the bedrock for understanding time complexities, memory models, and clean program design.
              </p>

              <p className="text-sm sm:text-base font-bold text-slate-300 leading-relaxed">
                As I expanded into full-stack development through intensive training with the{' '}
                <strong className="text-white font-black">
                  NxtWave CCBP 4.0 program
                </strong>
                —where I achieved the{' '}
                <span className="text-teal-400 font-black px-1.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/30 inline-block">
                  70th rank in Data Structures & Algorithms
                </span>
                —I transitioned from theoretical coding into designing production applications.
              </p>

              <p className="text-sm sm:text-base font-bold text-slate-300 leading-relaxed">
                This drive led directly to architecting and deploying{' '}
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  href="https://moshautomation.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-black text-teal-400 hover:text-teal-300 inline-flex items-center gap-1 underline underline-offset-4"
                >
                  <span>Mosh Automation</span>
                  <ExternalLink className="w-3.5 h-3.5 inline" />
                </motion.a>
                , a full-stack platform featuring customer authentication, product management, dynamic estimation, automated PDF invoice generation, and Razorpay payment integration. Currently, I am also developing Tripzo, a mobile transportation management system built with Flutter and Node.js.
              </p>

              {/* 4 Interactive Staggered Counter Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-slate-800 text-center font-bold">
                {metrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.88, y: 18 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -4, scale: 1.04 }}
                    className={`p-3 rounded-2xl bg-slate-800/60 border border-slate-800 transition-all duration-300 cursor-default ${metric.border}`}
                  >
                    <div className="text-xl sm:text-2xl font-black">
                      {metric.value}
                    </div>
                    <div className="text-[11px] font-bold text-slate-300 mt-0.5">
                      {metric.label}
                    </div>
                    <div className="text-[9px] font-bold text-slate-500">
                      {metric.subtext}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* What Drives Me Column */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-2 font-bold"
          >
            <div className="relative group p-6 sm:p-7 rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-slate-800/80 hover:border-blue-500/40 shadow-2xl transition-all duration-300 font-bold">
              {/* Subtle top edge glow bar */}
              <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

              <h3 className="text-lg font-black text-white mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <motion.div
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.5 }}
                    className="p-1.5 rounded-xl bg-teal-950/60 border border-teal-500/30 text-teal-400"
                  >
                    <Compass className="w-5 h-5" />
                  </motion.div>
                  <span>What Drives Me</span>
                </div>
                <Code2 className="w-4 h-4 text-slate-500" />
              </h3>

              {/* Cascading Staggered Interactive Cards */}
              <div className="space-y-2.5">
                {whatDrivesMe.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 25, scale: 0.96 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.08 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 6, scale: 1.01 }}
                    className={`group/card relative p-3.5 rounded-2xl bg-slate-800/50 border border-slate-800/80 transition-all duration-300 flex items-start gap-3 overflow-hidden cursor-default ${item.border}`}
                  >
                    {/* Left glowing indicator accent on hover */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-400 to-cyan-400 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />

                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.15 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                      className="p-2 rounded-xl bg-slate-900 border border-slate-800 shrink-0 mt-0.5 group-hover/card:border-teal-500/40 transition-colors"
                    >
                      {item.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="text-sm font-black text-slate-100 group-hover/card:text-teal-300 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs font-bold text-slate-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
