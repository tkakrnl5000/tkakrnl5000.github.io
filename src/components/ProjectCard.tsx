import { useState } from 'react';
import { statusLabels } from '../data/siteConfig';
import type { IndexedProject, ProjectStatus } from '../types/project';

export function StatusMark({ status }: { status: ProjectStatus }) {
  return (
    <span className="status-mark">
      <span className="status-glyph" data-status={status} aria-hidden="true" />
      {statusLabels[status]}
    </span>
  );
}

function resolveThumbnail(path: string): string {
  return /^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path}`;
}

interface ProjectThumbnailProps {
  project: IndexedProject;
  /** eager: 즉시 로드, priority: 즉시 로드하면서 우선순위도 높임 */
  loading?: 'lazy' | 'eager' | 'priority';
}

/** 이미지가 없거나 불러오지 못하면 타이포그래피 플레이스홀더를 대신 그립니다. */
export function ProjectThumbnail({ project, loading = 'lazy' }: ProjectThumbnailProps) {
  const [failedPath, setFailedPath] = useState<string | null>(null);
  const { thumbnail } = project;

  if (!thumbnail || failedPath === thumbnail) {
    return (
      <span className="placeholder">
        <span className="placeholder-block placeholder-block--a" />
        <span className="placeholder-block placeholder-block--b" />
        <span className="placeholder-block placeholder-block--c" />
        <span className="placeholder-index">{project.index}</span>
        <span className="placeholder-label">
          <strong>{project.title}</strong>
          <span>{project.category}</span>
        </span>
      </span>
    );
  }

  return (
    <img
      className="thumbnail-image"
      src={resolveThumbnail(thumbnail)}
      alt=""
      width={1200}
      height={800}
      decoding="async"
      loading={loading === 'lazy' ? 'lazy' : undefined}
      fetchPriority={loading === 'priority' ? 'high' : undefined}
      onError={() => setFailedPath(thumbnail)}
    />
  );
}

interface ProjectCardProps {
  project: IndexedProject;
  onOpen: (slug: string) => void;
  size?: 'standard' | 'large';
  priority?: boolean;
}

export function ProjectCard({ project, onOpen, size = 'standard', priority = false }: ProjectCardProps) {
  return (
    <article className="card" data-size={size}>
      <div className="card-meta">
        <span className="card-index">{project.index}</span>
        <div className="card-heading">
          <h3 className="card-title">{project.title}</h3>
          <p className="card-summary">{project.summary}</p>
        </div>
        <div className="card-status">
          <StatusMark status={project.status} />
          <span className="card-date">{project.createdAt}</span>
        </div>
      </div>
      <button
        type="button"
        className="card-trigger"
        aria-haspopup="dialog"
        aria-label={`${project.title} 자세히 보기`}
        onClick={() => onOpen(project.slug)}
      >
        <span className="card-figure">
          <ProjectThumbnail project={project} loading={priority ? 'priority' : 'lazy'} />
        </span>
      </button>
    </article>
  );
}
