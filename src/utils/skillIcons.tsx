import type { ComponentType } from 'react';
import { DiAngularSimple, DiAws } from 'react-icons/di';
import {
  LuCpu,
  LuDatabase,
  LuGitBranch,
  LuLayers,
  LuLock,
  LuNetwork,
  LuServer,
  LuShieldCheck,
  LuTerminal,
} from 'react-icons/lu';
import {
  SiAngular,
  SiAnthropic,
  SiApache,
  SiDocker,
  SiDrizzle,
  SiExpo,
  SiExpress,
  SiFastify,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiGooglegemini,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMongodb,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPwa,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedis,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
  SiZod,
} from 'react-icons/si';

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

export interface SkillVisual {
  Icon: IconComponent;
  lightColor: string;
  darkColor: string;
}

const SKILL_VISUAL_MAP: Record<string, SkillVisual> = {
  react: { Icon: SiReact, lightColor: '#087EA4', darkColor: '#61DAFB' },
  reactnative: { Icon: SiReact, lightColor: '#087EA4', darkColor: '#61DAFB' },
  expo: { Icon: SiExpo, lightColor: '#1C2024', darkColor: '#EEF1FF' },
  angular: { Icon: SiAngular, lightColor: '#DD0031', darkColor: '#FF4D6D' },
  angularjs: { Icon: DiAngularSimple, lightColor: '#C3002F', darkColor: '#FF5C77' },
  reactquery: { Icon: SiReactquery, lightColor: '#EF4444', darkColor: '#FF6B6B' },
  zustand: { Icon: LuLayers, lightColor: '#78350F', darkColor: '#F59E0B' },
  tailwind: { Icon: SiTailwindcss, lightColor: '#0284C7', darkColor: '#38BDF8' },
  pwa: { Icon: SiPwa, lightColor: '#5A0FC8', darkColor: '#A88BFF' },
  typescript: { Icon: SiTypescript, lightColor: '#3178C6', darkColor: '#5BA4F8' },
  javascript: { Icon: SiJavascript, lightColor: '#C9A200', darkColor: '#F7DF1E' },
  nodejs: { Icon: SiNodedotjs, lightColor: '#339933', darkColor: '#68CC68' },
  fastify: { Icon: SiFastify, lightColor: '#141824', darkColor: '#EEF1FF' },
  express: { Icon: SiExpress, lightColor: '#141824', darkColor: '#EEF1FF' },
  zod: { Icon: SiZod, lightColor: '#3068B7', darkColor: '#6FA3F2' },
  jwt: { Icon: SiJsonwebtokens, lightColor: '#D63AFF', darkColor: '#E57BFF' },
  python: { Icon: SiPython, lightColor: '#3776AB', darkColor: '#FFD43B' },
  api: { Icon: LuServer, lightColor: '#004AFF', darkColor: '#A8AFFF' },
  shield: { Icon: LuShieldCheck, lightColor: '#556DFF', darkColor: '#A8AFFF' },
  postgresql: { Icon: SiPostgresql, lightColor: '#336791', darkColor: '#699ECA' },
  mongodb: { Icon: SiMongodb, lightColor: '#47A248', darkColor: '#68CC68' },
  redis: { Icon: SiRedis, lightColor: '#DC382D', darkColor: '#FF6B61' },
  sqlite: { Icon: SiSqlite, lightColor: '#003B57', darkColor: '#5AB2DC' },
  drizzle: { Icon: SiDrizzle, lightColor: '#4D7C0F', darkColor: '#C5F74F' },
  prisma: { Icon: SiPrisma, lightColor: '#2D3748', darkColor: '#A8B8D8' },
  database: { Icon: LuDatabase, lightColor: '#004AFF', darkColor: '#7C8EFF' },
  aws: { Icon: DiAws, lightColor: '#D97706', darkColor: '#FF9900' },
  linux: { Icon: SiLinux, lightColor: '#D97706', darkColor: '#FCC624' },
  nginx: { Icon: SiNginx, lightColor: '#009639', darkColor: '#34D058' },
  apache: { Icon: SiApache, lightColor: '#D22128', darkColor: '#F87171' },
  ssl: { Icon: LuLock, lightColor: '#004AFF', darkColor: '#A8AFFF' },
  network: { Icon: LuNetwork, lightColor: '#556DFF', darkColor: '#A8AFFF' },
  firewall: { Icon: LuTerminal, lightColor: '#004AFF', darkColor: '#7C8EFF' },
  docker: { Icon: SiDocker, lightColor: '#2496ED', darkColor: '#5BB6FA' },
  githubactions: { Icon: SiGithubactions, lightColor: '#2088FF', darkColor: '#60A5FA' },
  azuredevops: { Icon: LuGitBranch, lightColor: '#0078D7', darkColor: '#60A5FA' },
  git: { Icon: SiGit, lightColor: '#F05032', darkColor: '#F87159' },
  bash: { Icon: SiGnubash, lightColor: '#3B4252', darkColor: '#D8DEE9' },
  vitest: { Icon: SiVitest, lightColor: '#6E9F18', darkColor: '#A3E635' },
  postman: { Icon: SiPostman, lightColor: '#FF6C37', darkColor: '#FF8B5E' },
  gemini: { Icon: SiGooglegemini, lightColor: '#4285F4', darkColor: '#8AB4F8' },
  claude: { Icon: SiAnthropic, lightColor: '#C4643F', darkColor: '#E58F6D' },
  ai: { Icon: LuCpu, lightColor: '#556DFF', darkColor: '#A8AFFF' },
};

const DEFAULT_SKILL_VISUAL: SkillVisual = {
  Icon: LuTerminal,
  lightColor: '#004AFF',
  darkColor: '#A8AFFF',
};

export function getSkillVisual(iconKey: string): SkillVisual {
  return SKILL_VISUAL_MAP[iconKey] ?? DEFAULT_SKILL_VISUAL;
}

const TECH_NAME_TO_KEY: Record<string, string> = {
  react: 'react',
  'react.js': 'react',
  'react native': 'reactnative',
  expo: 'expo',
  angular: 'angular',
  angularjs: 'angularjs',
  'tanstack query': 'reactquery',
  'tanstack react query': 'reactquery',
  zustand: 'zustand',
  'tailwind css': 'tailwind',
  pwa: 'pwa',
  typescript: 'typescript',
  javascript: 'javascript',
  'node.js': 'nodejs',
  fastify: 'fastify',
  'express.js': 'express',
  zod: 'zod',
  jwt: 'jwt',
  python: 'python',
  'rest apis': 'api',
  'restful apis': 'api',
  postgresql: 'postgresql',
  mongodb: 'mongodb',
  redis: 'redis',
  sqlite: 'sqlite',
  'drizzle orm': 'drizzle',
  'prisma orm': 'prisma',
  aws: 'aws',
  linux: 'linux',
  nginx: 'nginx',
  apache: 'apache',
  docker: 'docker',
  'github actions': 'githubactions',
  'azure devops': 'azuredevops',
  git: 'git',
  bash: 'bash',
  vitest: 'vitest',
  postman: 'postman',
  'google gemini': 'gemini',
  'claude code': 'claude',
  'llm apis': 'ai',
  'context processing': 'ai',
};

export function getTechVisualByName(name: string): SkillVisual {
  const key = TECH_NAME_TO_KEY[name.toLowerCase()];
  return key ? getSkillVisual(key) : DEFAULT_SKILL_VISUAL;
}
