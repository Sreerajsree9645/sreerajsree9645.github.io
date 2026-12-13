import type { SkillItem } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import { getSkillVisual } from '../../utils/skillIcons';
import styles from './SkillMarquee.module.css';

interface SkillMarqueeProps {
  items: SkillItem[];
}

export function SkillMarquee({ items }: SkillMarqueeProps) {
  return (
    <section className={styles.marqueeSection} aria-label="Core technologies">
      <div className={styles.viewport}>
        <div className={styles.track}>
          <ul className={styles.group}>
            {items.map((skill) => {
              const { Icon } = getSkillVisual(skill.iconKey);
              return (
                <li key={skill.name} className={styles.item}>
                  <Icon className={styles.icon} aria-hidden={true} />
                  <span className={styles.label}>{skill.name}</span>
                </li>
              );
            })}
          </ul>

          <ul className={cn(styles.group, styles.groupDuplicate)} aria-hidden="true">
            {items.map((skill) => {
              const { Icon } = getSkillVisual(skill.iconKey);
              return (
                <li key={`dup-${skill.name}`} className={styles.item}>
                  <Icon className={styles.icon} aria-hidden={true} />
                  <span className={styles.label}>{skill.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
