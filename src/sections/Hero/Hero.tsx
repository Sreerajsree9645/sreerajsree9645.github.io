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
        <div className={styles.codeGrid} />
        <div className={styles.radialWash} />
        <svg className={styles.codeTokens} viewBox="0 0 1440 820" fill="none">
          <text x="540" y="96" fontSize="28" className={styles.codeGlyph}>
            {'{ }'}
          </text>
          <text x="760" y="140" fontSize="26" className={styles.codeGlyph}>
            {'</>'}
          </text>
          <text x="640" y="730" fontSize="28" className={styles.codeGlyph}>
            {'() =>'}
          </text>
          <text x="1290" y="110" fontSize="24" className={styles.codeGlyph}>
            {'// api'}
          </text>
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
          </div>

          <div className={styles.visualStage}>
            <div className={styles.ringGlow} aria-hidden="true" />

            <svg className={styles.ringSvg} viewBox="0 0 440 440" fill="none" aria-hidden="true">
              <defs>
                <linearGradient
                  id="heroRingGradient"
                  x1="60"
                  y1="40"
                  x2="380"
                  y2="400"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="var(--blue-500)" />
                  <stop offset="55%" stopColor="var(--blue-400)" />
                  <stop offset="100%" stopColor="var(--blue-200)" />
                </linearGradient>
              </defs>

              {/* Main coding-ring halo behind portrait */}
              <circle cx="220" cy="226" r="156" stroke="url(#heroRingGradient)" strokeWidth="18" />

              {/* Subtle inner dashed tech ring */}
              <circle
                cx="220"
                cy="226"
                r="134"
                stroke="var(--blue-300)"
                strokeWidth="1.2"
                strokeDasharray="6 8"
                opacity="0.55"
              />

              {/* Outlined '<' angle bracket upper-left */}
              <path
                d="M78 88L24 114L78 140"
                className={styles.bracketStroke}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M84 98L42 114L84 130"
                className={styles.bracketInner}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.65"
              />

              {/* Outlined '>' angle bracket lower-right */}
              <path
                d="M362 300L416 326L362 352"
                className={styles.bracketStroke}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M356 310L398 326L356 342"
                className={styles.bracketInner}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.65"
              />
            </svg>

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
