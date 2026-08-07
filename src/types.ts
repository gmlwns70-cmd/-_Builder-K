export type ProjectStatus = 'BUILDING' | 'GROWING' | 'TESTING' | 'EXPERIENCE / DEVELOPING' | 'PLANNING';

export interface Project {
  id: string;
  name: string;
  category: string;
  categoryEn: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  statusColor: string;
  image: string;
  tags: string[];
  // Detail page content
  why: string;
  problem: string;
  solution: string;
  process: string[];
  buildItems: string[];
  result: string;
  nextStep: string;
  featured: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  titleEn: string;
  shortDesc: string;
  deliverables: string[];
  target: string;
}

export interface Experiment {
  id: string;
  title: string;
  status: 'BUILDING' | 'TESTING' | 'GROWING' | 'PLANNING';
  description: string;
  lastUpdated: string;
  progressPercent: number;
}

export interface Article {
  id: string;
  category: 'AI BUSINESS' | 'MARKETING' | 'ONE-PERSON BUSINESS' | 'BUILD LOG';
  title: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface ContactFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  currentSituation: string;
  timeline: string;
  message: string;
  agreePrivacy: boolean;
}
