# Ponmanivasahan T - Personal Developer Portfolio

> **"Turning Ideas Into Real-World Digital Solutions."**

A premium, modern, recruiter-ready personal developer portfolio built for **Ponmanivasahan T**, Full Stack Developer and B.Tech student at **Bannari Amman Institute of Technology**.

---

## 🌟 Highlights & Features

- **Frontend-Only Architecture:** Fast, zero-backend, zero-database overhead, built with React 19, TypeScript, and Vite.
- **Production Showcase:** Highlights real-world deployed software—including [Mosh Automation](https://moshautomation.com) (Industrial water monitoring and motor pump automation with customer portal, admin portal, Razorpay checkout, and automated PDF invoice generation).
- **Official GitHub API Integration:** Fetches live public repositories from `@ponmanivasahan` with automatic rate-limit fallback to local snapshot data.
- **Interactive Project Detail Modal:** Comprehensive architecture breakdown, problem statements, solutions, technical contributions, and challenges for every project.
- **Academic & Foundations Showcase:** Dedicated section highlighting Data Structures (Stack, Queue, Singly/Doubly Linked Lists), Algorithms (BFS/DFS), and systems implemented in Python and C++.
- **Interactive Developer Journey:** Vertical timeline capturing milestones from foundations to CCBP 4.0 DSA 70th Rank and production SaaS deployments.
- **Development Lifecycle:** 9-stage animated workflow diagram demonstrating disciplined software engineering practices.
- **Interactive Command Palette (`⌘K` / `Ctrl+K`):** Keyboard-driven search across all sections, projects, and external links.
- **ATS Resume Download:** Formatted ATS single-page PDF document served directly at `/resume.pdf`.
- **Contact Form via EmailJS:** Client-side validation, spam honeypot protection, celebratory confetti on submission, and graceful preview fallback.
- **Modern Design System:** Light mode default with crisp white/soft-grey surfaces, subtle indigo/blue accents, plus a full dark mode toggle with persistent state.

---

## 🛠️ Technology Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 8 (optimized manual chunks & code splitting)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom SVG icons
- **Form Delivery:** EmailJS (`@emailjs/browser`)
- **API Integration:** GitHub Public REST API
- **Celebration Effects:** Canvas Confetti
- **Deployment:** Vercel ready (`vercel.json`)

---

## 📁 Project Structure

```text
Portfolio/
├── public/
│   ├── favicon.svg             # Custom PT monogram favicon
│   ├── resume.pdf              # ATS-formatted single-page developer resume
│   ├── robots.txt              # Production SEO crawlers configuration
│   └── sitemap.xml             # Search engine index sitemap
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.tsx          # Frosted-glass navbar with mobile drawer
│   │   │   ├── Footer.tsx          # Footer with social links & sitemap
│   │   │   ├── ThemeToggle.tsx     # Animated light/dark mode switch
│   │   │   ├── CommandPalette.tsx  # ⌘K / Ctrl+K navigation modal
│   │   │   ├── ScrollProgress.tsx  # Top reading progress indicator
│   │   │   ├── BackToTop.tsx       # Smooth floating return button
│   │   │   ├── SectionHeading.tsx  # Consistent typography and badges
│   │   │   └── Icons.tsx           # GitHub & LinkedIn SVG brand icons
│   │   └── cards/
│   │       ├── ProjectCard.tsx         # Responsive project preview card
│   │       ├── ProjectDetailModal.tsx  # In-depth architectural modal
│   │       ├── SkillCard.tsx           # Categorized skill badges
│   │       ├── AcademicCard.tsx        # Algorithm & practice cards
│   │       └── AchievementCard.tsx     # Credential & milestone badges
│   ├── sections/
│   │   ├── HeroSection.tsx         # Animated hero with cycling roles & profile
│   │   ├── AboutSection.tsx        # Developer story & "What Drives Me"
│   │   ├── SkillsSection.tsx       # Filterable skills dashboard
│   │   ├── ProjectsSection.tsx     # Filterable project showcase
│   │   ├── AcademicSection.tsx     # Python & C++ algorithm implementations
│   │   ├── JourneySection.tsx      # Vertical milestone timeline
│   │   ├── AchievementsSection.tsx # Verified credentials & CCBP 70th Rank
│   │   ├── EducationSection.tsx    # B.Tech at Bannari Amman Institute (CGPA 8.0)
│   │   ├── WorkflowSection.tsx     # 9-stage development process
│   │   ├── SetupSection.tsx        # MacBook Air developer workstation & principles
│   │   ├── LearningSection.tsx     # Active learning topics
│   │   ├── GitHubSection.tsx       # Live synchronized repositories
│   │   ├── ResumeSection.tsx       # ATS resume viewer & download
│   │   └── ContactSection.tsx      # Validated EmailJS contact form
│   ├── config/
│   │   └── siteConfig.ts           # Central personal & brand configuration
│   ├── data/
│   │   └── portfolioData.ts        # Editable projects, skills, and journey data
│   ├── hooks/
│   │   ├── useTheme.ts             # Light/dark mode state & local storage
│   │   └── useGitHub.ts            # Live repo fetching & fallback cache
│   ├── types/
│   │   └── index.ts                # Strict TypeScript interface definitions
│   └── utils/
│       └── confetti.ts             # Celebratory confetti utility
├── index.html                  # SEO metadata, Open Graph, and font preconnects
├── vercel.json                 # Vercel SPA routing and caching rules
├── vite.config.ts              # Vite configuration with chunk splitting
└── package.json
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ Configuration & Customization

All portfolio content is centralized and 100% editable without touching template code:

- **Personal Information & Links:** Edit [`src/config/siteConfig.ts`](src/config/siteConfig.ts) to update name, title, bio, email, social links, or resume file name.
- **Projects, Skills, Education, & Milestones:** Edit [`src/data/portfolioData.ts`](src/data/portfolioData.ts) to add or adjust project details, tech stacks, or academic records.
- **Resume PDF:** Replace [`public/resume.pdf`](public/resume.pdf) with your updated resume file anytime.
- **EmailJS (Optional):** Copy `.env.example` to `.env` and supply your EmailJS Service ID, Template ID, and Public Key. If left empty, the contact form functions in graceful preview mode with celebratory feedback.

---

## 🚢 Deploy to Vercel

### Option 1: Vercel Web Dashboard (Recommended)
1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com), click **Add New Project** and select this repo.
3. The Vite framework preset will be auto-detected.
4. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

---

© 2026 Ponmanivasahan T. Built with passion, clean code, and modern React.
