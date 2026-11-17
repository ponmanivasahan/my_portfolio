export const siteConfig = {
  personal: {
    name: 'Ponmanivasahan T',
    shortName: 'Ponmanivasahan',
    initials: 'T',
    title: 'Full Stack Developer | Software Developer | Problem Solver',
    tagline: 'Turning Ideas Into Real-World Digital Solutions.',
    bio: 'B.Tech student at Bannari Amman Institute of Technology with a deep drive for full-stack engineering, scalable system architecture, and real-world problem solving. Experienced in building production web applications, automated business platforms, mobile workflows, and exploring AI-assisted concepts.',
    email: 'vasupks01@gmail.com',
    location: 'Tamil Nadu, India',
    education: 'Bannari Amman Institute of Technology',
    status: 'Available for Opportunities',
    currentlyLearning: 'Advanced React, AI Integration & Architecture',
    avatarUrl: '/profile.png',
  },
  whatsapp: {
    number: import.meta.env.VITE_WHATSAPP_NUMBER || '', // Centrally configurable; unconfirmed phone numbers are never hardcoded
    greeting: 'Hello Ponmanivasahan, I saw your developer portfolio and would like to connect with you regarding an opportunity.',
    getLink(): string {
      const encoded = encodeURIComponent(this.greeting);
      const clean = (this.number || '').replace(/[^0-9]/g, '');
      return clean ? `https://wa.me/${clean}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
    },
  },
  social: {
    github: 'https://github.com/ponmanivasahan',
    linkedin: 'https://www.linkedin.com/in/ponmanivasahan/',
    email: 'mailto:vasupks01@gmail.com',
    get whatsapp(): string {
      const greeting = encodeURIComponent(
        'Hello Ponmanivasahan, I saw your developer portfolio and would like to connect with you regarding an opportunity.'
      );
      const num = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^0-9]/g, '');
      return num ? `https://wa.me/${num}?text=${greeting}` : `https://wa.me/?text=${greeting}`;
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
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
  resume: {
    fileName: 'Ponmanivasahan_T_Full_Stack_Developer_Resume.pdf',
    downloadPath: '/Ponmanivasahan_T_Full_Stack_Developer_Resume.pdf',
  },
};
