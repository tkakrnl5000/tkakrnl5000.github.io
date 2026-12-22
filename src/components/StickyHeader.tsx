import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { MASTHEAD_ID } from './GeometricMasthead';

interface StickyHeaderProps {
  total: number;
  visible: number;
  isFiltered: boolean;
  onNavigate: (targetId: string) => void;
}

export function StickyHeader({ total, visible, isFiltered, onNavigate }: StickyHeaderProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const masthead = document.getElementById(MASTHEAD_ID);
    if (!masthead) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setIsRevealed(!entry.isIntersecting);
    });
    observer.observe(masthead);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-header" data-revealed={isRevealed} inert={!isRevealed}>
      <a
        className="site-header-brand"
        href={`#${MASTHEAD_ID}`}
        aria-label={`${siteConfig.brand}, 맨 위로 이동`}
        onClick={(event) => {
          event.preventDefault();
          onNavigate(MASTHEAD_ID);
        }}
      >
        {siteConfig.brand}
      </a>
      <nav className="site-header-nav" aria-label="주요 메뉴">
        {siteConfig.navigation.map(({ id, label }) => (
          <a
            key={id}
            className="text-link"
            href={`#${id}`}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(id);
            }}
          >
            {label}
          </a>
        ))}
      </nav>
      <p className="site-header-count">{isFiltered ? `${visible} / ${total}개` : `${total}개`}</p>
    </div>
  );
}
