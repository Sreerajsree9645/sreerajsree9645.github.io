import { Card } from '../../components/ui/Card/Card';
import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { AboutContent, Capability } from '../../types/portfolio';
import { CapabilityIllustration } from './CapabilityIllustration';
import styles from './About.module.css';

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

                    <dl className={styles.capList}>
                      <div className={styles.capItem}>
                        <dt className={styles.capLabel}>Problem</dt>
                        <dd className={styles.capValue}>{item.problem}</dd>
                      </div>
                      <div className={styles.capItem}>
                        <dt className={styles.capLabel}>What I do</dt>
                        <dd className={styles.capValue}>{item.action}</dd>
                      </div>
                      <div className={styles.capItem}>
                        <dt className={styles.capLabel}>Outcome</dt>
                        <dd className={styles.capValue}>{item.impact}</dd>
                      </div>
                    </dl>

                    <p className={styles.evidence}>
                      <span className={styles.evidenceLabel}>Evidence</span>
                      {item.evidence}
                    </p>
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
