import PDFDocument from 'pdfkit';
import fs from 'fs';

export async function generateResume(outputPath) {
  return new Promise((resolve, reject) => {
    // Standard A4: 595.28 x 841.89 points
    const PAGE_WIDTH = 595.28;
    const PAGE_HEIGHT = 841.89;
    const MARGIN_LEFT = 45;
    const MARGIN_RIGHT = 45;
    const MARGIN_TOP = 42;
    const MARGIN_BOTTOM = 42;
    const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT; // 505.28 pt

    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_LEFT, right: MARGIN_RIGHT },
      autoFirstPage: true,
      compress: false, // Pure raw text stream for 100% reliable ATS parsing
      info: {
        Title: 'Ponmanivasahan T - Full Stack Developer Resume',
        Author: 'Ponmanivasahan T',
        Subject: 'Full Stack Developer & Software Engineer Resume',
        Keywords: 'Full Stack Developer, React, Node.js, TypeScript, Software Engineer, Portfolio, Bannari Amman Institute of Technology',
      },
    });

    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);

    // Color definitions
    const COLOR_TEXT = '#111827'; // Dark neutral
    const COLOR_MUTED = '#4B5563'; // Neutral grey
    const COLOR_RULE = '#D1D5DB'; // Crisp light grey rule
    const COLOR_LINK = '#1D4ED8'; // Professional clickable blue

    // Helper: Draw Section Heading
    function drawSectionHeading(title) {
      doc.moveDown(0.65);
      doc
        .font('Helvetica-Bold')
        .fontSize(11.5)
        .fillColor(COLOR_TEXT)
        .text(title.toUpperCase(), MARGIN_LEFT, doc.y, {
          characterSpacing: 0.5,
          lineBreak: true,
        });

      doc.moveDown(0.18);
      const ruleY = doc.y;
      doc
        .strokeColor(COLOR_RULE)
        .lineWidth(0.75)
        .moveTo(MARGIN_LEFT, ruleY)
        .lineTo(MARGIN_LEFT + CONTENT_WIDTH, ruleY)
        .stroke();

      doc.moveDown(0.35);
    }

    // Helper: Draw Bullet Point with True Hanging Indent
    function drawBullet(text) {
      const bulletIndent = 14;
      const textWidth = CONTENT_WIDTH - bulletIndent;
      const startY = doc.y;

      // Bullet dot
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor(COLOR_TEXT)
        .text('•', MARGIN_LEFT, startY, {
          width: bulletIndent,
          lineBreak: false,
        });

      // Text body with hanging indentation
      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor(COLOR_TEXT)
        .text(text, MARGIN_LEFT + bulletIndent, startY, {
          width: textWidth,
          lineGap: 2.2,
          align: 'left',
        });

      doc.moveDown(0.22);
    }

    // ==========================================
    // PAGE 1: HEADER, SUMMARY, SKILLS, PRODUCTION PROJECTS (1 & 2)
    // ==========================================

    // 1. HEADER (NAME & CONTACT INFORMATION)
    // Consistently Left-Aligned to prevent text collision
    doc
      .font('Helvetica-Bold')
      .fontSize(20)
      .fillColor(COLOR_TEXT)
      .text('PONMANIVASAHAN T', MARGIN_LEFT, doc.y, {
        align: 'left',
        characterSpacing: 0.5,
      });

    doc.moveDown(0.18);

    doc
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .fillColor(COLOR_MUTED)
      .text('Full Stack Developer  |  Software Engineer', MARGIN_LEFT, doc.y, {
        align: 'left',
      });

    doc.moveDown(0.25);

    // Contact line 1: Location & Email (Left-aligned, zero overlap)
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(COLOR_TEXT)
      .text('Location: Tamil Nadu, India    |    Email: ', MARGIN_LEFT, doc.y, {
        continued: true,
        align: 'left',
      })
      .fillColor(COLOR_LINK)
      .text('vasupks01@gmail.com', {
        link: 'mailto:vasupks01@gmail.com',
        underline: true,
        continued: false,
      });

    doc.moveDown(0.15);

    // Contact line 2: GitHub & LinkedIn (Left-aligned, clickable links)
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(COLOR_TEXT)
      .text('GitHub: ', MARGIN_LEFT, doc.y, {
        continued: true,
        align: 'left',
      })
      .fillColor(COLOR_LINK)
      .text('github.com/ponmanivasahan', {
        link: 'https://github.com/ponmanivasahan',
        underline: true,
        continued: true,
      })
      .fillColor(COLOR_TEXT)
      .text('    |    LinkedIn: ', {
        continued: true,
        underline: false,
      })
      .fillColor(COLOR_LINK)
      .text('linkedin.com/in/ponmanivasahan', {
        link: 'https://linkedin.com/in/ponmanivasahan',
        underline: true,
        continued: false,
      });

    doc.moveDown(0.35);
    const headerRuleY = doc.y;
    doc
      .strokeColor(COLOR_RULE)
      .lineWidth(0.75)
      .moveTo(MARGIN_LEFT, headerRuleY)
      .lineTo(MARGIN_LEFT + CONTENT_WIDTH, headerRuleY)
      .stroke();

    // 2. PROFESSIONAL SUMMARY
    drawSectionHeading('Professional Summary');

    const summaryText =
      'Results-driven Full Stack Developer and B.Tech student at Bannari Amman Institute of Technology (CGPA: 8.06/10.0) with demonstrated production experience designing, building, and deploying scalable full-stack web applications and REST APIs. Creator of Mosh Automation (moshautomation.com), an IoT automation platform featuring a dynamic quotation calculator, customer self-service portal, Razorpay payment gateway integration, and automated PDF invoice generation. Skilled in React.js, TypeScript, Node.js, Express.js, MySQL relational database design, Flutter mobile development, and core Data Structures and Algorithms.';

    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(COLOR_TEXT)
      .text(summaryText, MARGIN_LEFT, doc.y, {
        width: CONTENT_WIDTH,
        lineGap: 2.2,
        align: 'left',
      });

    // 3. TECHNICAL SKILLS
    drawSectionHeading('Technical Skills');

    const skillsData = [
      { label: 'Programming Languages:', value: 'JavaScript (ES6+), TypeScript, C++, Python, Dart, SQL' },
      { label: 'Frontend Development:', value: 'React.js, Tailwind CSS, HTML5, CSS3, Responsive Design, Component Architecture' },
      { label: 'Backend & APIs:', value: 'Node.js, Express.js, RESTful API Development, Secure Webhooks, JWT Authentication' },
      { label: 'Databases & Storage:', value: 'MySQL, Relational Schema Design, Query Optimization, Transaction Management' },
      { label: 'Mobile & Cloud Deployment:', value: 'Flutter, Android Development, Vercel Edge Deployment, Git, GitHub' },
      { label: 'Core Competencies:', value: 'Data Structures & Algorithms (DSA), Razorpay Payment Gateway, Automated PDF Generation' },
    ];

    const labelColWidth = 145;
    skillsData.forEach((skill) => {
      const rowY = doc.y;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor(COLOR_TEXT)
        .text(skill.label, MARGIN_LEFT, rowY, {
          width: labelColWidth,
          lineBreak: false,
        });

      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor(COLOR_TEXT)
        .text(skill.value, MARGIN_LEFT + labelColWidth, rowY, {
          width: CONTENT_WIDTH - labelColWidth,
          lineGap: 2.0,
        });

      doc.moveDown(0.18);
    });

    // 4. PROFESSIONAL / PRODUCTION PROJECTS (PART 1)
    drawSectionHeading('Professional & Production Projects');

    // Project 1: Mosh Automation
    doc
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text('Mosh Automation — Commercial IoT Water Monitoring & Motor Automation Platform', MARGIN_LEFT, doc.y, {
        width: CONTENT_WIDTH,
        lineGap: 1.5,
      });

    doc.moveDown(0.12);

    // Dedicated Status & Live Link Line (Separated to eliminate overlap)
    doc
      .font('Helvetica-Bold')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('Status: ', MARGIN_LEFT, doc.y, { continued: true })
      .font('Helvetica')
      .text('Production    |    Live Platform: ', { continued: true })
      .font('Helvetica-Bold')
      .fillColor(COLOR_LINK)
      .text('moshautomation.com', {
        link: 'https://moshautomation.com',
        underline: true,
        continued: false,
      });

    doc.moveDown(0.12);

    // Tech Stack Line
    doc
      .font('Helvetica-Bold')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('Tech Stack: ', MARGIN_LEFT, doc.y, { continued: true })
      .font('Helvetica')
      .fillColor(COLOR_TEXT)
      .text('React.js, Node.js, Express.js, MySQL, REST APIs, Razorpay API, PDF Invoice Engine, Vercel', {
        width: CONTENT_WIDTH,
        continued: false,
      });

    doc.moveDown(0.25);

    const moshBullets = [
      'Architected and deployed a commercial full-stack web platform serving residential and agricultural water management operations.',
      'Engineered customer self-service portal with dynamic quotation calculator enabling instant component selection and pricing calculation.',
      'Integrated Razorpay payment gateway with server-side webhook signature verification for secure automated transaction processing.',
      'Built automated server-side PDF invoice generation dispatched upon successful transactions, replacing manual billing workflows.',
      'Developed administrative dashboard providing real-time inventory management, customer record tracking, and dispatch monitoring.',
    ];
    moshBullets.forEach((bullet) => drawBullet(bullet));

    doc.moveDown(0.35);

    // Project 2: Tripzo
    doc
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text('Tripzo — Fleet Transit & Passenger Scheduling Application', MARGIN_LEFT, doc.y, {
        width: CONTENT_WIDTH,
        lineGap: 1.5,
      });

    doc.moveDown(0.12);

    doc
      .font('Helvetica-Bold')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('Status: ', MARGIN_LEFT, doc.y, { continued: true })
      .font('Helvetica')
      .text('In Progress (Active Development)    |    Architecture: ', { continued: true })
      .font('Helvetica')
      .text('Cross-Platform Mobile & REST Services', { continued: false });

    doc.moveDown(0.12);

    doc
      .font('Helvetica-Bold')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('Tech Stack: ', MARGIN_LEFT, doc.y, { continued: true })
      .font('Helvetica')
      .fillColor(COLOR_TEXT)
      .text('Flutter, Dart, Node.js, Express.js, MySQL, REST APIs, QR Code Scanner', {
        width: CONTENT_WIDTH,
        continued: false,
      });

    doc.moveDown(0.25);

    const tripzoBullets = [
      'Developing cross-platform mobile application to streamline passenger ticketing, route navigation, and bus fleet transit workflows.',
      'Implemented OTP attendance verification and digital QR code ticketing validation for rapid boarding and conductor workflows.',
      'Designed normalized MySQL relational schemas and RESTful backend services for real-time seat tracking and schedule dispatches.',
    ];
    tripzoBullets.forEach((bullet) => drawBullet(bullet));

    // ==========================================
    // PAGE 2: RUNNING HEADER, TELECALLER, ACADEMIC, EDUCATION, ACHIEVEMENTS
    // ==========================================
    doc.addPage();

    // Running Header for Page 2
    doc
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .fillColor(COLOR_TEXT)
      .text('PONMANIVASAHAN T', MARGIN_LEFT, doc.y, { continued: true })
      .font('Helvetica')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('   |   vasupks01@gmail.com   |   github.com/ponmanivasahan', { align: 'right' });

    doc.moveDown(0.15);
    const p2HeaderRuleY = doc.y;
    doc
      .strokeColor(COLOR_RULE)
      .lineWidth(0.5)
      .moveTo(MARGIN_LEFT, p2HeaderRuleY)
      .lineTo(MARGIN_LEFT + CONTENT_WIDTH, p2HeaderRuleY)
      .stroke();

    doc.moveDown(0.25);

    // Project 3: AI Telecaller (Continued Projects Section)
    drawSectionHeading('Professional & Production Projects (Continued)');
    doc
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text('AI Telecaller — Automated Conversational Telephony & Speech Agent', MARGIN_LEFT, doc.y, {
        width: CONTENT_WIDTH,
        lineGap: 1.5,
      });

    doc.moveDown(0.12);

    doc
      .font('Helvetica-Bold')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('Status: ', MARGIN_LEFT, doc.y, { continued: true })
      .font('Helvetica')
      .text('Concept / Research Prototype', { continued: false });

    doc.moveDown(0.12);

    doc
      .font('Helvetica-Bold')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('Tech Stack: ', MARGIN_LEFT, doc.y, { continued: true })
      .font('Helvetica')
      .fillColor(COLOR_TEXT)
      .text('React.js, Node.js, Python, Speech Synthesis API, WebSockets, REST APIs', {
        width: CONTENT_WIDTH,
        continued: false,
      });

    doc.moveDown(0.25);

    const teleBullets = [
      'Researched and built prototype dashboard interface exploring automated voice calling campaigns and speech interaction telemetry.',
      'Implemented event-driven WebSocket communication and real-time audio interaction queues for outbound campaign monitoring.',
    ];
    teleBullets.forEach((bullet) => drawBullet(bullet));

    // 5. ACADEMIC PROJECTS & PROBLEM SOLVING
    drawSectionHeading('Academic Projects & Problem Solving');

    const acadBullets = [
      'Data Structures & Algorithms Repository: Implemented Stack, Queue, Linked Lists, BST, and Graph BFS/DFS traversal engines in Python/C++.',
      'Directory Indexing & Student Grade System: Built search and indexing console application with hash tables and algorithmic record ranking.',
      'Algorithmic Complexity Optimization: Solved 50+ timed programming challenges focusing on optimal asymptotic time and space complexity (O(1) lookups, O(n log n) sorting).',
    ];
    acadBullets.forEach((bullet) => drawBullet(bullet));

    // 6. EDUCATION
    drawSectionHeading('Education');

    const eduRowY = doc.y;
    doc
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .fillColor(COLOR_TEXT)
      .text('Bannari Amman Institute of Technology (BIT)', MARGIN_LEFT, eduRowY, {
        continued: true,
      })
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(COLOR_MUTED)
      .text('  —  Tamil Nadu, India', { continued: false });

    doc.moveDown(0.12);

    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(COLOR_TEXT)
      .text('Bachelor of Technology (B.Tech)    |    CGPA: 8.06 / 10.0    |    Expected Graduation: 2026', MARGIN_LEFT, doc.y);

    doc.moveDown(0.12);

    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(COLOR_MUTED)
      .text('Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Web Technologies, Software Engineering', MARGIN_LEFT, doc.y, {
        width: CONTENT_WIDTH,
        lineGap: 2.0,
      });

    // 7. ACHIEVEMENTS AND CERTIFICATIONS
    drawSectionHeading('Achievements & Certifications');

    const achieveBullets = [
      'CCBP 4.0 DSA Challenge: Ranked 70th among thousands of participants solving competitive algorithmic problems.',
      'Commercial SaaS Launch: Successfully architected, launched, and maintaining commercial platform moshautomation.com with active users.',
      'HTML Growth Cycle Certification: Validated web standards, structural accessibility (a11y), and semantic DOM architecture.',
    ];
    achieveBullets.forEach((bullet) => drawBullet(bullet));

    // Add page numbering metadata in footer for all pages
    const range = doc.bufferedPageRange();
    for (let i = range.start; i < range.start + range.count; i++) {
      doc.switchToPage(i);
      const oldBottom = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      const footerY = PAGE_HEIGHT - 25;
      doc
        .font('Helvetica')
        .fontSize(8.5)
        .fillColor('#6B7280')
        .text(`Ponmanivasahan T  |  Full Stack Developer Resume  |  Page ${i + 1} of ${range.count}`, MARGIN_LEFT, footerY, {
          width: CONTENT_WIDTH,
          align: 'center',
          lineBreak: false,
        });
      doc.page.margins.bottom = oldBottom;
    }

    doc.end();

    stream.on('finish', () => resolve());
    stream.on('error', (err) => reject(err));
  });
}

// Direct CLI execution
if (process.argv[1] && process.argv[1].endsWith('generate_resume.js')) {
  const dest1 = 'public/Ponmanivasahan_T_Full_Stack_Developer_Resume.pdf';
  const dest2 = 'public/resume.pdf';

  generateResume(dest1)
    .then(() => {
      fs.copyFileSync(dest1, dest2);
      console.log(`Successfully generated:\n- ${dest1}\n- ${dest2}`);
    })
    .catch((err) => {
      console.error('Error generating resume:', err);
      process.exit(1);
    });
}
