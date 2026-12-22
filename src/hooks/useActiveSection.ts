import { useEffect, useState } from 'react';

export type SectionId = 'top' | 'featured' | 'archive' | 'kinetic' | 'footer';

/**
 * 화면 높이의 probe(0~1) 지점에 놓인 가로선이 지금 어느 구간을 지나는지 알려 줍니다.
 * 구간은 data-section 속성으로 표시하며, 여러 요소가 같은 이름을 나눠 가질 수 있습니다.
 */
export function useActiveSection(probe: number): SectionId {
  const [active, setActive] = useState<SectionId>('top');

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')];
    const crossing = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) crossing.add(target);
          else crossing.delete(target);
        }
        const current = sections.findLast((section) => crossing.has(section));
        if (current) setActive(current.dataset.section as SectionId);
      },
      { rootMargin: `${-probe * 100}% 0px ${(probe - 1) * 100}% 0px` },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [probe]);

  return active;
}
