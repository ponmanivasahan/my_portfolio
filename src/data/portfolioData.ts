import type {
  Project,
  SkillItem,
  AcademicProject,
  JourneyMilestone,
  Achievement,
  EducationInfo,
  AcademicRecord,
  WorkflowStep,
  DeveloperSetupItem,
  Principle,
  LearningTopic,
} from '../types';

export const projectsData: Project[] = [
  {
    id: 'mosh-automation',
    title: 'Mosh Automation',
    subtitle: 'Industrial Water-Level Monitoring & Motor Automation Platform',
    status: 'Completed',
    category: 'fullstack',
    isFeatured: true,
    image: '/projects/mosh-automation.svg',
    description:
      'A comprehensive full-stack automation platform built for smart water-level monitoring and industrial pump/motor automation with customer and administrative portals.',
    longDescription:
      'Mosh Automation is an end-to-end commercial software suite developed to solve agricultural, domestic, and industrial fluid control challenges. The platform bridges IoT telemetry and customer management, featuring dedicated portals for consumers and admins, dynamic product catalogs, billing estimation, automated PDF invoice generation, and secure Razorpay payment gateway integration.',
    problem:
      'Manual monitoring of water reservoirs and overhead tanks causes power wastage, overflow damage, and unmonitored pump wear. Users lacked a unified system to calculate equipment requirements, book automated hardware, track order statuses, and receive instant digital invoices.',
    solution:
      'Engineered an enterprise-grade web application featuring responsive customer portals, role-based admin controls for catalog and order management, dynamic product configuration, Razorpay checkout, automated PDF invoices, and real-time query resolution.',
    features: [
      'Customer self-service portal with secure authentication',
      'Admin management dashboard for inventory and product updates',
      'Dynamic product catalog with technical specifications',
      'Estimation and customized billing calculator',
      'Automated PDF invoice generation and order receipts',
      'Integrated Razorpay payment gateway for instant transactions',
      'Customer query and technical support ticket system',
      'Customer reviews and rating moderation workflow',
      '100% responsive interface across mobile, tablet, and desktop',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'Razorpay SDK', 'PDF Generation', 'CSS3 / Tailwind'],
    liveUrl: 'https://moshautomation.com',
    githubUrl: 'https://github.com/ponmanivasahan/Mosh_Automation',
    myContribution:
      'Architected the full-stack system, designed the relational database schema in MySQL, implemented REST API endpoints in Express.js, built responsive frontend interfaces in React.js, and integrated Razorpay payments and PDF generation.',
    challenges: [
      'Ensuring reliable PDF generation with server-side dynamic invoice data formatting.',
      'Configuring secure webhook handlers and signature verification for Razorpay payment confirmations.',
      'Optimizing MySQL queries for order histories and product filtering under load.',
    ],
    metrics: [
      { label: 'Status', value: 'Live in Production' },
      { label: 'Architecture', value: 'Full Stack REST' },
      { label: 'Deployment', value: 'Production Web' },
    ],
  },
  {
    id: 'tripzo-tms',
    title: 'Tripzo / Transport Management System',
    subtitle: 'Enterprise Fleet Booking, Driver Workflows & OTP Attendance',
    status: 'In Progress',
    category: 'mobile',
    isFeatured: true,
    image: '/projects/tripzo-tms.svg',
    description:
      'A multi-role mobile transportation management platform designed to automate vehicle bookings, driver duty allocation, OTP verification, and daily transit logistics.',
    longDescription:
      'Tripzo modernizes organizational transit by eliminating paperwork and dispatch confusion. It facilitates on-demand vehicle reservations, automatic driver assignment, secure OTP-based attendance marking, QR ticket validation, and live trip state tracking. Drivers can accept or decline duties with automated allowance calculations and shift schedules.',
    problem:
      'Institutions and logistics managers face delays with manual trip assignments, inaccurate driver attendance logging, lack of live trip updates, and error-prone travel allowance calculations.',
    solution:
      'Developed a Flutter mobile application connected to a Node.js backend and MySQL database with OTP-verified trip starts, real-time status transitions, driver duty dispatch, and QR scanning.',
    features: [
      'Role-based driver and passenger mobile interfaces',
      'OTP-based attendance and trip commencement verification',
      'Instant vehicle booking and route scheduling',
      'Driver assignment and acceptance/rejection workflow',
      'QR code scanning for passenger and vehicle boarding verification',
      'Trip status lifecycle management (Booked, In Transit, Completed)',
      'Automated driver allowance tracking and duty logs',
      'Dynamic duty schedule and notification alerts',
    ],
    technologies: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'QR Scanning', 'OTP Auth'],
    myContribution:
      'Developing the cross-platform Flutter application UI, state management, REST API integration with Node.js backend, and attendance verification workflow.',
    challenges: [
      'Managing reliable asynchronous state synchronization between driver actions and passenger trip status.',
      'Implementing offline-first caching for routes where connectivity is intermittent.',
    ],
    metrics: [
      { label: 'Platform', value: 'Flutter Cross-Platform' },
      { label: 'Security', value: 'OTP & QR Verified' },
      { label: 'Stage', value: 'Active Development' },
    ],
  },
  {
    id: 'timezo',
    title: 'Timezo',
    subtitle: 'Smart Schedule & Operational Time Management Concept',
    status: 'Concept',
    category: 'concept',
    isFeatured: false,
    image: '/projects/timezo.svg',
    description:
      'A sleek, minimalist time and schedule management application concept designed to eliminate scheduling friction and streamline team operational workflows.',
    longDescription:
      'Timezo is conceptualized to solve calendar fragmentation and focus decay. It provides intelligent time blocking, dynamic priority allocation, milestone tracking, and unified sprint schedules for developers and technical teams.',
    problem:
      'Modern developers juggle fragmented tools for tasks, calendar events, and operational reminders, resulting in missed deadlines and cognitive overload.',
    solution:
      'A unified, highly visual dashboard with priority matrices, smart time-slot recommendations, task duration telemetry, and automated calendar notifications.',
    features: [
      'Dynamic schedule builder with visual time blocking',
      'Eisenhower priority matrix integration',
      'Sprint milestone progress indicators',
      'Automated notification reminders for critical deadlines',
      'Exportable agenda summaries and productivity metrics',
    ],
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    myContribution:
      'Researched scheduling friction points, designed interactive prototypes, and engineered responsive frontend dashboard views with TypeScript and Tailwind CSS.',
    challenges: [
      'Designing an intuitive drag-and-drop schedule planner that stays lightweight on mobile screens.',
    ],
    metrics: [
      { label: 'Type', value: 'Product Concept' },
      { label: 'UI Style', value: 'Minimalist & Clean' },
    ],
  },
  {
    id: 'ai-telecaller',
    title: 'AI Telecaller',
    subtitle: 'Intelligent Inbound & Outbound Calling System Architecture',
    status: 'Concept',
    category: 'ai',
    isFeatured: true,
    image: '/projects/ai-telecaller.svg',
    description:
      'An AI-powered voice agent system concept designed to automate high-volume inbound inquiries and outbound customer engagement using text-to-speech and NLP.',
    longDescription:
      'AI Telecaller combines voice synthesis models and conversational intelligence to handle repetitive telecalling workflows like verification calls, event reminders, customer surveys, and initial customer support triage without human latency.',
    problem:
      'Manual telecalling centers incur high staffing costs, experience operator fatigue, and suffer from inconsistent communication quality during peak call campaigns.',
    solution:
      'Constructed a prototype architecture linking React client dashboards with Python/PyTorch voice processing pipelines and Node.js call queue dispatchers for natural automated calling.',
    features: [
      'Automated outbound calling campaign scheduler',
      'Speech-to-text transcription and natural voice synthesis',
      'Context-aware conversational dialogue state manager',
      'Real-time call status and response sentiment logging',
      'Interactive web dashboard for campaign analytics and recordings',
    ],
    technologies: ['React.js', 'Node.js', 'Python', 'PyTorch', 'MySQL', 'WebSockets', 'REST APIs'],
    githubUrl: 'https://github.com/ponmanivasahan/tts_frontend',
    myContribution:
      'Developed the frontend telemetry dashboard in React, researched text-to-speech (TTS) models in Python/PyTorch, and built the audio queue communication layer.',
    challenges: [
      'Minimizing roundtrip latency between user audio stream ingestion, neural inference, and synthetic speech playback.',
    ],
    metrics: [
      { label: 'Domain', value: 'Conversational AI / TTS' },
      { label: 'Core Stack', value: 'React + Node + PyTorch' },
    ],
  },
  {
    id: 'academic-projects',
    title: 'Academic Projects & Algorithms',
    subtitle: 'Data Structures, Graph Traversals & Systems Programming in Python/C++',
    status: 'Completed',
    category: 'academic',
    isFeatured: true,
    image: '/projects/academic-projects.svg',
    description:
      'Verified academic implementations of foundational computer science principles: custom Stack, Queue, Linked Lists, Graph BFS/DFS traversal engines, and directory indexing systems.',
    longDescription:
      'A curated repository of practical systems programming and algorithmic problem-solving projects completed as part of the B.Tech curriculum at Bannari Amman Institute of Technology and competitive programming challenges. Includes custom memory-managed linked lists, graph traversal engines with connected component discovery, student record persistence systems, and 50+ optimized algorithmic implementations.',
    problem:
      'Understanding theoretical computer science requires hands-on implementation from scratch without relying on high-level standard library shortcuts to master pointer manipulation, time complexity trade-offs, and memory layouts.',
    solution:
      'Engineered custom object-oriented data structures and algorithmic suites in Python and C++ with automated unit test suites, complexity benchmarks, and persistent file-based indexing.',
    features: [
      'Custom Stack (LIFO) and Queue (FIFO) with dynamic resizing and boundary checks',
      'Singly and Doubly Linked List engines with cycle detection and list reversal',
      'Graph BFS and DFS traversal algorithms with adjacency list representations',
      'Student Grade Management System with file I/O persistence',
      'Phone Directory Indexer with binary search and prefix matching',
      'Benchmarked 50+ algorithmic problem sets optimizing for O(1) and O(n log n)',
    ],
    technologies: ['Python', 'C++', 'Data Structures', 'Graph Algorithms', 'OOP', 'File I/O'],
    githubUrl: 'https://github.com/ponmanivasahan',
    myContribution:
      'Designed and implemented all algorithms and data structures from scratch, benchmarked execution times, and authored documentation on time/space asymptotic complexity.',
    challenges: [
      'Handling edge cases in node pointer reversal and cycle prevention in doubly linked lists.',
      'Preventing recursion stack overflow in deep graph DFS traversals by implementing iterative equivalents.',
    ],
    metrics: [
      { label: 'DSA Ranking', value: '70th in CCBP 4.0' },
      { label: 'Languages', value: 'Python 3.x & C++17' },
      { label: 'Problems Solved', value: '50+ Algorithmic Sets' },
    ],
  },
  {
    id: 'smart-job-portal',
    title: 'Smart Job Portal',
    subtitle: 'Campus Recruitment & Candidate Skill Match Platform',
    status: 'Idea',
    category: 'concept',
    isFeatured: false,
    image: '/projects/smart-job-portal.svg',
    description:
      'A targeted student placement portal concept linking university talent with prospective recruiters through verified skill assessments and algorithmic profile matching.',
    longDescription:
      'The Smart Job Portal addresses the campus recruitment gap by providing college placement cells with automated student credential verification, company criteria filters, and direct application tracking pipelines.',
    problem:
      'Recruiters sift through hundreds of unverified resumes while college placement offices struggle with spreadsheet-based student eligibility tracking.',
    solution:
      'A structured platform where students maintain verified academic profiles and coding badges, and recruiters apply granular GPA, tech stack, and certification filters.',
    features: [
      'Student profile builder with verified GPA and project showcases',
      'Recruiter recruitment drive management and criteria filtering',
      'Application tracking with automated shortlisting notifications',
      'Interview round scheduling and status notifications',
    ],
    technologies: ['React.js', 'Node.js', 'MySQL', 'REST APIs', 'Tailwind CSS'],
    myContribution:
      'Conceptualized the system workflow, drafted database entity relationship diagrams, and specified recruiter eligibility filtering logic.',
    metrics: [
      { label: 'Target', value: 'Campus Placements' },
      { label: 'Focus', value: 'Skill Verification' },
    ],
  },
  {
    id: 'codefolio-2',
    title: 'Codefolio 2.0',
    subtitle: 'Next-Generation Verified Developer Identity Platform',
    status: 'Concept',
    category: 'concept',
    isFeatured: false,
    image: '/projects/codefolio.svg',
    description:
      'A product concept and pitch architecture for an interactive developer portfolio platform that automatically synchronizes GitHub code commits, badges, and project metrics.',
    longDescription:
      'Codefolio 2.0 rethinks the static resume by converting real Git commits, pull requests, and deployed live URLs into an interactive proof-of-work dashboard tailored for technical recruiters.',
    problem:
      'Traditional resumes fail to showcase true software engineering ability, code quality, and progressive problem-solving skills.',
    solution:
      'Created an identity framework with automated GitHub telemetry, verified milestone badges, live demo embeds, and recruiter analytics.',
    features: [
      'Automated GitHub repo and language breakdown sync',
      'Verified milestone badge credentials',
      'Embedded responsive live project previews',
      'One-click PDF resume generator from live portfolio data',
    ],
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'GitHub REST API'],
    githubUrl: 'https://github.com/ponmanivasahan/codefolio',
    myContribution:
      'Created the product pitch deck, UI mockups, and client-side GitHub telemetry integration prototype.',
    metrics: [
      { label: 'Concept', value: 'Developer Identity' },
      { label: 'Format', value: 'Pitch Deck & Prototype' },
    ],
  },
];

export const skillsData: SkillItem[] = [
  // Programming
  { name: 'C++', category: 'programming', level: 'Core', tags: ['OOP', 'Data Structures', 'Algorithms'] },
  { name: 'Python', category: 'programming', level: 'Core', tags: ['Scripting', 'PyTorch Concepts', 'DSA'] },
  { name: 'JavaScript', category: 'programming', level: 'Advanced', tags: ['ES6+', 'Async/Await', 'DOM'] },
  { name: 'TypeScript', category: 'programming', level: 'Advanced', tags: ['Strong Typing', 'Interfaces', 'Generics'] },

  // Frontend
  { name: 'React.js', category: 'frontend', level: 'Advanced', tags: ['Hooks', 'Context', 'Component Design'] },
  { name: 'Tailwind CSS', category: 'frontend', level: 'Advanced', tags: ['Utility First', 'Responsive UI', 'Modern Design'] },
  { name: 'HTML5', category: 'frontend', level: 'Advanced', tags: ['Semantic Markup', 'Accessibility', 'SEO'] },
  { name: 'CSS3', category: 'frontend', level: 'Advanced', tags: ['Flexbox', 'Grid', 'Transitions & Animations'] },
  { name: 'Bootstrap', category: 'frontend', level: 'Core', tags: ['Grid System', 'Components', 'Quick Layouts'] },

  // Backend
  { name: 'Node.js', category: 'backend', level: 'Core', tags: ['Runtime', 'Event Loop', 'NPM'] },
  { name: 'Express.js', category: 'backend', level: 'Core', tags: ['Routing', 'Middleware', 'REST Controllers'] },
  { name: 'REST APIs', category: 'backend', level: 'Core', tags: ['Endpoint Architecture', 'HTTP Methods', 'JSON'] },

  // Mobile
  { name: 'Flutter', category: 'mobile', level: 'Currently Learning', tags: ['Widgets', 'State Management', 'Mobile UI'] },
  { name: 'Dart', category: 'mobile', level: 'Currently Learning', tags: ['Object-Oriented', 'Async Programming'] },

  // Database
  { name: 'MySQL', category: 'database', level: 'Core', tags: ['Relational Schema', 'Joins', 'Indexes', 'CRUD'] },
  { name: 'SQL', category: 'database', level: 'Core', tags: ['Queries', 'Subqueries', 'Constraints'] },

  // Tools & Platforms
  { name: 'Git', category: 'tools', level: 'Advanced', tags: ['Version Control', 'Branching', 'Merging'] },
  { name: 'GitHub', category: 'tools', level: 'Advanced', tags: ['Repositories', 'Actions', 'Collaboration'] },
  { name: 'VS Code', category: 'tools', level: 'Advanced', tags: ['Debugging', 'Extensions', 'Productivity'] },
  { name: 'Postman', category: 'tools', level: 'Core', tags: ['API Testing', 'Collections', 'Environments'] },
  { name: 'MySQL Workbench', category: 'tools', level: 'Core', tags: ['EER Diagrams', 'Database Administration'] },
  { name: 'AndroidStudio', category: 'tools', level: 'Currently Learning', tags: ['Flutter Dev', 'Emulators', 'SDKs'] },
  { name: 'Vercel', category: 'tools', level: 'Advanced', tags: ['CI/CD', 'Production Deployments', 'Edge Hosting'] },

  // Core Concepts & Practical Engineering
  { name: 'API Integration', category: 'concepts', level: 'Core', tags: ['Axios', 'Fetch', 'Error Handling'] },
  { name: 'Authentication & JWT', category: 'concepts', level: 'Core', tags: ['Token Auth', 'Route Guarding', 'Sessions'] },
  { name: 'PDF Generation', category: 'concepts', level: 'Core', tags: ['Invoices', 'Dynamic Documents', 'Print Styles'] },
  { name: 'Payment Integration', category: 'concepts', level: 'Core', tags: ['Razorpay Checkout', 'Webhooks', 'Orders'] },
  { name: 'Responsive Design', category: 'concepts', level: 'Advanced', tags: ['Mobile First', 'Breakpoints', 'Fluid UX'] },
  { name: 'Debugging & Optimization', category: 'concepts', level: 'Core', tags: ['DevTools', 'Network Tab', 'Performance'] },
];

export const academicProjectsData: AcademicProject[] = [
  {
    id: 'acad-stack-queue',
    title: 'Python Stack & Queue Data Structures',
    topic: 'Data Structures & Algorithms',
    language: 'Python',
    description:
      'Custom object-oriented implementations of Stack (LIFO) and Queue (FIFO) using Python lists and dynamic node references with boundary overflow and underflow validations.',
    conceptsUsed: ['Object-Oriented Programming', 'LIFO / FIFO Logic', 'Exception Handling', 'Dynamic Memory Management'],
    complexity: 'Push/Pop: O(1) time complexity',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
  {
    id: 'acad-linked-list',
    title: 'Singly & Doubly Linked List Engine',
    topic: 'Data Structures',
    language: 'Python / C++',
    description:
      'Engineered complete singly and doubly linked list data structures supporting node insertion at head/tail/index, node deletion, list reversal, cycle detection, and traversal.',
    conceptsUsed: ['Pointer & Reference Manipulation', 'Two-pointer technique', 'Cycle detection (Floyd’s algorithm)', 'Memory Optimization'],
    complexity: 'Traversal: O(n), Insertion/Deletion at head: O(1)',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
  {
    id: 'acad-graph-traversal',
    title: 'Graph BFS & DFS Traversal Suite',
    topic: 'Graph Algorithms',
    language: 'Python',
    description:
      'Implemented graph representation via adjacency lists with Breadth-First Search (queue-based shortest path) and Depth-First Search (recursive & iterative backtrack exploration).',
    conceptsUsed: ['Graph Adjacency Lists', 'Breadth-First Search', 'Depth-First Search', 'Visited State Tracking', 'Connected Components'],
    complexity: 'O(V + E) time, O(V) space',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
  {
    id: 'acad-student-grade',
    title: 'Student Grade & Records Management',
    topic: 'Applied Programming & Systems',
    language: 'Python',
    description:
      'A console-based student database application facilitating student record addition, subject grade calculation, GPA computation, sorting by performance, and file-based persistence.',
    conceptsUsed: ['File I/O Persistence', 'Data Parsing', 'Statistical Computation', 'Modular Function Design'],
    complexity: 'Search: O(n), Sorting: O(n log n)',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
  {
    id: 'acad-phone-directory',
    title: 'Phone Directory & Contact Lookup',
    topic: 'Algorithms & Search Optimization',
    language: 'Python / C++',
    description:
      'A contact management application implementing binary search lookup, prefix-based contact filtering, dynamic record insertion, update routines, and duplicate resolution.',
    conceptsUsed: ['Binary Search', 'Prefix Matching', 'Hash Map Indexing', 'Input Sanitization'],
    complexity: 'Search with Hash Index: O(1) avg; Binary Search: O(log n)',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
  {
    id: 'acad-cart-bill',
    title: 'Online Shopping Cart & Automated Bill Generator',
    topic: 'Commercial Logic & Automation',
    language: 'Python / JavaScript',
    description:
      'An end-to-end shopping cart computation module that calculates dynamic tax rates, item-wise discounts, coupon vouchers, subtotal summations, and formatted invoice receipts.',
    conceptsUsed: ['Business Logic Architecture', 'Discount Rules Engine', 'Formatted String Output', 'State Tracking'],
    complexity: 'Cart Traversal & Summation: O(n)',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
  {
    id: 'acad-digital-signature',
    title: 'Digital Signature & Checksum Generator',
    topic: 'Information Security & Cryptography',
    language: 'Python',
    description:
      'Implementation of cryptographic hashing and verification routines using SHA-256 digests to ensure file integrity and create tamper-evident digital signatures for documents.',
    conceptsUsed: ['Cryptographic Hashing (SHA-256)', 'Data Integrity Verification', 'Byte Stream Processing', 'Tamper Detection'],
    complexity: 'Hash Generation: O(m) where m is byte length',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
  {
    id: 'acad-python-exercises',
    title: 'Comprehensive Python Problem-Solving Suite',
    topic: 'Algorithmic Problem Solving',
    language: 'Python',
    description:
      'A curated collection of over 50+ algorithm exercises spanning string manipulation, matrix rotations, recursion, memoization, sorting routines, and mathematical computations.',
    conceptsUsed: ['Recursion & Memoization', 'Matrix Transformations', 'Array Manipulations', 'Bitwise Operations'],
    complexity: 'Various optimal complexities',
    githubUrl: 'https://github.com/ponmanivasahan',
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'm1',
    title: 'Started Programming Journey',
    period: 'Foundational Phase',
    category: 'Foundation',
    description:
      'Began learning core computer programming concepts, computational logic, variables, loops, and conditional control structures.',
    skillsLearned: ['Logic Building', 'Algorithmic Thinking', 'Problem Decomposition'],
  },
  {
    id: 'm2',
    title: 'Mastered C++ and Python Fundamentals',
    period: 'Language Mastery',
    category: 'Foundation',
    description:
      'Deepened programming proficiency through object-oriented programming (OOP), memory management concepts in C++, and rapid script prototyping in Python.',
    skillsLearned: ['C++', 'Python', 'OOP (Encapsulation, Inheritance, Polymorphism)'],
  },
  {
    id: 'm3',
    title: 'Learned HTML, CSS, and Modern JavaScript',
    period: 'Web Foundations',
    category: 'Foundation',
    description:
      'Explored the web platform: modern semantic HTML5, CSS Flexbox and Grid layouts, responsive UI design, and JavaScript (ES6+, DOM manipulation, fetch APIs).',
    skillsLearned: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Responsive Web Design'],
  },
  {
    id: 'm4',
    title: 'Completed HTML Growth Cycle',
    period: 'Certified Milestone',
    category: 'Certification',
    description:
      'Completed the structured HTML Growth Cycle certification, validating deep understanding of document structures, accessibility guidelines, forms, and browser rendering.',
    skillsLearned: ['Semantic Markup', 'Web Accessibility', 'Form Validations'],
  },
  {
    id: 'm5',
    title: 'Progressed through NxtWave CCBP 4.0 Program',
    period: 'Intensive Upskilling',
    category: 'Milestone',
    description:
      'Enrolled in the competitive CCBP 4.0 curriculum, undergoing rigorous training in computer science foundations, industry standard practices, and coding sprints.',
    skillsLearned: ['Industry Development Standards', 'Full Stack Fundamentals', 'Collaborative Coding'],
  },
  {
    id: 'm6',
    title: 'Completed Data Structures & Algorithms Track',
    period: 'Algorithmic Rigor',
    category: 'Milestone',
    description:
      'Solved extensive problems covering arrays, strings, linked lists, stacks, queues, trees, recursion, sorting, searching, and time/space complexity analysis.',
    skillsLearned: ['DSA', 'Time & Space Complexity Analysis', 'Optimization Techniques'],
  },
  {
    id: 'm7',
    title: 'Achieved 70th Rank in CCBP 4.0 DSA Challenge',
    period: 'Verified Achievement',
    category: 'Milestone',
    highlight: 'Rank 70th in DSA Track',
    description:
      'Secured a prestigious 70th rank among thousands of participating developers in the competitive CCBP 4.0 Data Structures and Algorithms benchmark.',
    skillsLearned: ['Competitive Problem Solving', 'High-Speed Debugging', 'Edge Case Handling'],
  },
  {
    id: 'm8',
    title: 'Transitioned to React.js & Full-Stack Development',
    period: 'Engineering Expansion',
    category: 'Development',
    description:
      'Adopted React.js for component-driven UI architecture, state management with hooks, and built scalable backends utilizing Node.js, Express.js, and MySQL.',
    skillsLearned: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'RESTful API Architecture'],
  },
  {
    id: 'm9',
    title: 'Architected & Deployed Mosh Automation',
    period: 'Production Deployment',
    category: 'Development',
    highlight: 'Production SaaS Platform Live',
    description:
      'Engineered and launched Mosh Automation (https://moshautomation.com), delivering real-world value with dynamic customer portals, admin tools, Razorpay integration, and PDF invoice generation.',
    skillsLearned: ['End-to-End System Design', 'Razorpay Payments', 'Production Deployment', 'Real Client Delivery'],
  },
  {
    id: 'm10',
    title: 'Engineered Transport Management System (Tripzo)',
    period: 'Operational Logistics',
    category: 'Development',
    description:
      'Spearheaded the development of Tripzo to streamline transportation logistics with driver duty workflows, OTP attendance verification, and vehicle dispatching.',
    skillsLearned: ['Operational Logistics Workflows', 'OTP Authentication', 'Duty Schedule Logic'],
  },
  {
    id: 'm11',
    title: 'Explored Flutter Mobile App Development',
    period: 'Cross-Platform Mobile',
    category: 'Development',
    description:
      'Expanded development toolkit into mobile engineering by adopting Flutter and Dart to construct high-performance native apps for Android and iOS.',
    skillsLearned: ['Flutter SDK', 'Dart', 'Mobile Lifecycle Management', 'Native UI Components'],
  },
  {
    id: 'm12',
    title: 'Explored AI-Powered Application Architectures',
    period: 'Forward Horizons',
    category: 'Milestone',
    description:
      'Researched and prototyped AI systems including AI Telecaller (voice synthesis & automated speech pipelines) and developer platform concepts like Codefolio 2.0.',
    skillsLearned: ['Speech Synthesis / TTS', 'PyTorch Concepts', 'AI Model Integration'],
  },
];

export const achievementsData: Achievement[] = [
  {
    id: 'ach-dsa-rank',
    title: 'CCBP 4.0 DSA – 70th Rank',
    issuer: 'NxtWave CCBP 4.0',
    date: 'Verified Learning Milestone',
    badgeText: 'Top 70 Rank',
    description:
      'Ranked 70th out of a massive competitive pool of engineering students in the CCBP 4.0 Data Structures and Algorithms Track, demonstrating high problem-solving velocity and algorithmic rigor.',
  },
  {
    id: 'ach-html-growth',
    title: 'HTML Growth Cycle Certification',
    issuer: 'Technical Learning Platform',
    date: 'Verified Completion',
    badgeText: 'Growth Cycle Verified',
    description:
      'Certified for completing the comprehensive HTML Growth Cycle, establishing mastery in modern web semantics, structural accessibility, form validations, and clean DOM structuring.',
  },
  {
    id: 'ach-fullstack-delivery',
    title: 'Production SaaS Delivery – Mosh Automation',
    issuer: 'Commercial Deployment Milestone',
    date: 'Production Deployed',
    badgeText: 'Production Deployment',
    description:
      'Successfully architected, coded, and deployed a live commercial product platform at moshautomation.com handling automated customer workflows, billings, and Razorpay transactions.',
    verificationUrl: 'https://moshautomation.com',
  },
];

export const educationData: EducationInfo = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Engineering & Technology',
  institution: 'Bannari Amman Institute of Technology',
  location: 'Sathyamangalam, Tamil Nadu, India',
  period: 'Undergraduate Program',
  cgpa: '8.06 / 10.0',
  description:
    'Pursuing a comprehensive curriculum in Computer Science & Engineering fundamentals, focusing on hands-on software development, algorithmic problem solving, database management, and emerging digital technologies.',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (C++ & Python)',
    'Database Management Systems (MySQL / Relational Design)',
    'Computer Networks & Protocols',
    'Operating Systems & System Architecture',
    'Web Technologies & RESTful Systems',
    'Software Engineering Methodologies',
  ],
  achievements: [
    'Maintained a consistent academic record with 8.06 CGPA',
    'Active participant in coding challenges and technical symposiums',
    'Applied theoretical algorithms into real production web projects like Mosh Automation',
    'Spearheaded development of campus logistics and transport management concepts',
  ],
};

export const academicRecords: AcademicRecord[] = [
  {
    id: 'btech',
    level: 'Undergraduate Degree',
    levelBadge: 'B.Tech',
    institution: 'Bannari Amman Institute of Technology',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Engineering & Technology',
    scoreLabel: 'Cumulative CGPA',
    scoreValue: '8.06 / 10.0',
    cgpa: '8.06 / 10.0',
    location: 'Sathyamangalam, Tamil Nadu, India',
    period: 'Undergraduate Program',
    description:
      'Pursuing a comprehensive curriculum in Computer Science & Engineering fundamentals, focusing on hands-on software development, algorithmic problem solving, database management, and emerging digital technologies.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (C++ & Python)',
      'Database Management Systems (MySQL / Relational Design)',
      'Computer Networks & Protocols',
      'Operating Systems & System Architecture',
      'Web Technologies & RESTful Systems',
      'Software Engineering Methodologies',
    ],
    achievements: [
      'Maintained a consistent academic record with 8.06 CGPA',
      'Active participant in coding challenges and technical symposiums',
      'Applied theoretical algorithms into real production web projects like Mosh Automation',
      'Spearheaded development of campus logistics and transport management concepts',
    ],
  },
  {
    id: '12th-standard',
    level: 'Higher Secondary School',
    levelBadge: '12th Standard',
    institution: 'Veveham Matric Higher Secondary School',
    degree: 'Higher Secondary (12th Standard)',
    scoreLabel: 'Total Marks & Percentage',
    scoreValue: '573 / 600',
    totalMarks: '573 / 600',
    percentage: '95.5%',
    description:
      'Completed Higher Secondary education with distinction, demonstrating academic excellence in mathematics, physical sciences, and analytical studies.',
    achievements: [
      'Secured 573 / 600 total marks (95.5%)',
      'Demonstrated high proficiency in mathematical problem solving and science foundations',
    ],
  },
  {
    id: '10th-standard',
    level: 'Secondary School',
    levelBadge: '10th Standard',
    institution: 'Government Higher Secondary School',
    degree: 'Secondary School (10th Standard)',
    scoreLabel: 'Total Marks & Percentage',
    scoreValue: '404 / 500',
    totalMarks: '404 / 500',
    percentage: '80.8%',
    description:
      'Completed foundational secondary education with strong analytical discipline and competitive academic performance.',
    achievements: [
      'Secured 404 / 500 total marks (80.8%)',
      'Established core foundation in science, mathematics, and analytical reasoning',
    ],
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: 1,
    title: 'Understand the Problem',
    description: 'Deconstruct the user requirements, edge cases, business constraints, and core user pain points.',
    details: ['Requirement gathering', 'Stakeholder alignment', 'Constraint analysis'],
    icon: 'Search',
  },
  {
    step: 2,
    title: 'Plan the Solution',
    description: 'Map out the technical architecture, data structures, component hierarchy, and database schemas.',
    details: ['System architecture diagram', 'Data schema design', 'Milestone definition'],
    icon: 'Layers',
  },
  {
    step: 3,
    title: 'Design the Interface',
    description: 'Draft wireframes, design intuitive user flows, and establish clean visual hierarchies with responsive layouts.',
    details: ['Component wireframing', 'UX user flow mapping', 'Accessible color contrast'],
    icon: 'Palette',
  },
  {
    step: 4,
    title: 'Develop the Frontend',
    description: 'Build modular, reusable React/TypeScript components with clean Tailwind CSS styling and smooth micro-interactions.',
    details: ['Component composition', 'Type-safe props', 'Framer Motion animations'],
    icon: 'Code2',
  },
  {
    step: 5,
    title: 'Integrate APIs & Databases',
    description: 'Connect REST endpoints, manage asynchronous state, implement authentication, and link MySQL databases.',
    details: ['REST API integration', 'Relational database queries', 'JWT / Auth safeguards'],
    icon: 'Database',
  },
  {
    step: 6,
    title: 'Test Functionality',
    description: 'Validate responsive behavior across devices, verify edge cases, and test API failure states.',
    details: ['Mobile & tablet viewport tests', 'Form validation checks', 'Network failure fallbacks'],
    icon: 'CheckCircle2',
  },
  {
    step: 7,
    title: 'Debug and Optimize',
    description: 'Profile bundle sizes, eliminate unnecessary re-renders, optimize database queries, and polish UI transitions.',
    details: ['Console audit & error fixes', 'Lighthouse optimization', 'Code refactoring'],
    icon: 'Wrench',
  },
  {
    step: 8,
    title: 'Deploy the Application',
    description: 'Configure automated CI/CD pipelines, configure custom domains, set environment variables, and launch to Vercel/production.',
    details: ['Vercel deployment setup', 'Environment variable security', 'Production build verification'],
    icon: 'Rocket',
  },
  {
    step: 9,
    title: 'Improve Based on Feedback',
    description: 'Monitor user behavior, collect feedback, iterate on usability, and release continuous updates.',
    details: ['User telemetry review', 'Feature iteration', 'Continuous codebase evolution'],
    icon: 'TrendingUp',
  },
];

export const developerSetup: DeveloperSetupItem[] = [
  {
    category: 'Workstation & Hardware',
    items: [
      { name: 'MacBook Air', description: 'Primary development workstation powering daily engineering sprints and builds.', tag: 'Hardware' },
      { name: 'macOS & Zsh Terminal', description: 'Unix-based environment customized with robust aliases, git shortcuts, and homebrew tooling.', tag: 'Operating System' },
    ],
  },
  {
    category: 'Code Editors & Tooling',
    items: [
      { name: 'Visual Studio Code', description: 'Configured with TypeScript, Tailwind CSS IntelliSense, ESLint, and Prettier.', tag: 'Editor' },
      { name: 'Android Studio', description: 'Emulators, Flutter SDK tooling, and Android build environment configuration.', tag: 'Mobile IDE' },
      { name: 'Git & GitHub', description: 'Branching, PRs, semantic commit history, and automated GitHub workflows.', tag: 'Version Control' },
    ],
  },
  {
    category: 'API & Database Utilities',
    items: [
      { name: 'Postman', description: 'API contract testing, REST endpoint debugging, and payload validation.', tag: 'Testing' },
      { name: 'MySQL Workbench', description: 'Database schema modeling, EER diagram inspection, and query execution.', tag: 'Database Tool' },
    ],
  },
];

export const workingPrinciples: Principle[] = [
  {
    title: 'Write Clean & Maintainable Code',
    description: 'Code is read far more often than it is written. Prioritize clarity, meaningful naming, modular architecture, and strong typing.',
    icon: 'Code',
  },
  {
    title: 'Prefer Simple & Understandable UI',
    description: 'A great interface gets out of the user’s way. Minimize cognitive overhead, prioritize clarity, and maintain visual consistency.',
    icon: 'Layout',
  },
  {
    title: 'Focus on Real-World Usability',
    description: 'Software exists to solve real problems for real people. Validate features against actual user workflows, not vanity requirements.',
    icon: 'Sparkles',
  },
  {
    title: 'Test Before Deployment',
    description: 'Prevent production defects by verifying edge cases, error fallbacks, responsive viewports, and payload integrity beforehand.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Learn Continuously',
    description: 'Technology changes rapidly. Stay humble, read documentation, explore emerging frameworks, and build hands-on prototypes.',
    icon: 'BookOpen',
  },
  {
    title: 'Solve Problems Systematically',
    description: 'Break complex engineering challenges into small, testable, deterministic increments rather than making hasty assumptions.',
    icon: 'Compass',
  },
];

export const currentlyLearningData: LearningTopic[] = [
  {
    title: 'Advanced React Patterns & Performance',
    progressStatus: 'Hands-on Practice',
    focus: 'React Server Components concepts, custom hooks composition, memoization strategies, and render profiling.',
    tags: ['React 19', 'Custom Hooks', 'Concurrency', 'Render Optimization'],
  },
  {
    title: 'TypeScript System Design',
    progressStatus: 'Active Exploration',
    focus: 'Advanced generic constraints, mapped types, conditional types, and scalable enterprise application typing.',
    tags: ['Generics', 'Utility Types', 'Strict Typing', 'API Type Safety'],
  },
  {
    title: 'Flutter Cross-Platform Architecture',
    progressStatus: 'Active Exploration',
    focus: 'State management patterns, native platform channels, offline persistence, and seamless mobile UX.',
    tags: ['Flutter', 'Dart', 'Mobile UI', 'Offline Sync'],
  },
  {
    title: 'Backend Microservices & Architecture',
    progressStatus: 'Hands-on Practice',
    focus: 'Scalable RESTful microservices, asynchronous messaging, middleware error pipelines, and token authentication.',
    tags: ['Node.js', 'Express', 'JWT', 'REST Architecture'],
  },
  {
    title: 'Database Query Optimization & Indexing',
    progressStatus: 'Deep Dive',
    focus: 'B-tree index tuning, EXPLAIN plan analysis, schema normalization, and relational transaction integrity.',
    tags: ['MySQL', 'Indexing', 'Query Optimization', 'Transactions'],
  },
  {
    title: 'AI Integration & Modern LLM Workflows',
    progressStatus: 'Deep Dive',
    focus: 'Integrating LLM APIs, prompt engineering pipelines, speech-to-text models, and voice automation agents.',
    tags: ['PyTorch Basics', 'TTS Voice Models', 'API Integration', 'AI Agents'],
  },
];
