import React from 'react';
import { motion, useScroll } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 shadow-[0_0_12px_rgba(45,212,191,0.6)]"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: '0%',
        }}
      />
    </div>
  );
};
