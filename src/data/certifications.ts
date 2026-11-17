export interface Certification {
  id: string;
  certificateId: string;
  title: string;
  issuer: string;
  issueDate: string;
  skills: string[];
  verificationUrl: string;
  pdfUrl: string;
  thumbnailUrl: string;
  description: string;
}

export const certificationsData: Certification[] = [
  {
    id: 'build-your-own-responsive-website',
    certificateId: 'JDSTKZOCRS',
    title: 'Build Your Own Responsive Website',
    issuer: 'NXTWAVE CCBP 4.0 Academy',
    issueDate: 'February 24, 2026',
    skills: ['Bootstrap', 'Flexbox'],
    verificationUrl:
      'https://certificates.ccbp.in/academy/build-your-own-responsive-website?id=JDSTKZOCRS',
    pdfUrl: '/certificates/build-your-own-responsive-website.pdf',
    thumbnailUrl: '/certificates/build-your-own-responsive-website.png',
    description:
      'Demonstrated practical proficiency in engineering responsive, multi-device web user interfaces using CSS Flexbox, modern layout principles, and the Bootstrap grid system.',
  },
  {
    id: 'programming-foundations-with-python',
    certificateId: 'KMJESDSXZM',
    title: 'Programming Foundations with Python',
    issuer: 'NXTWAVE CCBP 4.0 Academy',
    issueDate: 'June 14, 2026',
    skills: ['Python'],
    verificationUrl:
      'https://certificates.ccbp.in/academy/programming-foundations-with-python?id=KMJESDSXZM',
    pdfUrl: '/certificates/programming-foundations-with-python.pdf',
    thumbnailUrl: '/certificates/programming-foundations-with-python.png',
    description:
      'Certified for algorithmic programming foundations in Python, including control flow, functions, modular application development, and problem solving.',
  },
  {
    id: 'build-your-own-static-website',
    certificateId: 'MCGFESRIYY',
    title: 'Build Your Own Static Website',
    issuer: 'NXTWAVE CCBP 4.0 Academy',
    issueDate: 'January 26, 2026',
    skills: ['HTML', 'CSS', 'Bootstrap'],
    verificationUrl:
      'https://certificates.ccbp.in/academy/static-website?id=MCGFESRIYY',
    pdfUrl: '/certificates/build-your-own-static-website.pdf',
    thumbnailUrl: '/certificates/build-your-own-static-website.png',
    description:
      'Certified in semantic HTML5 markup, modern CSS styling, layout structuring, responsive navigation, and web development fundamentals.',
  },
  {
    id: 'introduction-to-databases',
    certificateId: 'ZGWNPEZRDY',
    title: 'Introduction to Databases',
    issuer: 'NXTWAVE CCBP 4.0 Academy',
    issueDate: 'March 08, 2026',
    skills: ['SQL', 'Database Fundamentals'],
    verificationUrl:
      'https://certificates.ccbp.in/academy/introduction-to-databases?id=ZGWNPEZRDY',
    pdfUrl: '/certificates/introduction-to-databases.pdf',
    thumbnailUrl: '/certificates/introduction-to-databases.png',
    description:
      'Demonstrated competencies in relational database systems, SQL query composition, schema design, relational integrity constraints, and database fundamentals.',
  },
];
