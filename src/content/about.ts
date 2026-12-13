import type { AboutContent } from '../types/portfolio';

export const ABOUT_CONTENT: AboutContent = {
  paragraphs: [
    'I am a Software Engineer with 3+ years of experience designing, developing, deploying, and maintaining production-grade software systems across multi-tenant SaaS platforms, backend services, RESTful APIs, and cloud-hosted applications.',
    'My work spans both server and client: TypeScript, Node.js, Fastify, Express.js, PostgreSQL, and MongoDB on the backend; React, React Native, Expo, Angular, TanStack React Query, and Tailwind CSS across web portals and mobile apps; and AWS, Linux, Nginx, and GitHub Actions in production.',
    'Beyond feature delivery, I handle production troubleshooting, incident resolution, API and regression testing, multi-LLM workflow integration, and mentoring junior developers through code reviews and technical problem-solving.',
  ],
  metrics: [
    {
      value: '3+ Years',
      label: 'Production Engineering',
      detail: 'Designing, deploying, and maintaining full-stack web, mobile, and cloud systems.',
    },
    {
      value: '99%+ Uptime',
      label: 'Cloud & Release Reliability',
      detail: 'AWS infrastructure (EC2, S3, IAM, ALB, CloudWatch) and CI/CD for Pocket Mart.',
    },
    {
      value: '739 Tests',
      label: 'Verified Backend Quality',
      detail:
        'Passing API tests plus zero CSV validation mismatches across 6,592 cases in SuperTip.',
    },
    {
      value: '70% Lower',
      label: 'LLM Token Consumption',
      detail: 'Lightweight query tokenization and context-processing built for BNOVA AI.',
    },
  ],
  facts: [
    {
      label: 'Current Role',
      value: 'Software Engineer · Amigosia Private Ltd (Apr 2024 – Present)',
    },
    { label: 'Location', value: 'Palakkad, Kerala, India' },
    { label: 'Degrees', value: 'MCA (IGNOU) · BSc Computer Science (Calicut University)' },
  ],
};
