import manPortrait from '../assets/man-optimized.webp';
import type { Profile } from '../types/portfolio';

export const PROFILE: Profile = {
  name: 'Sreeraj T',
  initials: 'ST',
  role: 'Software Engineer · Frontend, Backend Systems & Cloud',
  location: 'Palakkad, Kerala, India',
  headline: 'Software Engineer building full-stack web, mobile, and cloud systems.',
  summary:
    'I build and deliver production-grade web and mobile applications, scalable backend systems, secure multi-tenant architectures, and cloud-based solutions. Experienced in system design, performance optimization, and end-to-end product development, with a focus on building reliable, maintainable, and scalable solutions that deliver measurable business outcomes.',
  // Swap this path for a Google Drive sharing URL whenever you host your resume externally.
  resumeUrl: './resume.pdf',
  resumeFileName: 'Sreeraj_T_Resume.pdf',
  isResumeExternal: false,
  portraitSrc: manPortrait,
  portraitAlt: '3D developer portrait illustration for Sreeraj T',
  contactInvitation:
    'I am open to full-time software engineering roles and select freelance builds covering web/mobile frontends, backend APIs, and cloud deployments.',
  availabilityNote: 'Based in Palakkad, Kerala, India · Available for remote and hybrid teams',
  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: 'sreerajsree9656@gmail.com',
      href: 'mailto:sreerajsree9656@gmail.com',
      isExternal: false,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: '+91 9645774710',
      href: 'tel:+919645774710',
      isExternal: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '+91 9645774710',
      href: 'https://wa.me/919645774710',
      isExternal: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/sreerajsree9656',
      href: 'https://www.linkedin.com/in/sreerajsree9656',
      isExternal: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/sreerajsree9645',
      href: 'https://github.com/sreerajsree9645',
      isExternal: true,
    },
  ],
};
