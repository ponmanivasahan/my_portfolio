import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import profileImg from '../../assets/profile.png';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const frameRef = useRef<number | null>(null);

  // Generates the closed normalized SVG liquid wave polygon path (0.0 to 1.0 coordinates)
  const getWavePathNorm = (prog: number, ph: number): string => {
    if (prog >= 100) return 'M 0 0 L 1 0 L 1 1 L 0 1 Z';
    if (prog <= 0) return 'M 0 1 L 1 1 L 1 1 L 0 1 Z';

    const normY = 1 - prog / 100;
    // Fluid wave amplitude: organic crest in the middle, smooth convergence at 0% and 100%
    const amp = 0.024 * Math.sin((prog / 100) * Math.PI);
    const steps = 32;

    let d = `M 0 1 L 0 ${normY.toFixed(4)}`;
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      // Harmonized dual-wave equation for realistic liquid fluid motion
      const y =
        normY +
        Math.sin(x * 4 * Math.PI + ph) * amp +
        Math.cos(x * 2 * Math.PI + ph * 0.7) * (amp * 0.35);
      d += ` L ${x.toFixed(4)} ${y.toFixed(4)}`;
    }
    d += ' L 1 1 Z';
    return d;
  };

  // Primary glowing surface crest line
  const getCrestLineNorm = (prog: number, ph: number): string => {
    if (prog <= 0.5 || prog >= 99.5) return '';
    const normY = 1 - prog / 100;
    const amp = 0.024 * Math.sin((prog / 100) * Math.PI);
    const steps = 32;

    let d = '';
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      const y =
        normY +
        Math.sin(x * 4 * Math.PI + ph) * amp +
        Math.cos(x * 2 * Math.PI + ph * 0.7) * (amp * 0.35);
      d += i === 0 ? `M ${x.toFixed(4)} ${y.toFixed(4)}` : ` L ${x.toFixed(4)} ${y.toFixed(4)}`;
    }
    return d;
  };

  // Secondary subtle undulating wave line for depth refraction
  const getSecondaryCrestLineNorm = (prog: number, ph: number): string => {
    if (prog <= 0.5 || prog >= 99.5) return '';
    const normY = 1 - prog / 100;
    const amp = 0.016 * Math.sin((prog / 100) * Math.PI);
    const steps = 32;

    let d = '';
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      const y =
        normY +
        Math.sin(x * 4 * Math.PI + ph + 2.0) * amp;
      d += i === 0 ? `M ${x.toFixed(4)} ${y.toFixed(4)}` : ` L ${x.toFixed(4)} ${y.toFixed(4)}`;
    }
    return d;
  };

  // Hide scrollbar and prevent background scroll while loading
  useEffect(() => {
    if (loading) {
      const origHtmlOverflow = document.documentElement.style.overflow;
      const origBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      return () => {
        document.documentElement.style.overflow = origHtmlOverflow;
        document.body.style.overflow = origBodyOverflow;
      };
    }
  }, [loading]);

  // Check document readiness and preload image
  useEffect(() => {
    const handleLoad = () => setIsReady(true);
    if (document.readyState === 'complete') {
      setIsReady(true);
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      const timer = setTimeout(() => {
        setLoading(false);
        onComplete?.();
      }, 300);
      return () => clearTimeout(timer);
    }

    // Preload profile image
    const img = new Image();
    img.src = profileImg;

    let currentPhase = 0;
    const startTime = performance.now();
    const duration = 2800; // 2.8s medium-speed fluid liquid filling curve

    const animateLoop = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const rawProgress = Math.min(1, elapsed / duration);

      // Natural ease-in-out cubic progression for liquid realism
      const easeProgress =
        rawProgress < 0.5
          ? 4 * rawProgress * rawProgress * rawProgress
          : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

      const currentProgress = Math.min(100, Math.round(easeProgress * 100));

      currentPhase += 0.045;
      setPhase(currentPhase);
      setProgress(currentProgress);

      if (rawProgress < 1) {
        frameRef.current = requestAnimationFrame(animateLoop);
      } else {
        // Complete fill: pause briefly for user to admire the full photo & welcome greeting
        setProgress(100);
        setTimeout(() => {
          setLoading(false);
          onComplete?.();
        }, 650);
      }
    };

    frameRef.current = requestAnimationFrame(animateLoop);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [onComplete, shouldReduceMotion, isReady]);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          key="liquid-circle-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between py-6 sm:py-10 px-4 bg-[#030712] text-white font-bold select-none overflow-hidden"
        >
          {/* Subtle ambient turquoise glow backdrop */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[650px] sm:h-[650px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12)_0%,rgba(6,182,212,0.05)_40%,transparent_70%)] blur-2xl" />
          </div>

          {/* Top Section: Monogram & System Status */}
          <div className="flex flex-col items-center z-10">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="text-2xl sm:text-3xl font-black font-mono tracking-[0.3em] text-teal-400 bg-gradient-to-r from-teal-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent"
            >
              PT
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-teal-400/80 uppercase mt-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              <span>INITIALIZING DIGITAL EXPERIENCE</span>
            </motion.div>
          </div>

          {/* Center Section: Circular Liquid Photo Frame & Progress */}
          <div className="flex flex-col items-center justify-center my-auto z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="relative"
            >
              {/* Subtle outer glow auras */}
              <div className="absolute -inset-3 sm:-inset-4 rounded-full bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-blue-500/10 blur-xl pointer-events-none" />
              <div className="absolute -inset-1 rounded-full border border-teal-500/20 animate-pulse pointer-events-none" />

              {/* Circular Profile Frame: 180px mobile, 220px desktop */}
              <div className="relative w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] rounded-full overflow-hidden border-2 border-teal-400/50 shadow-[0_0_40px_rgba(20,184,166,0.3)] bg-[#050b14]">
                {/* SVG Definitions for ClipPath and Liquid Gradients */}
                <svg width="0" height="0" className="absolute">
                  <defs>
                    <clipPath id="liquidWaveClip" clipPathUnits="objectBoundingBox">
                      <path d={getWavePathNorm(progress, phase)} />
                    </clipPath>
                    <linearGradient id="turquoiseCrestGlow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0d9488" />
                      <stop offset="30%" stopColor="#14b8a6" />
                      <stop offset="70%" stopColor="#2dd4bf" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                    <linearGradient id="turquoiseSecondaryGlow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="rgba(45,212,191,0.2)" />
                      <stop offset="50%" stopColor="rgba(56,189,248,0.5)" />
                      <stop offset="100%" stopColor="rgba(45,212,191,0.2)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* 1. Base Layer: Dimmed photo with dark liquid overlay */}
                <img
                  src={profileImg}
                  alt="Ponmanivasahan T"
                  className="absolute inset-0 w-full h-full object-cover object-[53%_43%] scale-[2.05] brightness-[0.35] contrast-125 saturate-50 select-none pointer-events-none"
                />
                <div className="absolute inset-0 bg-[#030712]/60 pointer-events-none" />

                {/* 2. Revealing Layer: Full-color photo clipped by rising liquid wave */}
                <div
                  className="absolute inset-0 w-full h-full"
                  style={{ clipPath: 'url(#liquidWaveClip)' }}
                >
                  <img
                    src={profileImg}
                    alt="Ponmanivasahan T - Revealed"
                    className="w-full h-full object-cover object-[53%_43%] scale-[2.05] select-none pointer-events-none"
                  />
                  {/* Fluid turquoise liquid tint while filling (fades cleanly at 100%) */}
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-teal-400/25 via-teal-600/12 to-cyan-900/5 mix-blend-overlay transition-opacity duration-300 pointer-events-none"
                    style={{ opacity: progress >= 100 ? 0 : 0.85 }}
                  />
                </div>

                {/* 3. Surface Wave Crest Highlights (clipped strictly inside circle) */}
                {progress > 0.5 && progress < 99.5 && (
                  <svg
                    viewBox="0 0 1 1"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    {/* Secondary subtle wave line */}
                    <path
                      d={getSecondaryCrestLineNorm(progress, phase)}
                      fill="none"
                      stroke="url(#turquoiseSecondaryGlow)"
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                    />
                    {/* Primary glowing wave crest line */}
                    <path
                      d={getCrestLineNorm(progress, phase)}
                      fill="none"
                      stroke="url(#turquoiseCrestGlow)"
                      strokeWidth="3.5"
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                {/* Inner thin turquoise glass rim */}
                <div className="absolute inset-0 rounded-full border border-teal-300/20 pointer-events-none" />
              </div>
            </motion.div>

            {/* Percentage / Welcome Text Switch */}
            <div className="min-h-[44px] flex items-center justify-center mt-5">
              {progress < 100 ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-baseline justify-center"
                >
                  <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white">
                    {Math.round(progress)}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-teal-400 font-mono ml-1">
                    %
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="px-4 py-1.5 rounded-full bg-teal-950/80 border border-teal-400/40 text-xs sm:text-sm font-black font-mono tracking-[0.25em] text-teal-300 shadow-[0_0_25px_rgba(45,212,191,0.3)] uppercase"
                >
                  WELCOME TO MY WORLD
                </motion.div>
              )}
            </div>

            {/* Name: PONMANIVASAHAN T. */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-[0.2em] text-white mt-3 text-center"
            >
              PONMANIVASAHAN T.
            </motion.h1>

            {/* Professional Title: FULL STACK DEVELOPER */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-teal-400/90 mt-1 text-center"
            >
              FULL STACK DEVELOPER
            </motion.p>
          </div>

          {/* Minimal Footer Signature */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.25em] text-slate-500 text-center z-10"
          >
            DESIGNED & BUILT BY PONMANIVASAHAN
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
