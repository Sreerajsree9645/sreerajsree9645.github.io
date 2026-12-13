import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { Tag } from '../../components/ui/Tag/Tag';
import type { SkillGroup } from '../../types/portfolio';
import { getSkillIcon } from '../../utils/skillIcons';
import styles from './Skills.module.css';

interface SkillsProps {
  groups: SkillGroup[];
  practices: string[];
}

export function Skills({ groups, practices }: SkillsProps) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="Technical Stack"
            title="Skills and tools"
            lead="Technologies used in production applications, infrastructure, and automated testing."
            headingId="skills-heading"
          />

          <div className={styles.groups}>
            {groups.map((group) => (
              <div key={group.id} className={styles.row}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <ul className={styles.items}>
                  {group.items.map((skill) => {
                    const Icon = getSkillIcon(skill.iconKey);
                    return (
                      <li key={skill.name} className={styles.skillChip}>
                        <Icon className={styles.icon} aria-hidden={true} />
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            <div className={styles.row}>
              <h3 className={styles.groupTitle}>Engineering Practices</h3>
              <ul className={styles.items}>
                {practices.map((practice) => (
                  <li key={practice}>
                    <Tag label={practice} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
