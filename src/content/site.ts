import type { SiteMeta } from '../types/portfolio';

export const SITE_META: SiteMeta = {
  siteTitle: 'Sreeraj T — Software Engineer (Frontend, Backend & Cloud)',
  description:
    'Portfolio of Sreeraj T, a Software Engineer in Palakkad, Kerala, India building React and React Native frontends, TypeScript/Node.js multi-tenant APIs, and AWS infrastructure.',
  siteUrl: import.meta.env.VITE_SITE_URL ?? 'https://sreerajsree9645.github.io',
  authorName: 'Sreeraj T',
  jobTitle: 'Software Engineer',
  location: 'Palakkad, Kerala, India',
  ogImagePath: 'og-image.png',
  navItems: [
    { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
};
