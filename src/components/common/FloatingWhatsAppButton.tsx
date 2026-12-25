import React from 'react';
import { motion } from 'framer-motion';
import { WhatsAppIcon } from './Icons';
import { getWhatsAppUrl, contactConfig, validateWhatsAppNumber } from '../../config/contact';
import { sanitizeUrl } from '../../utils/security';

export interface FloatingWhatsAppButtonProps {
  phoneNumber?: string;
  greeting?: string;
  tooltipText?: string;
  className?: string;
  showTooltip?: boolean;
  ariaLabel?: string;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  phoneNumber,
  greeting,
  tooltipText = 'Chat on WhatsApp (+91 63848 62244)',
  className = '',
  showTooltip = true,
  ariaLabel = 'Chat with Ponmanivasahan on WhatsApp (+91 63848 62244)',
}) => {
  const targetNumber = phoneNumber ?? contactConfig.whatsappNumber;
  const validation = validateWhatsAppNumber(targetNumber);

  if (targetNumber && !validation.isValid && import.meta.env.DEV) {
    console.warn(`[FloatingWhatsAppButton] ${validation.error}`);
  }

  // Generate official click-to-chat URL (e.g. https://wa.me/916384862244?text=...)
  const rawUrl = getWhatsAppUrl(greeting, phoneNumber);
  const whatsappUrl = sanitizeUrl(rawUrl) || `https://wa.me/${contactConfig.whatsappNumber}`;

  return (
    <aside aria-label="WhatsApp Quick Contact">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.94 }}
        className={`fixed bottom-16 right-5 sm:bottom-16 sm:right-6 z-40 group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_4px_20px_rgba(37,211,102,0.35)] hover:shadow-[0_6px_25px_rgba(37,211,102,0.5)] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 transition-all font-bold cursor-pointer ${className}`}
      >
        {/* Subtle Online Pulse Indicator */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 pointer-events-none">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-slate-900" />
        </span>

        {/* WhatsApp Icon */}
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />

        {/* Accessible Tooltip */}
        {showTooltip && (
          <div
            role="tooltip"
            className="pointer-events-none absolute right-full mr-3 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-200 shadow-xl transform translate-x-2 group-hover:translate-x-0 hidden sm:flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
            <span>{tooltipText}</span>
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-slate-900 border-t border-r border-slate-800 rotate-45" />
          </div>
        )}
      </motion.a>
    </aside>
  );
};
