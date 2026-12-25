import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Eye, Calendar, Award } from 'lucide-react';
import type { Certification } from '../../data/certifications';

interface CertificateCardProps {
  certificate: Certification;
  index?: number;
  onView: (cert: Certification) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  index = 0,
  onView,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400/80 dark:hover:border-blue-500/70 shadow-sm hover:shadow-xl transition-all duration-300 font-bold"
    >
      <div>
        {/* Certificate Original Thumbnail Preview */}
        <div
          onClick={() => onView(certificate)}
          className="relative mb-4 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 aspect-[16/10] cursor-pointer group/thumb"
        >
          <img
            src={certificate.thumbnailUrl}
            alt={`${certificate.title} Certificate Preview`}
            loading="lazy"
            className="w-full h-full object-cover object-center transform group-hover/thumb:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Hover Overlay with View Prompt */}
          <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-[2px]">
            <Eye className="w-4 h-4" />
            <span>Click to Preview Certificate</span>
          </div>

          {/* Badge Overlay */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 text-[10px] font-black text-blue-600 dark:text-blue-400 shadow-sm">
            <Award className="w-3 h-3 text-amber-500" />
            <span>NXTWAVE CCBP 4.0</span>
          </div>
        </div>

        {/* Certificate Title & Organization */}
        <div className="space-y-1 mb-3">
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
            {certificate.title}
          </h3>
          <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
            {certificate.issuer}
          </p>
        </div>

        {/* Issue Date */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-3">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>Issued: {certificate.issueDate}</span>
          <span>•</span>
          <span className="font-mono text-[11px]">ID: {certificate.certificateId}</span>
        </div>

        {/* Skills Covered */}
        <div className="mb-4">
          <div className="text-[10px] font-black uppercase text-slate-500 mb-1.5">
            Covered Competencies:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/50"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Action Buttons */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => onView(certificate)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 py-1.5 px-2 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Certificate</span>
        </button>

        <div className="flex items-center gap-1.5">
          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Original PDF in New Tab"
            className="inline-flex items-center gap-1 py-1.5 px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-blue-500" />
            <span>PDF</span>
          </a>

          <a
            href={certificate.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Verify Certificate on Official CCBP Portal"
            className="inline-flex items-center gap-1 py-1.5 px-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white transition-colors shadow-sm"
          >
            <span>Verify</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};
