import { useEffect, useState } from 'react';
import { siteConfig, statusLabels } from '../data/siteConfig';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';
import { MASTHEAD_ID, Wordmark } from './GeometricMasthead';
import { MENU_ID } from './NavigationOverlay';
import { RollText } from './RollText';

/** 헤더가 지나는 구간에 맞춰 띠의 표면색을 고릅니다. */
const TONES: Record<SectionId, 'light' | 'olive' | 'carbon'> = {
  top: 'light',
  featured: 'olive',
  archive: 'carbon',
  kinetic: 'light',
  footer: 'light',
};

interface StickyHeaderProps {
  liveCount: number;
  isMenuOpen: boolean;
  onNavigate: (targetId: string) => void;
  onShowLive: () => void;
  onOpenMenu: () => void;
}

export function StickyHeader({ liveCount, isMenuOpen, onNavigate, onShowLive, onOpenMenu }: StickyHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionUnderHeader = useActiveSection(0.04);
  const activeSection = useActiveSection(0.4);

  useEffect(() => {
    const masthead = document.getElementById(MASTHEAD_ID);
    if (!masthead) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setIsScrolled(!entry.isIntersecting);
      },
      { rootMargin: '-62px 0px 0px 0px' },
    );
    observer.observe(masthead);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-header" data-scrolled={isScrolled} data-tone={TONES[sectionUnderHeader]}>
      <div className="site-header-bar" aria-hidden="true" />

      {/* 흰 글자를 difference로 겹치는 층. 마스트헤드 블록이 뒤로 지나가도 늘 대비가 유지됩니다. */}
      <div className="site-header-text">
        <a
          className="site-header-brand"
          href={`#${MASTHEAD_ID}`}
          aria-label={`${siteConfig.brand}, 맨 위로 이동`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(MASTHEAD_ID);
          }}
        >
          <Wordmark />
        </a>
        <nav className="site-header-nav" aria-label="주요 메뉴">
          {siteConfig.navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? 'true' : undefined}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(id);
              }}
            >
              <RollText>{label}</RollText>
            </a>
          ))}
        </nav>
      </div>

      <div className="site-header-tools">
        <button
          type="button"
          className="live-pill"
          aria-label={`${statusLabels.live} ${liveCount}개 사이트만 보기`}
          onClick={onShowLive}
        >
          <RollText>{`${statusLabels.live} ${liveCount}`}</RollText>
        </button>
        <button
          type="button"
          className="menu-toggle"
          aria-label="메뉴 열기"
          aria-haspopup="dialog"
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          onClick={onOpenMenu}
        >
          <span className="menu-toggle-lines" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
