import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import type { IndexedProject } from '../types/project';
import { ContourBackdrop } from './ContourBackdrop';
import { ProjectThumbnail, StatusMark } from './ProjectCard';

gsap.registerPlugin(ScrollTrigger, CustomEase);

/** tokens.css의 --ease-lando와 같은 곡선 */
const EASE_LANDO = CustomEase.create('lando', '0.65,0.05,0,1');

interface FeaturedCardProps {
  project: IndexedProject;
  onOpen: (slug: string) => void;
  priority: boolean;
}

function FeaturedCard({ project, onOpen, priority }: FeaturedCardProps) {
  return (
    <article className="feature">
      <button
        type="button"
        className="card-trigger"
        aria-haspopup="dialog"
        aria-label={`${project.title} 자세히 보기`}
        onClick={() => onOpen(project.slug)}
      />
      <div className="feature-media">
        <div className="feature-frame">
          <div className="feature-figure">
            <ProjectThumbnail project={project} loading={priority ? 'priority' : 'lazy'} />
          </div>
        </div>
        <div className="feature-notch">
          <h3 className="feature-title">{project.title}</h3>
          <p className="feature-meta">
            <span className="feature-date">{project.createdAt}</span>
            <StatusMark status={project.status} />
          </p>
        </div>
      </div>
      <div className="feature-copy">
        <span className="feature-index">{project.index}</span>
        <p className="feature-summary">{project.summary}</p>
        <p className="feature-category">{project.category}</p>
      </div>
    </article>
  );
}

interface FeaturedSectionProps {
  projects: IndexedProject[];
  onOpen: (slug: string) => void;
}

export function FeaturedSection({ projects, onOpen }: FeaturedSectionProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // 라임 막이 제목을 덮었다가 걷히며 글자를 남깁니다. 동작 줄이기에서는 처음부터 글자가 보입니다.
  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const media = gsap.matchMedia(heading);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        defaults: { duration: 0.75, ease: EASE_LANDO },
        scrollTrigger: { trigger: heading, start: 'top 82%', once: true },
      });
      gsap.utils.toArray<HTMLElement>('.wipe').forEach((wipe, position) => {
        const text = wipe.querySelector('.wipe-text');
        const curtain = wipe.querySelector('.wipe-curtain');
        const at = position * 0.14;
        gsap.set(text, { opacity: 0 });
        gsap.set(curtain, { scaleX: 0, transformOrigin: '0% 50%' });
        timeline
          .to(curtain, { scaleX: 1 }, at)
          .set(text, { opacity: 1 }, at + 0.75)
          .set(curtain, { transformOrigin: '100% 50%' }, at + 0.75)
          .to(curtain, { scaleX: 0 }, at + 0.76);
      });
    });
    return () => media.revert();
  }, []);

  if (projects.length === 0) return null;

  return (
    <section
      id="featured"
      className="section surface--olive stair"
      tabIndex={-1}
      aria-labelledby="featured-title"
      data-section="featured"
    >
      <ContourBackdrop tone="olive" offset={[420, 200]} />
      <div className="swiss-grid section-head">
        <h2 ref={headingRef} id="featured-title" className="section-title">
          <span className="wipe">
            <span className="wipe-text">대표작</span>
            <span className="wipe-curtain" aria-hidden="true" />
          </span>{' '}
          <span className="wipe">
            <span className="wipe-text section-title-serif" lang="en">
              Selected Works
            </span>
            <span className="wipe-curtain" aria-hidden="true" />
          </span>
        </h2>
        <p className="section-statement">
          먼저 둘러보면 좋은 사이트입니다. 이미지를 누르면 제작 내용과 접속 링크를 볼 수 있습니다.
        </p>
      </div>
      <ul className="featured-list">
        {projects.map((project, position) => (
          <li key={project.slug}>
            <FeaturedCard project={project} onOpen={onOpen} priority={position === 0} />
          </li>
        ))}
      </ul>
    </section>
  );
}
