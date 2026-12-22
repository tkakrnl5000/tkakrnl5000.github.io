import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { siteConfig } from '../data/siteConfig';
import { ContourBackdrop } from './ContourBackdrop';

gsap.registerPlugin(ScrollTrigger);

/** swiss.css의 .kinetic 고정 구간과 같은 조건이어야 합니다. */
const PINNED = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

/** 글자별 가로 출발 위치(열 너비 기준 %)와 등장 시점 */
const LANES = [
  { from: 30, at: 0.04 },
  { from: 46, at: 0.2 },
  { from: 60, at: 0.34 },
  { from: 34, at: 0.48 },
];

/** 네 글자를 한 번에 꿰는 서명 획. 화면 비율이 달라도 가운데를 기준으로 채웁니다. */
const SIGNATURE =
  'M-60 700C120 700 250 610 330 450S470 170 590 210S640 520 720 640S960 760 1020 560S900 250 1010 210S1240 420 1500 180';

/**
 * 획의 길이를 이 값으로 정규화합니다. GSAP이 px 값을 정수로 반올림하므로 1처럼 작으면
 * 서서히 그려지지 않고 한 번에 나타납니다. swiss.css의 stroke-dasharray와 같아야 합니다.
 */
const SIGNATURE_LENGTH = 1000;

export function KineticChapter() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia(root);
    media.add(PINNED, () => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom bottom', scrub: true },
      });

      timeline.fromTo(
        '.kinetic-diamond',
        { rotation: 45, scale: 0.16 },
        { rotation: 225, scale: 1, duration: 1 },
        0,
      );
      timeline.fromTo(
        '.kinetic-signature path',
        { strokeDashoffset: SIGNATURE_LENGTH },
        { strokeDashoffset: 0, duration: 1 },
        0,
      );
      gsap.utils.toArray<HTMLElement>('.kinetic-lane').forEach((lane, position) => {
        const { from, at } = LANES[position % LANES.length] ?? { from: 0, at: 0 };
        timeline
          .fromTo(
            lane.querySelector('.kinetic-letter'),
            { yPercent: 104 },
            { yPercent: 0, duration: 0.3, ease: 'power3.out' },
            at,
          )
          .fromTo(lane, { xPercent: from }, { xPercent: 0, duration: 0.44, ease: 'power2.inOut' }, at);
      });
      // 완성된 단어를 읽을 시간을 남겨 둡니다.
      timeline.to({}, { duration: 0.08 });

      // 필터 결과나 글꼴 로딩으로 문서 높이가 바뀌면 시작 지점을 다시 계산합니다.
      let height = document.body.offsetHeight;
      const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
      const observer = new ResizeObserver(() => {
        if (document.body.offsetHeight === height) return;
        height = document.body.offsetHeight;
        refresh.restart(true);
      });
      observer.observe(document.body);

      return () => {
        observer.disconnect();
        refresh.kill();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="kinetic"
      className="kinetic surface--limestone stair"
      tabIndex={-1}
      aria-labelledby="kinetic-title"
      data-section="kinetic"
    >
      <h2 id="kinetic-title" className="sr-only">
        {siteConfig.kinetic.letters.join('')}
      </h2>
      <div className="kinetic-stage">
        <ContourBackdrop tone="light" offset={[300, 420]} />
        <div className="kinetic-lines" aria-hidden="true">
          {siteConfig.kinetic.letters.map((letter) => (
            <span key={letter} />
          ))}
        </div>
        <div className="kinetic-diamond" aria-hidden="true" />
        <div className="kinetic-word" aria-hidden="true">
          {siteConfig.kinetic.letters.map((letter) => (
            <span key={letter} className="kinetic-lane">
              <span className="kinetic-mask">
                <span className="kinetic-letter">{letter}</span>
              </span>
            </span>
          ))}
        </div>
        <svg
          className="kinetic-signature"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <path d={SIGNATURE} pathLength={SIGNATURE_LENGTH} />
        </svg>
        <p className="kinetic-caption">{siteConfig.kinetic.caption}</p>
      </div>
    </section>
  );
}
