import { Card } from '../../components/ui/Card/Card';
import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { AboutContent, Capability } from '../../types/portfolio';
import styles from './About.module.css';
import { CapabilityIllustration } from './CapabilityIllustration';

interface AboutProps {
  content: AboutContent;
  capabilities: Capability[];
}

export function About({ content, capabilities }: AboutProps) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="About Me"
            title="Engineering background & what I build"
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

          <div className={styles.capabilitiesGrid}>
            {capabilities.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 70}>
                <Card isInteractive={true} className={styles.capCard}>
                  <article className={styles.capInner}>
                    <CapabilityIllustration id={item.id} />
                    <h3 className={styles.capTitle}>{item.title}</h3>
                  </article>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
