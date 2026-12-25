import React from 'react';
import { motion } from 'framer-motion';

interface TechLogoItem {
  name: string;
  color: string;
  icon: React.ReactNode;
}

const techLogos: TechLogoItem[] = [
  {
    name: 'C++',
    color: '#00599C',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M12 2L3 7v10l9 5 9-5V7l-9-5z"
          fill="#00599C"
          fillOpacity="0.2"
          stroke="#00599C"
          strokeWidth="1.6"
        />
        <path
          d="M11.5 14.2a2.7 2.7 0 110-4.4M15.2 12h2.6m-1.3-1.3v2.6m2.7-1.3h2.6m-1.3-1.3v2.6"
          stroke="#60A5FA"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    color: '#3776AB',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M11.9 3C8.7 3 8.9 4.4 8.9 4.4v2.1h3.2v.6H6.6S4 6.8 4 10.1s2.3 3.2 2.3 3.2h1.3v-1.7s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.9S16 3 11.9 3zm-1.7 1.2a.7.7 0 110 1.4.7.7 0 010-1.4z"
          fill="#3B82F6"
        />
        <path
          d="M12.1 21c3.2 0 3-1.4 3-1.4v-2.1h-3.2v-.6h5.5S20 17.2 20 13.9s-2.3-3.2-2.3-3.2h-1.3v1.7s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v2.5S8 21 12.1 21zm1.7-1.2a.7.7 0 110-1.4.7.7 0 010 1.4z"
          fill="#FACC15"
        />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    color: '#F7DF1E',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
        <path
          d="M10.5 16.2c0 1.1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8l1-.6c.2.3.4.5.7.5.3 0 .5-.2.5-.6v-4.2h.9v4zm2.4 1.7c-.9 0-1.6-.4-2-1.1l.9-.5c.3.4.6.7 1.1.7.5 0 .8-.2.8-.6 0-.4-.3-.6-.9-.8l-.4-.2c-.9-.4-1.4-.9-1.4-1.8 0-.9.7-1.5 1.7-1.5.7 0 1.3.3 1.7.9l-.9.5c-.2-.3-.5-.5-.8-.5-.4 0-.6.2-.6.5s.2.5.8.7l.4.2c1 .4 1.5.9 1.5 1.9 0 1-.8 1.6-2 1.6z"
          fill="#0F172A"
        />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    color: '#3178C6',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
        <path
          d="M9.6 12.6H7.7V11.3h5.2v1.3H11v5.2H9.6v-5.2zm4.1 4.8v-1.2c.4.3.9.5 1.4.5.6 0 .9-.2.9-.6 0-.4-.3-.5-1-.8-.9-.4-1.4-.8-1.4-1.7 0-1 .8-1.6 1.9-1.6.6 0 1.1.1 1.5.3v1.2c-.4-.2-.8-.4-1.3-.4-.5 0-.8.2-.8.5 0 .3.3.5.9.7 1 .4 1.5.8 1.5 1.7 0 1.1-.8 1.7-2 1.7-.7 0-1.3-.1-1.6-.3z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'React.js',
    color: '#61DAFB',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.5"
          transform="rotate(60 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.5"
          transform="rotate(120 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    color: '#38BDF8',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2.2-4.6-2.2z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: 'HTML5',
    color: '#E34F26',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#E34F26" />
        <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12z" fill="#EF652A" />
        <path
          d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.2h5.8l-.6 5.2L12 18l-3.3-.9-.2-2.5h2.1l.1 1.1 1.3.4 1.3-.4.2-1.9H8.1L7.5 7.5z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'CSS3',
    color: '#1572B6',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#1572B6" />
        <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12z" fill="#33A9DC" />
        <path
          d="M7.5 7.5h9l-.3 2.2H12l3.9 1.6-.4 4.8L12 17.5l-3.4-1-.2-2.3h2.1l.1 1 1.4.4 1.4-.4.2-1.9H8.2l.2-2h4.2l.2-1.6H7.7l-.2-2.2z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Bootstrap',
    color: '#7952B3',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="4" fill="#7952B3" />
        <path
          d="M9 7.5h3.6c1.5 0 2.5.8 2.5 2 0 .9-.5 1.6-1.4 1.9 1.1.2 1.8 1 1.8 2.2 0 1.4-1.1 2.4-2.8 2.4H9V7.5zm1.8 3.4h1.6c.7 0 1.1-.4 1.1-1s-.4-.9-1.1-.9h-1.6v1.9zm0 3.7h1.8c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1h-1.8v2.2z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    color: '#339933',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M12 2.5L4 7.1v9.8l8 4.6 8-4.6V7.1l-8-4.6z"
          fill="#339933"
          fillOpacity="0.2"
          stroke="#4ADE80"
          strokeWidth="1.6"
        />
        <path
          d="M9.5 14.8V9.2l5 5.6V9.2"
          stroke="#4ADE80"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Express.js',
    color: '#94A3B8',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#CBD5E1" strokeWidth="1.5" />
        <path
          d="M7.5 14.5l2.8-5h1.2l-2.8 5H7.5zm5.2 0l2.8-5M15.5 14.5l-2.8-5"
          stroke="#F8FAFC"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Flutter',
    color: '#02569B',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M13.5 3L5 11.5l2.6 2.6L18.7 3h-5.2z" fill="#54C5F8" />
        <path d="M13.5 10.5L9 15l2.6 2.6 7.1-7.1h-5.2z" fill="#29B6F6" />
        <path d="M11.6 17.6L14.2 20.2h5.2l-5.2-5.2-2.6 2.6z" fill="#02569B" />
      </svg>
    ),
  },
  {
    name: 'Dart',
    color: '#0175C2',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M6.5 6.5L15 3l6 6v8l-3.5 3.5H9.5L4 15V8.5l2.5-2z" fill="#0175C2" />
        <path d="M6.5 6.5L15 3l3 3v11l-8.5-8.5z" fill="#40C4FF" />
      </svg>
    ),
  },
  {
    name: 'MySQL',
    color: '#4479A1',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#38BDF8" strokeWidth="1.6" />
        <path
          d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11"
          stroke="#38BDF8"
          strokeWidth="1.6"
        />
        <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="#F59E0B" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Git',
    color: '#F05032',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect
          x="12"
          y="2.5"
          width="13.4"
          height="13.4"
          rx="2.2"
          transform="rotate(45 12 2.5)"
          fill="#F05032"
        />
        <circle cx="12" cy="9" r="1.4" fill="#FFFFFF" />
        <circle cx="12" cy="15" r="1.4" fill="#FFFFFF" />
        <circle cx="15" cy="12" r="1.4" fill="#FFFFFF" />
        <path d="M12 10.4v3.2m0-4.6l2.2 2.2" stroke="#FFFFFF" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    color: '#E2E8F0',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-slate-200">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: 'VS Code',
    color: '#007ACC',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M17.5 3L9.5 10.5 5.2 7.2 3.5 8.5v7l1.7 1.3 4.3-3.3L17.5 21l3-1.5V4.5l-3-1.5zm0 4.2v9.6l-5.2-4.8 5.2-4.8z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: 'Vercel',
    color: '#FFFFFF',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5">
        <path d="M12 4l9 15.5H3L12 4z" fill="#F8FAFC" />
      </svg>
    ),
  },
];

export const TechMarquee: React.FC = () => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-800/80 bg-slate-950/90 backdrop-blur-md py-2.5 overflow-hidden"
      aria-label="Programming languages and technologies"
    >
      {/* Left & right fade gradients */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-slate-950 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-slate-950 to-transparent z-10" />

        {/* Seamless duplicated track across full screen width */}
        <div className="animate-tech-marquee flex items-center py-0.5">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="flex items-center gap-16 sm:gap-28 pr-16 sm:pr-28 shrink-0"
              aria-hidden={dupIndex === 1}
            >
              {techLogos.map((tech, idx) => (
                <motion.div
                  key={`${dupIndex}-${tech.name}`}
                  title={tech.name}
                  aria-label={tech.name}
                  animate={{
                    y: [0, -2.5, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.4,
                    delay: (idx % 6) * 0.2,
                    ease: 'easeInOut',
                  }}
                  whileHover={{
                    scale: 1.2,
                    y: -4,
                    transition: { type: 'spring', stiffness: 360, damping: 18 },
                  }}
                  whileTap={{ scale: 0.92 }}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-slate-900 border border-slate-700/80 hover:border-blue-400/80 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <span className="flex items-center justify-center scale-110">{tech.icon}</span>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
