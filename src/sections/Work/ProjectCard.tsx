import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { LuArrowUpRight, LuChevronDown } from 'react-icons/lu';
import { Tag } from '../../components/ui/Tag/Tag';
import type { Project } from '../../types/portfolio';
import { cn } from '../../utils/cn';
import { ProjectIllustration } from './ProjectIllustration';
import styles from './Work.module.css';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const panelId = `project-details-${project.id}`;

  return (
    <article className={styles.projectCard}>
      <div className={styles.layoutGrid}>
        <div>
          <div className={styles.topRow}>
            <span className={styles.context}>{project.context}</span>
            <span className={styles.period}>{project.period}</span>
          </div>

          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.role}>{project.role}</p>
          <p className={styles.summary}>{project.summary}</p>

          <p className={styles.outcome}>
            <span className={styles.outcomeLabel}>Result</span>
            {project.outcome}
          </p>

          <ul className={styles.stack} aria-label={`${project.title} technology stack`}>
            {project.stack.map((tech) => (
              <li key={tech}>
                <Tag label={tech} />
              </li>
            ))}
          </ul>
        </div>

        <ProjectIllustration id={project.id} />
      </div>

      <div className={styles.footerRow}>
        <button
          type="button"
          className={styles.toggleButton}
          onClick={() => {
            setIsExpanded((prev) => !prev);
          }}
          aria-expanded={isExpanded}
          aria-controls={panelId}
        >
          <span>{isExpanded ? 'Hide technical details' : 'Technical details'}</span>
          <LuChevronDown
            className={cn(styles.chevron, isExpanded && styles.chevronOpen)}
            aria-hidden={true}
          />
        </button>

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

      <AnimatePresence initial={false}>
        {isExpanded ? (
          <motion.div
            id={panelId}
            className={styles.detailsPanel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className={styles.detailsList}>
              {project.details.map((detail) => (
                <li key={detail} className={styles.detailItem}>
                  {detail}
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}
