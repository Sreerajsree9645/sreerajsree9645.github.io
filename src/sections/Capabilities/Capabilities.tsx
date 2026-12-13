import { Card } from '../../components/ui/Card/Card';
import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { Capability } from '../../types/portfolio';
import styles from './Capabilities.module.css';
import { CapabilityIllustration } from './CapabilityIllustration';

interface CapabilitiesProps {
  items: Capability[];
}

export function Capabilities({ items }: CapabilitiesProps) {
  return (
    <section id="capabilities" className="section" aria-labelledby="capabilities-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="About & Capabilities"
            title="What I can build"
            lead="Production engineering across frontend portals, backend services, cloud infrastructure, and AI workflows."
            headingId="capabilities-heading"
          />
        </Reveal>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 80}>
              <Card isInteractive={true} className={styles.card}>
                <article className={styles.cardInner}>
                  <CapabilityIllustration id={item.id} />

                  <h3 className={styles.title}>{item.title}</h3>

                  <dl className={styles.list}>
                    <div className={styles.item}>
                      <dt className={styles.label}>Problem</dt>
                      <dd className={styles.value}>{item.problem}</dd>
                    </div>
                    <div className={styles.item}>
                      <dt className={styles.label}>What I do</dt>
                      <dd className={styles.value}>{item.action}</dd>
                    </div>
                    <div className={styles.item}>
                      <dt className={styles.label}>Outcome</dt>
                      <dd className={styles.value}>{item.impact}</dd>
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
    </section>
  );
}
