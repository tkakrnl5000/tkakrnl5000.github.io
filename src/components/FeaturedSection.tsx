import type { IndexedProject } from '../types/project';
import { ProjectCard } from './ProjectCard';

interface FeaturedSectionProps {
  projects: IndexedProject[];
  onOpen: (slug: string) => void;
}

export function FeaturedSection({ projects, onOpen }: FeaturedSectionProps) {
  if (projects.length === 0) return null;

  return (
    <section className="section" aria-labelledby="featured-title">
      <div id="featured" tabIndex={-1}>
        <h2 id="featured-title" className="section-title">
          대표작
        </h2>
        <ul className="featured-list swiss-grid">
          {projects.map((project, position) => (
            <li key={project.slug}>
              <ProjectCard project={project} onOpen={onOpen} size="large" priority={position === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
