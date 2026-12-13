import { LuArrowDown, LuDownload } from 'react-icons/lu';
import { Button } from '../../components/ui/Button/Button';
import type { Profile } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import styles from './Hero.module.css';
import { PortraitTemplate } from './PortraitTemplate';

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={cn('container', styles.grid)}>
        <div className={styles.content}>
          <p className={styles.role}>{profile.role}</p>
          <h1 id="hero-heading" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.headline}>{profile.headline}</p>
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

          <div className={styles.meta}>
            <span>{profile.location}</span>
            <span>3+ years in production software engineering</span>
          </div>
        </div>

        <figure className={styles.portraitFrame}>
          {profile.portraitSrc ? (
            <img
              src={profile.portraitSrc}
              alt={profile.portraitAlt}
              width={320}
              height={360}
              className={styles.portraitImage}
              fetchPriority="high"
            />
          ) : (
            <PortraitTemplate initials={profile.initials} label={profile.portraitAlt} />
          )}
        </figure>
      </div>
    </section>
  );
}
