import type { SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-mobile',
    title: 'Front End & Mobile',
    items: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'React Native', iconKey: 'reactnative' },
      { name: 'Expo', iconKey: 'expo' },
      { name: 'Angular', iconKey: 'angular' },
      { name: 'AngularJS', iconKey: 'angularjs' },
      { name: 'TanStack React Query', iconKey: 'reactquery' },
      { name: 'Zustand', iconKey: 'zustand' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'PWA', iconKey: 'pwa' },
    ],
  },
  {
    id: 'backend',
    title: 'Back End & APIs',
    items: [
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'JavaScript (ES6+)', iconKey: 'javascript' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Fastify', iconKey: 'fastify' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'Zod Validation', iconKey: 'zod' },
      { name: 'JWT Auth', iconKey: 'jwt' },
      { name: 'Python', iconKey: 'python' },
      { name: 'RESTful APIs', iconKey: 'api' },
      { name: 'Multi-tenant RBAC', iconKey: 'shield' },
    ],
  },
  {
    id: 'database',
    title: 'Databases & Caching',
    items: [
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'Redis', iconKey: 'redis' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'Drizzle ORM', iconKey: 'drizzle' },
      { name: 'Prisma ORM', iconKey: 'prisma' },
      { name: 'SQL & Migrations', iconKey: 'database' },
    ],
  },
  {
    id: 'cloud-networking',
    title: 'Cloud & Networking',
    items: [
      { name: 'AWS (EC2, S3, IAM, ALB, Route 53, CloudWatch)', iconKey: 'aws' },
      { name: 'Linux Administration', iconKey: 'linux' },
      { name: 'Nginx', iconKey: 'nginx' },
      { name: 'Apache', iconKey: 'apache' },
      { name: 'SSL / TLS', iconKey: 'ssl' },
      { name: 'Routers, Switches & VPNs', iconKey: 'network' },
      { name: 'Firewalls & SSH Security', iconKey: 'firewall' },
    ],
  },
  {
    id: 'devops-testing-ai',
    title: 'DevOps, Testing & AI',
    items: [
      { name: 'Docker', iconKey: 'docker' },
      { name: 'GitHub Actions', iconKey: 'githubactions' },
      { name: 'Azure DevOps', iconKey: 'azuredevops' },
      { name: 'Git & GitHub', iconKey: 'git' },
      { name: 'Bash', iconKey: 'bash' },
      { name: 'Vitest', iconKey: 'vitest' },
      { name: 'Postman (API Testing)', iconKey: 'postman' },
      { name: 'Google Gemini', iconKey: 'gemini' },
      { name: 'Claude Code', iconKey: 'claude' },
      { name: 'Multi-LLM Orchestration', iconKey: 'ai' },
    ],
  },
];

export const ENGINEERING_PRACTICES: string[] = [
  'System Design',
  'Database Schema Design',
  'Code Reviews',
  'Technical Documentation',
  'Regression & Integration Testing',
  'Production Troubleshooting',
  'Incident Resolution',
  'Agile / Scrum & Sprint Planning',
  'Mentoring Junior Developers',
];
