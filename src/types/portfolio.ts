export type ContactChannel = 'email' | 'phone' | 'whatsapp' | 'linkedin' | 'github';

export interface ContactMethod {
  id: ContactChannel;
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}

export interface Profile {
  name: string;
  initials: string;
  role: string;
  location: string;
  headline: string;
  summary: string;
  resumeUrl: string;
  resumeFileName: string;
  isResumeExternal: boolean;
  portraitAlt: string;
  portraitSrc?: string;
  contactInvitation: string;
  availabilityNote: string;
  contacts: ContactMethod[];
}

export interface Capability {
  id: string;
  title: string;
  problem: string;
  action: string;
  impact: string;
  evidence: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  context: string;
  period: string;
  role: string;
  stack: string[];
  summary: string;
  outcome: string;
  details: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  status?: string;
}

export interface AboutMetric {
  value: string;
  label: string;
  detail: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutContent {
  paragraphs: string[];
  metrics: AboutMetric[];
  facts: AboutFact[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SiteMeta {
  siteTitle: string;
  description: string;
  siteUrl: string;
  authorName: string;
  jobTitle: string;
  location: string;
  ogImagePath: string;
  navItems: NavItem[];
}
