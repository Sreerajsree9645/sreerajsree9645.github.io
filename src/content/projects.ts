import type { Project } from '../types/portfolio';

export const PROJECTS: Project[] = [
  {
    id: 'supertip',
    title: 'SuperTip',
    context: 'KBN Technology, Qatar · Amigosia Private Ltd',
    period: 'Production SaaS',
    role: 'Full-Stack Software Engineer (TypeScript, Fastify, React, PostgreSQL)',
    stack: [
      'React',
      'TanStack Query',
      'Tailwind CSS',
      'TypeScript',
      'Node.js',
      'Fastify',
      'PostgreSQL',
      'Drizzle ORM',
      'Vitest',
    ],
    summary:
      'Multi-tenant SaaS platform enabling QR-based tipping and staff recognition across branches, departments, and QR inventory.',
    outcome:
      'Zero validation mismatches across 6,592 test cases (206 dialing codes) and 739 passing API tests.',
    details: [
      'Enhanced React Admin and Merchant portals using TanStack Query and Tailwind CSS, adding client caching, form validation, and responsive workflows.',
      'Built Fastify RESTful APIs with RBAC and organisation-level tenant isolation while resolving critical QA/UAT issues.',
      'Refactored CSV bulk import/update pipelines with shared validation, duplicate detection, country-specific phone checks, and row-level error reporting.',
      'Implemented SQL-based filtering, pagination, export endpoints, PostgreSQL migrations, and strict database constraints for QR inventory integrity.',
      'Migrated 2 repositories from Azure DevOps to GitHub while preserving 35 branches and complete commit history.',
    ],
  },
  {
    id: 'pocket-mart',
    title: 'Pocket Mart',
    context: 'Kudumbashree Mission (Government of Kerala) · Amigosia Private Ltd',
    period: 'Production Platform',
    role: 'Full-Stack & Cloud Engineer (React Native, Angular, Node.js, AWS)',
    stack: ['React Native', 'Angular', 'Node.js', 'MongoDB', 'AWS', 'GitHub Actions'],
    summary:
      'Statewide cross-platform e-commerce, payment, and logistics application built for Kudumbashree Mission.',
    outcome:
      '30% faster API response times, 20% lower database load, ~15–25% shipping cost reduction, and 99%+ AWS uptime.',
    details: [
      'Architected and shipped cross-platform mobile and web interfaces with React Native and Angular supporting catalog, cart, payment, and fulfilment workflows.',
      'Designed secure Node.js RESTful APIs with MongoDB and tuned backend queries to cut latency by 30% and database load by 20%.',
      'Integrated Easebuzz Payment Gateway, Shiprocket Logistics API, and India Post Logistics API, plus a courier recommendation algorithm reducing shipping costs by ~15–25%.',
      'Managed AWS infrastructure (EC2, S3, IAM, Load Balancing, CloudWatch), GitHub Actions CI/CD, and production incident recovery.',
    ],
  },
  {
    id: 'bnova-ai',
    title: 'BNOVA AI',
    context: 'Amigosia Private Ltd',
    period: 'Production AI System',
    role: 'Backend & AI Integration Engineer (Node.js, Multi-LLM Orchestration)',
    stack: ['Node.js', 'REST APIs', 'LLM APIs', 'Context Processing'],
    summary:
      'AI-powered research workflows, document summarization, and adaptive flashcard learning platform powered by multiple LLM providers.',
    outcome:
      'Reduced overall token consumption by 70% via a custom query tokenization and context-processing module.',
    details: [
      'Implemented backend orchestration across multiple LLM providers to power dynamic research and adaptive flashcard workflows.',
      'Built a lightweight context-processing module to tokenize and optimize user queries, cutting token usage by 70% while improving response relevance.',
    ],
  },
  {
    id: 'online-bus-tracking',
    title: 'Online Bus Tracking System',
    context: 'Personal / Independent Project',
    period: 'May 2025 – Dec. 2025',
    role: 'Mobile & Backend Developer (React Native, Express.js, MongoDB)',
    stack: ['React Native', 'Node.js', 'Express.js', 'MongoDB'],
    summary:
      'Real-time transit tracking platform with dedicated driver and passenger mobile workflows, live GPS broadcasting, and ETA predictions.',
    outcome:
      'Continuous driver location broadcasting and interactive map visibility for passengers.',
    details: [
      'Built separate authentication and user experiences for drivers and passengers in React Native, including interactive map tracking and ETA display.',
      'Designed Node.js/Express REST APIs with MongoDB to manage accounts, active driver sessions, and continuous trip location updates.',
    ],
  },
];
