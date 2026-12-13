import type { CSSProperties } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import type { Project } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import { getTechVisualByName } from '../../utils/skillIcons';
import { ProjectIllustration } from './ProjectIllustration';
import styles from './Work.module.css';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.projectCard}>
      <div className={styles.layoutGrid}>
        <div className={styles.leftColumn}>
          <ProjectIllustration id={project.id} />

          <div className={styles.titleBlock}>
            <div className={styles.titleRow}>
              <h3 className={styles.title}>{project.title}</h3>
              <span className={styles.company}>{project.context}</span>
            </div>
            <p className={styles.role}>{project.role}</p>
          </div>

          <p className={styles.summary}>{project.summary}</p>

          <ul className={styles.stack} aria-label={`${project.title} technology stack`}>
            {project.stack.map((tech) => {
              const { Icon, lightColor, darkColor } = getTechVisualByName(tech);
              const iconStyle = {
                '--icon-light': lightColor,
                '--icon-dark': darkColor,
              } as CSSProperties;

              return (
                <li key={tech} className={styles.stackPill}>
                  <span style={iconStyle} aria-hidden="true">
                    <Icon className={styles.stackIcon} aria-hidden={true} />
                  </span>
                  <span>{tech}</span>
                </li>
              );
            })}
          </ul>

          {project.liveUrl || project.repoUrl ? (
            <div className={styles.externalLinks}>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  <span>Live project</span>
                  <LuArrowUpRight aria-hidden={true} />
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  <span>Source</span>
                  <LuArrowUpRight aria-hidden={true} />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className={styles.rightColumn}>
          <ul className={styles.detailsList}>
            {project.details.map((detail) => (
              <li key={detail} className={styles.detailItem}>
                {detail}
              </li>
            ))}
            <li className={cn(styles.detailItem, styles.resultItem)}>Outcome: {project.outcome}</li>
          </ul>
        </div>
      </div>
    </article>
  );
}
