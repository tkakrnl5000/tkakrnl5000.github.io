import type { IndexedProject } from '../types/project';
import { RESULTS_ID } from './FilterBar';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  projects: IndexedProject[];
  isFiltered: boolean;
  onOpen: (slug: string) => void;
  onReset: () => void;
}

export function ProjectGrid({ projects, isFiltered, onOpen, onReset }: ProjectGridProps) {
  return (
    <div id={RESULTS_ID} role="tabpanel" aria-label="사이트 목록">
      {projects.length === 0 ? (
        <div className="empty">
          <p className="empty-title">조건에 맞는 사이트가 없습니다.</p>
          <p className="empty-hint">검색어를 줄이거나 필터를 초기화하면 전체 목록을 다시 볼 수 있습니다.</p>
          <button type="button" className="button button--solid" onClick={onReset}>
            필터 초기화
          </button>
        </div>
      ) : (
        <ul className="project-grid swiss-grid" data-layout={isFiltered ? 'uniform' : 'rhythm'}>
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
