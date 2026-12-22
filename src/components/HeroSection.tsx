import { useState, type FocusEvent } from 'react';
import { siteConfig, statusLabels } from '../data/siteConfig';
import type { IndexedProject } from '../types/project';
import { ContourBackdrop } from './ContourBackdrop';
import { Wordmark } from './GeometricMasthead';
import { ProjectThumbnail, StatusMark, warmThumbnail } from './ProjectCard';
import { RollText } from './RollText';

/** swiss.css에서 .stage-view가 나타나는 조건과 같아야 합니다. */
const STAGE_VISIBLE = '(min-width: 1024px)';

interface HeroSectionProps {
  projects: IndexedProject[];
  liveCount: number;
  onOpen: (slug: string) => void;
  onNavigate: (targetId: string) => void;
}

export function HeroSection({ projects, liveCount, onOpen, onNavigate }: HeroSectionProps) {
  const [isPreviewing, setIsPreviewing] = useState(false);
  // 마지막 항목이 현재 작품이고, 그 앞은 전환되는 동안 뒤에 깔리는 직전 작품입니다.
  const [layers, setLayers] = useState<IndexedProject[]>([]);

  const preview = (project: IndexedProject) => {
    if (!window.matchMedia(STAGE_VISIBLE).matches) return;
    setIsPreviewing(true);
    setLayers((current) =>
      current.at(-1)?.slug === project.slug ? current : [...current.slice(-1), project],
    );
    const position = projects.indexOf(project);
    [projects[position + 1], projects[position - 1]].forEach(warmThumbnail);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPreviewing(false);
  };

  const latestYear = projects.reduce((latest, { createdAt }) => {
    const year = createdAt.slice(0, 4);
    return year > latest ? year : latest;
  }, '');
  const pad = (count: number) => String(count).padStart(2, '0');

  return (
    <section className="hero surface--limestone" aria-labelledby="hero-title" data-section="top">
      <ContourBackdrop tone="light" />
      <div className="swiss-grid hero-grid">
        <div className="hero-intro">
          <div className="hero-heading">
            <h1 id="hero-title" className="hero-title">
              <Wordmark />
            </h1>
            <p className="hero-descriptor">{siteConfig.descriptor}</p>
          </div>

          <div className="stage">
            <div className="stage-view" data-previewing={isPreviewing} aria-hidden="true">
              <div className="stage-rest">
                <ContourBackdrop tone="map" offset={[-240, -120]} />
                <p className="stage-hint">목록에 커서를 올리면 이곳에 미리보기가 나타납니다.</p>
              </div>
              {layers.map((project) => (
                <div key={project.slug} className="stage-layer">
                  <ProjectThumbnail project={project} loading="eager" />
                  <p className="stage-label">
                    <span className="stage-label-index">{project.index}</span>
                    <strong>{project.title}</strong>
                    <span className="stage-label-category">{project.category}</span>
                    <StatusMark status={project.status} />
                  </p>
                </div>
              ))}
            </div>

            <div className="stage-notch">
              <a
                className="stage-link"
                href="#featured"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('featured');
                }}
              >
                <RollText>대표작 보기 ↓</RollText>
              </a>
              <p className="telemetry">
                <span className="telemetry-dot" aria-hidden="true" />
                {`LIVE ${pad(liveCount)} · ARCHIVE ${pad(projects.length)} · ${latestYear}`}
              </p>
            </div>
          </div>
        </div>

        <nav
          className="quick-index"
          aria-label="프로젝트 목차"
          onPointerLeave={() => setIsPreviewing(false)}
          onBlur={handleBlur}
        >
          <ol>
            {projects.map((project) => (
              <li key={project.slug}>
                <button
                  type="button"
                  className="quick-row"
                  aria-haspopup="dialog"
                  onClick={() => onOpen(project.slug)}
                  onPointerEnter={() => preview(project)}
                  onFocus={() => preview(project)}
                >
                  <span className="quick-row-index">{project.index}</span>
                  <span className="quick-row-title">{project.title}</span>
                  <span className="quick-row-meta">
                    <span className="quick-row-status">{statusLabels[project.status]}</span>
                    <span className="quick-row-date">{project.createdAt}</span>
                  </span>
                  <span className="quick-row-summary">{project.summary}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
