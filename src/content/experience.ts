import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'amigosia',
    company: 'Amigosia Private Ltd',
    role: 'Software Engineer',
    period: 'April 2024 – Present',
    location: 'Palakkad, Kerala, India',
    highlights: [
      'Architected and delivered Pocket Mart (React Native, Angular, Node.js, MongoDB, AWS) for Kudumbashree Mission with 99%+ uptime, 30% faster APIs, and ~15–25% lower shipping costs.',
      'Developed and maintained SuperTip (TypeScript, Fastify, React, TanStack Query, Tailwind CSS, PostgreSQL), reaching 739 passing API tests and 0 CSV validation mismatches across 6,592 test cases.',
      'Built BNOVA AI multi-LLM orchestration and a context-processing module that cut token consumption by 70%.',
      'Mentored junior developers through code reviews and architecture decisions, and led production troubleshooting and release recovery.',
    ],
  },
  {
    id: 'soften',
    company: 'Soften Technologies',
    role: 'Network Engineer Intern',
    period: 'May 2021 – Oct. 2021',
    location: 'Ernakulam, Kerala, India',
    highlights: [
      'Administered Linux servers and configured network infrastructure including routers, switches, and VPNs.',
      'Hardened server and network security with firewall rules, SSH setup, and access logging.',
    ],
  },
  {
    id: 'fr-solutions',
    company: 'FR Solutions',
    role: 'Technical Support Engineer',
    period: 'June 2020 – May 2021',
    location: 'Ernakulam, Kerala, India',
    highlights: [
      'Diagnosed and resolved hardware, software, and network issues across Windows and Linux environments.',
      'Performed OS installations, driver configurations, software deployments, and operational troubleshooting.',
    ],
  },
];
