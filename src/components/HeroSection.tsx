import { siteConfig, statusLabels } from '../data/siteConfig';
import type { IndexedProject } from '../types/project';

interface HeroSectionProps {
  projects: IndexedProject[];
  onOpen: (slug: string) => void;
  onNavigate: (targetId: string) => void;
}

export function HeroSection({ projects, onOpen, onNavigate }: HeroSectionProps) {
  return (
    <section className="hero swiss-grid" aria-labelledby="hero-title">
      <div className="hero-intro">
        <h1 id="hero-title" className="hero-title">
          {siteConfig.brand}
        </h1>
        <p className="hero-descriptor">{siteConfig.descriptor}</p>
        <a
          className="text-link hero-link"
          href="#featured"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('featured');
          }}
        >
          대표작 보기 ↓
        </a>
      </div>

      <nav className="quick-index" aria-label="프로젝트 목차">
        <ol>
          {projects.map((project) => (
            <li key={project.slug}>
              <button
                type="button"
                className="quick-row"
                aria-haspopup="dialog"
                onClick={() => onOpen(project.slug)}
              >
                <span className="quick-row-index">{project.index}</span>
                <span className="quick-row-title">{project.title}</span>
                <span className="quick-row-meta">
                  <span>{statusLabels[project.status]}</span>
                  <span className="quick-row-date">{project.createdAt}</span>
                </span>
                <span className="quick-row-summary">{project.summary}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}
