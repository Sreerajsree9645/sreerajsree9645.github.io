import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { Project } from '../../types/portfolio';
import { ProjectCard } from './ProjectCard';
import styles from './Work.module.css';

interface WorkProps {
  projects: Project[];
}

export function Work({ projects }: WorkProps) {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="Selected Work"
            title="Production systems and projects"
            lead="Context, engineering ownership, technology choices, and verified outcomes."
            headingId="work-heading"
          />

          <div className={styles.list}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
