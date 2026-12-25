import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle, GraduationCap, Briefcase, Award, Code2 } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { siteConfig } from '../config/siteConfig';

export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="py-20 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Curriculum Vitae"
          title="Resume & Qualifications"
          subtitle="A comprehensive ATS-aligned summary of my academic achievements, full-stack engineering milestones, and verified technical credentials."
        />

        {/* Download Action Bar */}
        <div className="max-w-4xl mx-auto mb-6 p-6 rounded-3xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 flex flex-col sm:flex-row items-center justify-between gap-2 font-bold">
          <div className="flex items-center gap-2">
            <div className="p-3 rounded-2xl bg-blue-600 text-white">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Download Official Resume
              </h3>
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                Single-page ATS-formatted PDF document for technical recruiters and hiring managers.
              </p>
            </div>
          </div>

          <a
            href={siteConfig.resume.downloadPath}
            download={siteConfig.resume.fileName}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF Resume</span>
          </a>
        </div>

        {/* Live Resume Document Preview Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6 font-bold"
        >
          {/* Header */}
          <div className="text-center pb-4 border-b border-slate-200 dark:border-slate-800 space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {siteConfig.personal.name}
            </h2>
            <p className="text-sm font-black text-blue-600 dark:text-blue-400">
              {siteConfig.personal.title}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 pt-1">
              <span>{siteConfig.personal.email}</span>
              <span>•</span>
              <span>{siteConfig.personal.location}</span>
              <span>•</span>
              <span>github.com/ponmanivasahan</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="text-xs uppercase tracking-wider font-black text-blue-600 dark:text-blue-400 mb-2">
              Professional Summary
            </h3>
            <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
              Full-Stack Developer and B.Tech student at Bannari Amman Institute of Technology with an 8.06 CGPA. Proven experience architecting and deploying end-to-end web applications including Mosh Automation (moshautomation.com) with customer portals, Razorpay payments, and automated billing. Ranked 70th in CCBP 4.0 DSA Challenge. Skilled in React.js, TypeScript, Node.js, Express, MySQL, and Flutter with strong foundations in object-oriented programming and algorithmic efficiency.
            </p>
          </div>

          {/* Core Technical Skills */}
          <div>
            <h3 className="text-xs uppercase tracking-wider font-black text-blue-600 dark:text-blue-400 mb-2">
              Technical Core Competencies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
              <div>
                <strong>Languages:</strong> C++, Python, JavaScript (ES6+), TypeScript
              </div>
              <div>
                <strong>Frontend:</strong> React.js, Tailwind CSS, HTML5, CSS3, Bootstrap
              </div>
              <div>
                <strong>Backend & APIs:</strong> Node.js, Express.js, RESTful APIs, JWT Auth
              </div>
              <div>
                <strong>Mobile & Databases:</strong> Flutter, Dart, MySQL, Relational Schema Design
              </div>
              <div>
                <strong>Developer Tools:</strong> Git, GitHub, VS Code, Postman, Android Studio, Vercel
              </div>
              <div>
                <strong>Practices:</strong> Responsive UI, Razorpay Integration, PDF Generation, DSA
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h3 className="text-xs uppercase tracking-wider font-black text-blue-600 dark:text-blue-400 mb-2 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>Key Projects & Production Work</span>
            </h3>

            <div className="space-y-3 text-xs sm:text-sm font-bold">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-black text-slate-900 dark:text-white">
                    Mosh Automation — Production Water & Pump Automation Platform
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 text-xs font-black">
                    Live at moshautomation.com
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                  Architected full-stack commercial web application using React.js, Node.js, Express.js, and MySQL. Integrated Razorpay gateway, dynamic PDF invoice generation, estimation billing, and role-based client/admin dashboards.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-black text-slate-900 dark:text-white">
                    Tripzo — Transportation & Fleet Management Solution
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 text-xs font-black">
                    Completed • Live
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                  Engineered cross-platform mobile application with Flutter and Dart, backed by Node.js and MySQL. Implemented driver duty schedules, vehicle bookings, and OTP-verified attendance.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-black text-slate-900 dark:text-white">
                    AI Telecaller — Conversational Speech Architecture
                  </span>
                  <span className="text-slate-500 text-xs font-bold">Research Prototype</span>
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                  Constructed React telemetry frontend and voice queue pipelines with Python, PyTorch, and Node.js for automated speech synthesis and call transcription workflows.
                </p>
              </div>
            </div>
          </div>

          {/* Academic Projects & Problem Solving */}
          <div>
            <h3 className="text-xs uppercase tracking-wider font-black text-blue-600 dark:text-blue-400 mb-2 flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              <span>Academic Projects & Problem Solving</span>
            </h3>
            <ul className="space-y-1 text-xs font-bold text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                <span>
                  <strong>Data Structures & Algorithms Repository:</strong> Implemented Stack, Queue, Linked Lists, BST, and Graph BFS/DFS traversal engines in Python/C++.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                <span>
                  <strong>Directory Indexing & Student Grade System:</strong> Built search and indexing console application with hash tables and algorithmic record ranking.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                <span>
                  <strong>Algorithmic Complexity Optimization:</strong> Solved 50+ timed challenges focusing on O(1) lookups and O(n log n) sorting models.
                </span>
              </li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs uppercase tracking-wider font-black text-blue-600 dark:text-blue-400 mb-2 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h3>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold">
              <div>
                <strong className="text-slate-900 dark:text-white font-black">
                  Bannari Amman Institute of Technology (BIT)
                </strong>
                <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  Bachelor of Technology (B.Tech)
                </div>
              </div>
              <div className="text-right">
                <span className="font-black text-blue-600 dark:text-blue-400">CGPA: 8.06 / 10.0</span>
                <div className="text-xs font-bold text-slate-500">Tamil Nadu, India</div>
              </div>
            </div>
          </div>

          {/* Verified Achievements */}
          <div>
            <h3 className="text-xs uppercase tracking-wider font-black text-blue-600 dark:text-blue-400 mb-2 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Achievements & Certifications</span>
            </h3>
            <ul className="space-y-1 text-xs font-bold text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>
                  <strong>70th Rank in NxtWave CCBP 4.0 DSA Challenge</strong> among thousands of participants.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>
                  <strong>HTML Growth Cycle Certification</strong> validating semantic web accessibility and standards.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>
                  <strong>Production Deployment:</strong> Successfully deployed commercial product at moshautomation.com.
                </span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
