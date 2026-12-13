import type { Capability } from '../types/portfolio';

export const CAPABILITIES: Capability[] = [
  {
    id: 'frontend-mobile',
    title: 'Cross-Platform Mobile Apps & Web Applications',
    problem:
      'Operations teams and end users need responsive web portals and mobile apps that handle complex forms, offline states, and live updates cleanly.',
    action:
      'I build production interfaces with React, React Native, Expo, and Angular—pairing TanStack React Query caching, Zustand state, and Tailwind CSS with shared schema validation.',
    impact:
      'Faster daily workflows across admin, merchant, and mobile apps with consistent validation and responsive layouts.',
    evidence:
      'Delivered Pocket Mart (React Native & Angular), SuperTip React Admin/Merchant portals, and the Online Bus Tracking System.',
  },
  {
    id: 'backend-saas',
    title: 'Multi-Tenant SaaS & Backend APIs',
    problem:
      'B2B platforms fail when tenant isolation, role permissions, or bulk data imports rely on ad-hoc checks.',
    action:
      'I engineer Node.js, TypeScript, Fastify, and Express REST APIs backed by PostgreSQL or MongoDB, with RBAC, JWT auth, Zod validation, and Drizzle/Prisma migrations.',
    impact:
      'Enforced organisation-level tenant boundaries, verified bulk data accuracy, and lower database load under traffic.',
    evidence:
      'SuperTip (739 passing API tests; 0 mismatches across 6,592 CSV/phone validation cases in 206 dialing codes) and Pocket Mart (30% faster APIs, 20% lower DB load).',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Infrastructure, CI/CD & Reliability',
    problem:
      'Manual server changes and fragile release steps turn routine updates into production incidents.',
    action:
      'I manage AWS infrastructure (EC2, S3, IAM, Load Balancers, Route 53, CloudWatch), Linux/Nginx/Apache with SSL/TLS, and GitHub Actions deployment pipelines.',
    impact:
      'Predictable releases, quick incident troubleshooting, and sustained production availability.',
    evidence:
      'Maintained 99%+ uptime for Pocket Mart on AWS and migrated 2 Azure DevOps repositories (35 branches + full history) to GitHub.',
  },
  {
    id: 'ai-workflows',
    title: 'Cost-Efficient AI Workflow Integration',
    problem:
      'Passing raw user queries straight to multiple LLM providers inflates token usage and latency.',
    action:
      'I orchestrate multi-LLM integrations behind Node.js REST APIs with a lightweight query tokenization and context-processing layer.',
    impact:
      'Substantially lower token consumption while keeping research, summarization, and learning workflows responsive.',
    evidence: 'BNOVA AI context-processing module cut overall token consumption by 70%.',
  },
];
