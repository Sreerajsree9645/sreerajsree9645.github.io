import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  kicker: string;
  title: string;
  lead?: string;
  headingId: string;
}

export function SectionHeader({ kicker, title, lead, headingId }: SectionHeaderProps) {
  return (
    <header className={styles.header}>
      <span className={styles.kicker}>{kicker}</span>
      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </header>
  );
}
