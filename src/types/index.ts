export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept' | 'Idea';

export type ProjectCategory = 'all' | 'fullstack' | 'mobile' | 'ai' | 'concept' | 'academic';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  category: ProjectCategory;
  description: string;
  longDescription?: string;
  problem?: string;
  solution?: string;
  features: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  myContribution?: string;
  challenges?: string[];
  isFeatured?: boolean;
  image?: string;
  metrics?: { label: string; value: string }[];
}

export interface SkillItem {
  name: string;
  category: 'programming' | 'frontend' | 'backend' | 'mobile' | 'database' | 'tools' | 'concepts';
  level?: 'Core' | 'Advanced' | 'Currently Learning';
  icon?: string;
  tags?: string[];
}

export interface AcademicProject {
  id: string;
  title: string;
  topic: string;
  language: string;
  description: string;
  conceptsUsed: string[];
  complexity?: string;
  codeSnippet?: string;
  githubUrl?: string;
}

export interface JourneyMilestone {
  id: string;
  title: string;
  period: string;
  category: 'Foundation' | 'Certification' | 'Development' | 'Milestone';
  description: string;
  highlight?: string;
  skillsLearned: string[];
  icon?: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  verificationUrl?: string;
  credentialId?: string;
  badgeText?: string;
  image?: string;
}

export interface AcademicRecord {
  id: string;
  level: string;
  levelBadge: string;
  institution: string;
  degree: string;
  field?: string;
  scoreLabel: string;
  scoreValue: string;
  percentage?: string;
  cgpa?: string;
  totalMarks?: string;
  location?: string;
  period?: string;
  description?: string;
  coursework?: string[];
  achievements?: string[];
}

export interface EducationInfo {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  description: string;
  coursework: string[];
  achievements: string[];
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export interface DeveloperSetupItem {
  category: string;
  items: {
    name: string;
    description: string;
    tag: string;
  }[];
}

export interface Principle {
  title: string;
  description: string;
  icon: string;
}

export interface LearningTopic {
  title: string;
  progressStatus: 'Active Exploration' | 'Hands-on Practice' | 'Deep Dive';
  focus: string;
  tags: string[];
}
