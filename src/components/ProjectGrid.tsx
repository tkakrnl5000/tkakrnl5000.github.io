import type { IndexedProject } from '../types/project';
import { RESULTS_ID } from './FilterBar';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  projects: IndexedProject[];
  isFiltered: boolean;
  onOpen: (slug: string) => void;
  onReset: () => void;
}

type Span = 'third' | 'half' | 'full';

/**
 * 데스크톱에서 빈칸이 남지 않도록 카드 너비를 정합니다.
 * 셋씩 나누고 남는 카드는 앞줄을 두 장짜리로 바꿔 채웁니다. (5장: 2+3, 7장: 2+2+3)
 */
function spanOf(position: number, count: number): Span {
  if (count === 1) return 'full';
  const halves = count % 3 === 0 ? 0 : count % 3 === 2 ? 2 : 4;
  return position < halves ? 'half' : 'third';
}

export function ProjectGrid({ projects, isFiltered, onOpen, onReset }: ProjectGridProps) {
  // 엇갈린 배치는 세 열이 꽉 찰 때만 씁니다. 그 밖에는 줄을 맞춥니다.
  const isStaggered = !isFiltered && projects.length % 3 === 0;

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
        <ul className="project-grid" data-layout={isStaggered ? 'staggered' : 'aligned'}>
          {projects.map((project, position) => (
            <li key={project.slug} data-span={spanOf(position, projects.length)}>
              <ProjectCard project={project} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
