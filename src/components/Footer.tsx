import { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import type { IndexedProject } from '../types/project';
import { ContourBackdrop } from './ContourBackdrop';
import { IsuArtwork, MASTHEAD_ID, Wordmark } from './GeometricMasthead';
import { RollText } from './RollText';

interface MarqueeListProps {
  projects: IndexedProject[];
  /** 끊김 없이 이어 보이게 하는 사본. 초점과 보조 기술에서 제외합니다. */
  isCopy?: boolean;
}

function MarqueeList({ projects, isCopy = false }: MarqueeListProps) {
  return (
    <ul className="marquee-list" aria-hidden={isCopy || undefined} inert={isCopy}>
      {projects.map((project) => (
        <li key={project.slug}>
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.title.split(' · ')[0]}
          </a>
        </li>
      ))}
    </ul>
  );
}

interface FooterProps {
  projects: IndexedProject[];
  onNavigate: (targetId: string) => void;
}

export function Footer({ projects, onNavigate }: FooterProps) {
  const [isPaused, setIsPaused] = useState(false);
  const liveProjects = projects.filter((project) => project.status === 'live' && project.url);

  return (
    <footer className="footer" data-section="footer">
      <div className="footer-frame">
        <div className="footer-card surface--olive">
          <ContourBackdrop tone="olive" offset={[640, 120]} />
          <IsuArtwork className="footer-emblem" />

          <p className="footer-statement">
            <Wordmark />
            <span className="footer-line">
              AI로 만든 <span className="footer-count">{projects.length}</span>개의 웹
            </span>
          </p>

          <section className="marquee" aria-label="지금 접속할 수 있는 사이트">
            <div className="marquee-window">
              <div className="marquee-track" data-paused={isPaused}>
                <MarqueeList projects={liveProjects} />
                <MarqueeList projects={liveProjects} isCopy />
              </div>
            </div>
            <button type="button" className="marquee-toggle" onClick={() => setIsPaused((paused) => !paused)}>
              <span className="marquee-toggle-glyph" data-paused={isPaused} aria-hidden="true" />
              {isPaused ? '다시 흐르기' : '흐름 멈추기'}
            </button>
          </section>
        </div>

        <p className="footer-corner footer-corner--start">{siteConfig.copyright}</p>
        <button
          type="button"
          className="footer-corner footer-corner--end"
          onClick={() => onNavigate(MASTHEAD_ID)}
        >
          <RollText>맨 위로 ↑</RollText>
        </button>
      </div>
      <IsuArtwork className="footer-bar" />
    </footer>
  );
}
