import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { ExperienceItem } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import styles from './Experience.module.css';

interface ExperienceProps {
  items: ExperienceItem[];
}

export function Experience({ items }: ExperienceProps) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="Career"
            title="Experience"
            lead="Roles spanning software engineering, Linux infrastructure, and technical support."
            headingId="experience-heading"
          />
        </Reveal>

        <ol className={styles.timeline}>
          {items.map((item, index) => (
            <li key={item.id} className={styles.entry}>
              <span
                className={cn(styles.marker, index === 0 && styles.markerCurrent)}
                aria-hidden="true"
              />
              <Reveal delayMs={index * 75}>
                <div className={styles.header}>
                  <div className={styles.titleLine}>
                    <h3 className={styles.role}>{item.role}</h3>
                    <span className={styles.company}>{item.company}</span>
                  </div>
                  <p className={styles.meta}>
                    {item.period} · {item.location}
                  </p>
                </div>

                <ul className={styles.highlights}>
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className={styles.highlight}>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
