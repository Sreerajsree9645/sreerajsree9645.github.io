import { cn } from '../../../utils/cn';
import styles from './Footer.module.css';

interface FooterProps {
  name: string;
  location: string;
  resumeUrl: string;
  resumeFileName: string;
  isResumeExternal: boolean;
}

export function Footer({
  name,
  location,
  resumeUrl,
  resumeFileName,
  isResumeExternal,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={cn('container', styles.inner)}>
        <p className={styles.meta}>
          © {year} {name} · {location}
        </p>

        <div className={styles.links}>
          <a href="#top" className={styles.link}>
            Back to top
          </a>
          <a
            href={resumeUrl}
            className={styles.link}
            download={isResumeExternal ? undefined : resumeFileName}
            target={isResumeExternal ? '_blank' : undefined}
            rel={isResumeExternal ? 'noopener noreferrer' : undefined}
          >
            Resume (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}
