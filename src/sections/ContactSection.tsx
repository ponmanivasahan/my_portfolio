import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  MapPin,
  Clock,
  Loader2,
  Copy,
  ShieldCheck,
  Info,
  X,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '../components/common/Icons';
import { SectionHeading } from '../components/common/SectionHeading';
import { siteConfig } from '../config/siteConfig';
import { contactConfig, getWhatsAppUrl, getMailtoUrl } from '../config/contact';
import { triggerConfetti } from '../utils/confetti';
import {
  sanitizeInput,
  isValidEmail,
  generateSubmissionFingerprint,
} from '../utils/security';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string; // Spam bot trap
}

const COOLDOWN_SECONDS = 30;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 100;
const MAX_SUBJECT_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 2000;
const MIN_MESSAGE_LENGTH = 10;

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  // In-memory duplicate submission fingerprint cache
  const lastSubmissionRef = useRef<{ fingerprint: string; timestamp: number } | null>(null);

  // Handle countdown timer for cooldown
  useEffect(() => {
    if (cooldownRemaining <= 0) return;
    const timer = setInterval(() => {
      setCooldownRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownRemaining]);

  const validate = (): string | null => {
    const trimmedName = sanitizeInput(formData.name);
    const trimmedEmail = sanitizeInput(formData.email);
    const trimmedSubject = sanitizeInput(formData.subject);
    const trimmedMessage = sanitizeInput(formData.message);

    if (!trimmedName) return 'Please enter your full name.';
    if (trimmedName.length > MAX_NAME_LENGTH) {
      return `Name cannot exceed ${MAX_NAME_LENGTH} characters.`;
    }

    if (!trimmedEmail) return 'Please enter your email address.';
    if (!isValidEmail(trimmedEmail)) {
      return 'Please enter a valid email address (e.g. name@domain.com).';
    }
    if (trimmedEmail.length > MAX_EMAIL_LENGTH) {
      return `Email cannot exceed ${MAX_EMAIL_LENGTH} characters.`;
    }

    if (!trimmedSubject) return 'Please enter a subject.';
    if (trimmedSubject.length > MAX_SUBJECT_LENGTH) {
      return `Subject cannot exceed ${MAX_SUBJECT_LENGTH} characters.`;
    }

    if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      return `Message must be at least ${MIN_MESSAGE_LENGTH} characters long.`;
    }
    if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      return `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`;
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Honeypot check (Automated spam bots populate hidden fields)
    if (formData.honeypot) {
      console.warn('[Security] Automated spam submission intercepted by honeypot.');
      // Silently discard without giving attackers clues
      setStatus('success');
      setStatusMessage('Thank you! Your message has been received.');
      return;
    }

    // 2. Submission cooldown check
    if (cooldownRemaining > 0) {
      setStatus('error');
      setStatusMessage(`Please wait ${cooldownRemaining}s before sending another message.`);
      return;
    }

    // 3. Client-side input validation and sanitization
    const validationError = validate();
    if (validationError) {
      setStatus('error');
      setStatusMessage(validationError);
      return;
    }

    const sanitizedPayload = {
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      subject: sanitizeInput(formData.subject),
      message: sanitizeInput(formData.message),
    };

    // 4. Duplicate submission prevention
    const currentFingerprint = generateSubmissionFingerprint(sanitizedPayload);
    if (
      lastSubmissionRef.current &&
      lastSubmissionRef.current.fingerprint === currentFingerprint &&
      Date.now() - lastSubmissionRef.current.timestamp < 120000 // 2 minutes window
    ) {
      setStatus('error');
      setStatusMessage('Duplicate submission detected. This identical message has already been sent.');
      return;
    }

    setLoading(true);
    setStatus('idle');
    setStatusMessage('');

    const { serviceId, templateId, publicKey } = siteConfig.emailjs;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: sanitizedPayload.name,
            from_email: sanitizedPayload.email,
            reply_to: sanitizedPayload.email,
            subject: sanitizedPayload.subject,
            message: sanitizedPayload.message,
            to_name: siteConfig.personal.name,
            to_email: contactConfig.email,
          },
          publicKey
        );

        // Mark successful submission
        lastSubmissionRef.current = {
          fingerprint: currentFingerprint,
          timestamp: Date.now(),
        };
        setCooldownRemaining(COOLDOWN_SECONDS);

        setStatus('success');
        setStatusMessage(
          'Thank you! Your message has been sent successfully. Ponmanivasahan will get back to you shortly.'
        );
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
        triggerConfetti();
      } else {
        // Direct mailto dispatch when EmailJS keys are not configured
        const formattedBody = [
          `Name: ${sanitizedPayload.name}`,
          `Email: ${sanitizedPayload.email}`,
          '',
          'Message:',
          sanitizedPayload.message,
        ].join('\n');

        const mailtoUrl = getMailtoUrl(sanitizedPayload.subject, formattedBody);
        window.location.href = mailtoUrl;

        lastSubmissionRef.current = {
          fingerprint: currentFingerprint,
          timestamp: Date.now(),
        };
        setCooldownRemaining(COOLDOWN_SECONDS);

        setStatus('success');
        setStatusMessage(
          `Your email app is opening to send this message to ${contactConfig.email}. Please hit Send in your mail client to complete delivery.`
        );
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      }
    } catch (err: unknown) {
      console.error('[EmailJS error]:', err);
      setStatus('error');
      setStatusMessage(
        'Unable to send message via automated service right now. Please email directly at vasupks01@gmail.com.'
      );
    } finally {
      setLoading(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative font-bold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Get in Touch"
          title="Let's Build Something Together"
          subtitle="Whether you have an internship opportunity, a freelance project, or simply want to connect about software engineering—my inbox is always open."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 max-w-6xl mx-auto">
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-2"
          >
            <div className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 font-bold">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                Contact Information
              </h3>

              <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed">
                Currently open to software engineering internships, entry-level developer roles, and real-world collaboration opportunities.
              </p>

              <div className="space-y-2">
                {/* Email Item */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase text-slate-500">
                        Email Address
                      </div>
                      <a
                        href={getMailtoUrl()}
                        className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        {contactConfig.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={getMailtoUrl()}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
                      title="Compose Email"
                      aria-label="Compose email to vasupks01@gmail.com"
                    >
                      <span>Compose</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      onClick={copyEmail}
                      className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                      title="Copy email to clipboard"
                    >
                      {copiedEmail ? (
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* WhatsApp Direct Messaging */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/80 gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-emerald-900/60 text-emerald-300">
                      <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase text-emerald-300 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                        <span>WhatsApp Direct</span>
                      </div>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-bold text-white hover:text-[#25D366] transition-colors"
                      >
                        +91 63848 62244
                      </a>
                    </div>
                  </div>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Direct message Ponmanivasahan on WhatsApp"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1da850] text-white text-xs font-black transition-all shadow-md shadow-[#25D366]/20 cursor-pointer"
                  >
                    <span>Chat</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </motion.a>
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase text-slate-500">Location</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {siteConfig.personal.location}
                    </div>
                  </div>
                </div>

                {/* Response Time */}
                <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase text-slate-500">
                      Response Window
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      Within 24 Hours
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 font-bold">
                <div className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
                  Professional Profiles
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <motion.a
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    href={contactConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors shadow-sm"
                  >
                    <GithubIcon className="w-4 h-4 shrink-0" />
                    <span>GitHub</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    href={contactConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-xs font-bold text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 transition-colors shadow-sm"
                  >
                    <LinkedinIcon className="w-4 h-4 shrink-0" />
                    <span>LinkedIn</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Direct message on WhatsApp"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-xs font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    href={getMailtoUrl()}
                    aria-label="Send email to Ponmanivasahan"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition-colors shadow-sm"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Email</span>
                  </motion.a>
                </div>
              </div>

              {/* Privacy & Security Badge */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 font-bold">
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Encrypted SSL & Privacy Protected</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPrivacyModal(true)}
                  className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 underline cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Privacy Notice</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-bold">
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4">
                Send a Direct Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3 font-bold" noValidate>
                {/* Honeypot field (hidden from legitimate users, populated by naive bots) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_hp">Do not fill this field</label>
                  <input
                    id="website_hp"
                    type="text"
                    name="website_hp"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {/* Name Field */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <span className="text-[10px] text-slate-400">
                        {formData.name.length}/{MAX_NAME_LENGTH}
                      </span>
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={MAX_NAME_LENGTH}
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        Your Email Address <span className="text-red-500">*</span>
                      </label>
                      <span className="text-[10px] text-slate-400">
                        {formData.email.length}/{MAX_EMAIL_LENGTH}
                      </span>
                    </div>
                    <input
                      type="email"
                      required
                      maxLength={MAX_EMAIL_LENGTH}
                      placeholder="e.g. alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* Subject Field */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <span className="text-[10px] text-slate-400">
                      {formData.subject.length}/{MAX_SUBJECT_LENGTH}
                    </span>
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={MAX_SUBJECT_LENGTH}
                    placeholder="e.g. Software Engineering Opportunity / Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <span className="text-[10px] text-slate-400">
                      {formData.message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    rows={5}
                    required
                    maxLength={MAX_MESSAGE_LENGTH}
                    placeholder="Describe your project, opportunity, or questions in detail..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  />
                </div>

                {/* Feedback notifications */}
                {status === 'success' && (
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-300 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Submit button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading || cooldownRemaining > 0}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-black text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : cooldownRemaining > 0 ? (
                    <>
                      <Clock className="w-4 h-4" />
                      <span>Cooldown Active ({cooldownRemaining}s)</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 font-bold pt-1">
                  Protected with client validation, honeypot traps, and rate limiting cooldown.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      <AnimatePresence>
        {showPrivacyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-none font-bold space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <h4 className="text-lg font-black">Privacy Notice</h4>
                </div>
                <button
                  onClick={() => setShowPrivacyModal(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  <strong>Data Minimization:</strong> This portfolio only collects your name, email address, subject, and message when you voluntarily submit the contact form.
                </p>
                <p>
                  <strong>Purpose of Processing:</strong> Your submission is routed strictly to Ponmanivasahan T's personal developer inbox via EmailJS solely to respond to your inquiry or professional opportunity.
                </p>
                <p>
                  <strong>No Tracking or Third-Party Profiling:</strong> We do not use tracking cookies, analytics pixels, or behavioral tracking scripts. No user credentials or session identifiers are stored in localStorage or cookies.
                </p>
                <p>
                  <strong>Transmission Security:</strong> All form transmissions occur over encrypted TLS/HTTPS.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setShowPrivacyModal(false)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-xs hover:opacity-90 transition-opacity"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
