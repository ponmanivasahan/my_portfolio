import { contactConfig, getWhatsAppUrl, getMailtoUrl } from './contact';

export const siteConfig = {
  personal: {
    name: 'Ponmanivasahan T',
    shortName: 'Ponmanivasahan',
    initials: 'T',
    title: 'Full Stack Developer | Software Developer | Problem Solver',
    tagline: 'Turning Ideas Into Real-World Digital Solutions.',
    bio: 'B.Tech student at Bannari Amman Institute of Technology with a deep drive for full-stack engineering, scalable system architecture, and real-world problem solving. Experienced in building production web applications, automated business platforms, mobile workflows, and exploring AI-assisted concepts.',
    email: contactConfig.email,
    location: contactConfig.location,
    education: 'Bannari Amman Institute of Technology',
    status: 'Available for Opportunities',
    currentlyLearning: 'Advanced React, AI Integration & Architecture',
    avatarUrl: '/profile.png',
  },
  whatsapp: {
    number: contactConfig.whatsappNumber,
    greeting: contactConfig.whatsappGreeting,
    getLink(): string {
      return getWhatsAppUrl();
    },
  },
  social: {
    github: contactConfig.githubUrl,
    linkedin: contactConfig.linkedinUrl,
    email: getMailtoUrl(),
    get whatsapp(): string {
      return getWhatsAppUrl();
    },
  },
  seo: {
    title: 'Ponmanivasahan T | Full Stack Developer & Software Engineer',
    description: 'Personal developer portfolio of Ponmanivasahan T – Full Stack Developer, Software Engineer, and Problem Solver from Bannari Amman Institute of Technology. Showcasing real-world deployed platforms like Mosh Automation, Tripzo, and technical engineering milestones.',
    siteUrl: 'https://ponmanivasahan.vercel.app',
    keywords: [
      'Ponmanivasahan',
      'Ponmanivasahan T',
      'Full Stack Developer',
      'Software Developer',
      'React Developer',
      'Mosh Automation',
      'Bannari Amman Institute of Technology',
      'Node.js',
      'TypeScript',
      'Portfolio',
    ],
  },
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_kw8c23k',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_bngm07m',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'GVP7XfRBbZGXDOA0B',
  },
  resume: {
    fileName: 'Ponmanivasahan_T_Full_Stack_Developer_Resume.pdf',
    downloadPath: '/Ponmanivasahan_T_Full_Stack_Developer_Resume.pdf',
  },
};
