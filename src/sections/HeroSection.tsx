import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  ArrowRight,
  Mail,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '../components/common/Icons';
import { siteConfig } from '../config/siteConfig';
import { contactConfig, getWhatsAppUrl, getMailtoUrl } from '../config/contact';
import { smoothScrollTo } from '../utils/scroll';
import profileImg from '../assets/profile.png';

interface HeroSectionProps {
  isLoaded?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isLoaded = true }) => {
  const roles = [
    'Full Stack Developer',
    'Software Engineer',
    'React Developer',
    'Problem Solver',
  ];

  const shouldReduceMotion = useReducedMotion();
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Smooth typewriter effect for roles
  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayText(roles[currentRoleIndex]);
      return;
    }

    const currentRole = roles[currentRoleIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentRole) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      // Switch to next word
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      // Typing or deleting speed
      const speed = isDeleting ? 40 : 80;
      timer = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentRole.substring(0, prev.length - 1)
            : currentRole.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex, roles, shouldReduceMotion]);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern font-bold"
    >
      {/* Subtle Background Movement (Ambient Glow Orbs) */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-blue-400/10 dark:bg-blue-600/10 blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -25, 0],
              y: [0, 25, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-1/3 right-1/10 w-80 h-80 rounded-full bg-indigo-400/10 dark:bg-indigo-600/10 blur-3xl"
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-4">
            {/* Status Pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.4 }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{siteConfig.personal.status}</span>
              </div>
              
            </motion.div>

            {/* Main Greeting & Name with Character Animation */}
            <div className="space-y-1">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400"
              >
                Hey there, I&apos;m
              </motion.p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                {siteConfig.personal.name.split('').map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 18 }}
                    animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.12 + index * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </h1>
            </div>

            {/* Smooth Typing Animated Role */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="h-10 sm:h-12 flex items-center justify-center lg:justify-start"
            >
              <span className="text-xl sm:text-2xl lg:text-3xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 dark:from-blue-400 dark:via-indigo-400 dark:to-sky-300 bg-clip-text text-transparent">
                {displayText}
              </span>
              <span className="inline-block w-0.5 h-6 sm:h-8 ml-1 bg-blue-600 dark:bg-blue-400 animate-pulse" />
            </motion.div>

            {/* Subtitle & Tagline (Appears after heading) */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200 max-w-2xl leading-relaxed mx-auto lg:mx-0"
            >
              &quot;{siteConfig.personal.tagline}&quot;
            </motion.p>

            {/* Short Bio */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="text-sm sm:text-base font-bold text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed mx-auto lg:mx-0"
            >
              Engineering student at Bannari Amman Institute of Technology specializing in full-stack web architectures, production systems (like Mosh Automation), and mobile workflows.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => smoothScrollTo('projects', 80)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all group cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href={siteConfig.resume.downloadPath}
                download={siteConfig.resume.fileName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Download Resume</span>
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => smoothScrollTo('contact', 80)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>Contact Me</span>
              </motion.button>
            </motion.div>

            {/* Social Links with Subtle Hover Movement */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="flex items-center justify-center lg:justify-start gap-2 pt-4 border-t border-slate-200/60 dark:border-slate-800/60"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Connect:
              </span>
              <div className="flex items-center gap-2">
                <motion.a
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={contactConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={contactConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat directly on WhatsApp"
                  title="Chat directly on WhatsApp"
                  className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={getMailtoUrl()}
                  aria-label="Send direct email to vasupks01@gmail.com"
                  title="Send direct email"
                  className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://moshautomation.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live Deployed Platform"
                  className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 transition-colors"
                  title="Mosh Automation Live"
                >
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Profile Card with Gentle Floating Effect */}
          <div className="lg:col-span-5 flex justify-center order-last">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-sm sm:max-w-md"
            >
              {/* Gentle Floating Motion Wrapper */}
              <motion.div
                animate={shouldReduceMotion ? {} : { y: [-3, 3, -3] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: 'easeInOut',
                }}
                className="relative group rounded-3xl p-3 sm:p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm font-bold"
              >
                {/* Official Portrait Image Frame */}
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-slate-100 dark:bg-slate-800 border border-slate-100 dark:border-slate-800">
                  <img
                    src={profileImg}
                    alt={`${siteConfig.personal.name} - ${siteConfig.personal.title}`}
                    width={768}
                    height={1024}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_38%] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />

                  {/* Gradient shadow overlay for badge legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />

                  {/* Floating verification badge */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2.5 sm:p-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 text-xs font-bold">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                      <div>
                        <div className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1">
                          <span>{siteConfig.personal.name}</span>
                          <CheckCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 inline" />
                        </div>
                        <div className="text-[10px] text-blue-600 dark:text-blue-400 font-bold">
                          Full Stack Developer
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black uppercase text-slate-500">
                        Education
                      </div>
                      <div className="text-[11px] font-black text-slate-900 dark:text-white">
                        BIT • 8.06 CGPA
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Quick Highlights beneath image */}
                <div className="grid grid-cols-2 gap-2 mt-3 text-center">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Production Platform</div>
                    <a
                      href="https://moshautomation.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-black text-blue-600 dark:text-blue-400 hover:underline flex items-center justify-center gap-1"
                    >
                      <span>Mosh Automation</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase">DSA Challenge</div>
                    <div className="text-xs font-black text-emerald-600 dark:text-emerald-400">Rank #70 (CCBP)</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
