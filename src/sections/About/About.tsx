import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { AboutContent } from '../../types/portfolio';
import styles from './About.module.css';

interface AboutProps {
  content: AboutContent;
}

export function About({ content }: AboutProps) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="About Me"
            title="Engineering background and ownership"
            headingId="about-heading"
          />
        </Reveal>

        <div className={styles.grid}>
          <Reveal>
            <div className={styles.narrative}>
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}

              <dl className={styles.facts}>
                {content.facts.map((fact) => (
                  <div key={fact.label} className={styles.factRow}>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className={styles.metricsGrid}>
            {content.metrics.map((metric, index) => (
              <Reveal key={metric.label} delayMs={index * 70}>
                <article className={styles.metricCard}>
                  <p className={styles.metricValue}>{metric.value}</p>
                  <h3 className={styles.metricLabel}>{metric.label}</h3>
                  <p className={styles.metricDetail}>{metric.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
