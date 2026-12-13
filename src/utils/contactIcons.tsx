import type { ComponentType } from 'react';
import { FaLinkedin } from 'react-icons/fa6';
import { LuMail, LuPhone } from 'react-icons/lu';
import { SiGithub, SiWhatsapp } from 'react-icons/si';
import type { ContactChannel } from '../types/portfolio';

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

const CONTACT_ICON_MAP: Record<ContactChannel, IconComponent> = {
  email: LuMail,
  phone: LuPhone,
  whatsapp: SiWhatsapp,
  linkedin: FaLinkedin,
  github: SiGithub,
};

export function getContactIcon(channel: ContactChannel): IconComponent {
  return CONTACT_ICON_MAP[channel];
}
