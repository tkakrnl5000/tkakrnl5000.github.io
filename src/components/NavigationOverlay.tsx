import { useRef } from 'react';
import { statusLabels } from '../data/siteConfig';
import { useActiveSection } from '../hooks/useActiveSection';
import type { IndexedProject } from '../types/project';
import { ContourBackdrop } from './ContourBackdrop';
import { MASTHEAD_ID, Wordmark } from './GeometricMasthead';
import { ProjectThumbnail } from './ProjectCard';
import { useModalDialog } from './ProjectDetailModal';
import { RollText } from './RollText';

export const MENU_ID = 'site-menu';

const LINKS = [
  { id: MASTHEAD_ID, label: '홈' },
  { id: 'featured', label: '대표작' },
  { id: 'archive', label: '전체 아카이브' },
  { id: 'kinetic', label: 'Y a n g' },
];

/** 메뉴 왼쪽에 미리보기로 세우는 네 작품 */
const FLAGSHIPS = ['table-club', 'touchline-football', 'paw-brawl', 't1-sanctum'];

/** 지금 보고 있는 구간의 이름 위에 긋는 물결선 */
const WAVE = `M0 12${Array.from({ length: 12 }, (_, crest) => `Q${crest * 20 + 10} ${crest % 2 === 0 ? 0 : 24} ${crest * 20 + 20} 12`).join('')}`;

interface NavigationOverlayProps {
  isOpen: boolean;
  projects: IndexedProject[];
  liveCount: number;
  onClose: () => void;
  onNavigate: (targetId: string) => void;
  onOpenProject: (slug: string) => void;
}

export function NavigationOverlay({
  isOpen,
  projects,
  liveCount,
  onClose,
  onNavigate,
  onOpenProject,
}: NavigationOverlayProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const afterClose = useRef<(() => void) | null>(null);
  const activeSection = useActiveSection(0.4);

  useModalDialog(dialogRef, isOpen, onClose);

  // 닫히면서 초점이 메뉴 버튼으로 돌아간 다음에 이동해야 스크롤과 초점이 덮어써지지 않습니다.
  const closeThen = (action: () => void) => {
    afterClose.current = action;
    onClose();
  };
  const handleClose = () => {
    onClose();
    const action = afterClose.current;
    afterClose.current = null;
    action?.();
  };

  const flagships = FLAGSHIPS.flatMap((slug) => projects.find((project) => project.slug === slug) ?? []);
  const directLinks = projects.filter((project) => project.featured && project.url);

  return (
    <dialog
      ref={dialogRef}
      id={MENU_ID}
      className="menu surface--olive"
      aria-label="전체 메뉴"
      data-lenis-prevent=""
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={handleClose}
    >
      <div className="menu-layout">
        <ContourBackdrop tone="olive" offset={[180, 60]} />

        <div className="menu-panel">
          <div className="menu-top">
            <Wordmark />
            <button type="button" className="menu-toggle" data-open="" aria-label="메뉴 닫기" onClick={onClose}>
              <span className="menu-toggle-lines" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="전체 메뉴">
            <ul className="menu-links">
              {LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    className="menu-link"
                    href={`#${id}`}
                    aria-current={activeSection === id ? 'true' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      closeThen(() => onNavigate(id));
                    }}
                  >
                    <RollText>{label}</RollText>
                    {activeSection === id && (
                      <svg className="menu-wave" viewBox="0 -4 240 32" preserveAspectRatio="none" aria-hidden="true">
                        <path d={WAVE} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-foot">
            <ul className="menu-direct">
              {directLinks.map((project) => (
                <li key={project.slug}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    <RollText>{`${project.title.split(' · ')[0]} ↗`}</RollText>
                  </a>
                </li>
              ))}
            </ul>
            <p className="menu-meta">
              {`전체 아카이브 ${projects.length}개, ${statusLabels.live} ${liveCount}개`}
            </p>
          </div>
        </div>

        <ul className="menu-tiles" aria-label="주요 작품">
          {flagships.map((project) => (
            <li key={project.slug} className="menu-tile">
              <button
                type="button"
                className="menu-tile-trigger"
                aria-haspopup="dialog"
                aria-label={`${project.title} 자세히 보기`}
                onClick={() => closeThen(() => onOpenProject(project.slug))}
              />
              <div className="menu-tile-frame">
                <ProjectThumbnail project={project} />
                <p className="menu-tile-label">
                  <span>{project.index}</span>
                  <strong>{project.title.split(' · ')[0]}</strong>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
