import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { EducationItem } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import styles from './Education.module.css';

interface EducationProps {
  items: EducationItem[];
}

export function Education({ items }: EducationProps) {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="Academic Background"
            title="Education"
            lead="University degrees in computer applications and computer science."
            headingId="education-heading"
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
                    <h3 className={styles.degree}>{item.degree}</h3>
                    <span className={styles.institution}>{item.institution}</span>
                  </div>
                  <p className={styles.meta}>{item.period}</p>
                </div>

                {item.status ? <p className={styles.status}>{item.status}</p> : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
