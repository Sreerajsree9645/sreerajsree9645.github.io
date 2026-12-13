import { LuArrowDown, LuDownload } from 'react-icons/lu';
import { Button } from '../../components/ui/Button/Button';
import type { Profile, SkillItem } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import { getContactIcon } from '../../utils/contactIcons';
import { SkillMarquee } from '../SkillMarquee/SkillMarquee';
import styles from './Hero.module.css';
import { PortraitTemplate } from './PortraitTemplate';

interface HeroProps {
  profile: Profile;
  marqueeItems: SkillItem[];
}

const HERO_SOCIAL_IDS = new Set(['linkedin', 'github', 'email']);

export function Hero({ profile, marqueeItems }: HeroProps) {
  const heroLinks = profile.contacts.filter((contact) => HERO_SOCIAL_IDS.has(contact.id));

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.radialWash} />
        <svg
          className={styles.orbitSvg}
          viewBox="0 0 1200 720"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M-60 580 C 260 640, 560 380, 840 90"
            className={styles.orbitLine}
            strokeWidth="1.2"
          />
          <path
            d="M-40 660 C 340 690, 680 450, 980 50"
            className={styles.orbitLine}
            strokeWidth="1"
          />
          <path
            d="M520 140 C 780 30, 1020 140, 1240 320"
            className={styles.orbitLine}
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className={styles.heroInner}>
        <div className={cn('container', styles.grid)}>
          <div className={styles.content}>
            <h1 id="hero-heading" className={styles.heading}>
              <span className={styles.greeting}>Hi,</span>
              <span className={styles.nameStrong}>I’m {profile.name}</span>
              <span className={styles.domainLine}>{profile.role}</span>
            </h1>

            <p className={styles.summary}>{profile.summary}</p>

            <div className={styles.actions}>
              <Button href="#work" variant="primary">
                <span>View work</span>
                <LuArrowDown aria-hidden={true} />
              </Button>
              <Button
                href={profile.resumeUrl}
                variant="secondary"
                download={profile.isResumeExternal ? undefined : profile.resumeFileName}
                target={profile.isResumeExternal ? '_blank' : undefined}
                rel={profile.isResumeExternal ? 'noopener noreferrer' : undefined}
              >
                <LuDownload aria-hidden={true} />
                <span>Download resume</span>
              </Button>
            </div>

            <ul className={styles.socialRow} aria-label="Quick profile links">
              {heroLinks.map((contact) => {
                const Icon = getContactIcon(contact.id);
                return (
                  <li key={contact.id}>
                    <a
                      href={contact.href}
                      className={styles.socialCircle}
                      aria-label={`${contact.label}: ${contact.value}`}
                      title={`${contact.label}: ${contact.value}`}
                      target={contact.isExternal ? '_blank' : undefined}
                      rel={contact.isExternal ? 'noopener noreferrer' : undefined}
                    >
                      <Icon className={styles.socialIcon} aria-hidden={true} />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className={styles.meta}>
              <span>{profile.location}</span>
              <span>3+ years in production software engineering</span>
            </div>
          </div>

          <div className={styles.visualStage}>
            <div className={styles.circleOrb} aria-hidden="true" />
            <span className={styles.accentSquareTop} aria-hidden="true" />
            <span className={styles.accentSquareRight} aria-hidden="true" />
            <span className={styles.accentDotLeft} aria-hidden="true" />
            <span className={styles.accentDotTop} aria-hidden="true" />
            <span className={styles.accentDotBottom} aria-hidden="true" />

            {profile.portraitSrc ? (
              <figure className={styles.cutoutWrap}>
                <img
                  src={profile.portraitSrc}
                  alt={profile.portraitAlt}
                  width={768}
                  height={768}
                  className={styles.cutoutImage}
                  fetchPriority="high"
                />
              </figure>
            ) : (
              <figure className={styles.portraitFallback}>
                <PortraitTemplate initials={profile.initials} label={profile.portraitAlt} />
              </figure>
            )}
          </div>
        </div>
      </div>

      <div className={styles.marqueeDock}>
        <SkillMarquee items={marqueeItems} />
      </div>
    </section>
  );
}
