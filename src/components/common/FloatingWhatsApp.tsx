import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';
import { WhatsAppIcon } from './Icons';
import { sanitizeUrl } from '../../utils/security';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = sanitizeUrl(siteConfig.whatsapp.getLink()) || 'https://wa.me/';

  return (
    <aside aria-label="WhatsApp Quick Contact">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat directly with Ponmanivasahan on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-6 z-40 group flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 transition-all font-bold cursor-pointer"
      >
        {/* Subtle Online Pulse Indicator */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white dark:border-slate-900" />
        </span>

        {/* WhatsApp Icon */}
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />

        {/* Accessible Tooltip */}
        <div
          role="tooltip"
          className="pointer-events-none absolute right-full mr-3 px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-all duration-200 shadow-md transform translate-x-2 group-hover:translate-x-0 hidden sm:block"
        >
          <span>Chat on WhatsApp</span>
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45" />
        </div>
      </motion.a>
    </aside>
  );
};
