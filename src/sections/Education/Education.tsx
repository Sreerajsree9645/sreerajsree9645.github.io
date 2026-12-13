import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { EducationItem } from '../../types/portfolio';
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
            headingId="education-heading"
          />
        </Reveal>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 80}>
              <article className={styles.item}>
                <p className={styles.period}>{item.period}</p>
                <h3 className={styles.degree}>{item.degree}</h3>
                <p className={styles.institution}>{item.institution}</p>
                {item.status ? <p className={styles.status}>{item.status}</p> : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
