import type { CSSProperties } from 'react';
import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { Tag } from '../../components/ui/Tag/Tag';
import type { SkillGroup } from '../../types/portfolio';
import { getSkillVisual } from '../../utils/skillIcons';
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
        </Reveal>

        <div className={styles.groups}>
          {groups.map((group, index) => (
            <Reveal key={group.id} delayMs={index * 60}>
              <div className={styles.row}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <ul className={styles.items}>
                  {group.items.map((skill) => {
                    const { Icon, lightColor, darkColor } = getSkillVisual(skill.iconKey);
                    const iconStyle = {
                      '--icon-light': lightColor,
                      '--icon-dark': darkColor,
                    } as CSSProperties;
                    return (
                      <li key={skill.name} className={styles.skillChip}>
                        <span style={iconStyle} aria-hidden="true">
                          <Icon className={styles.icon} aria-hidden={true} />
                        </span>
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delayMs={groups.length * 60}>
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
