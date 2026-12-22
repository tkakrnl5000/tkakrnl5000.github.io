import { useEffect, useState } from 'react';
import { readSiteParam } from '../hooks/useProjectUrlSync';
import { IsuArtwork } from './GeometricMasthead';

const STORAGE_KEY = 'isu_intro_seen';
/** 블록 조립 시간과 퇴장 시간. swiss.css의 .intro 애니메이션과 함께 맞춥니다. */
const ASSEMBLE_MS = 1100;
const EXIT_MS = 750;

type Phase = 'assembling' | 'leaving' | 'done';

function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    // 저장소가 막힌 환경에서는 매번 보여 주는 대신 건너뜁니다.
    return true;
  }
}

function initialPhase(): Phase {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 공유 링크로 들어온 방문자는 곧바로 해당 프로젝트를 보게 합니다.
  return reduced || hasSeenIntro() || readSiteParam() ? 'done' : 'assembling';
}

export function IntroPreloader() {
  const [phase, setPhase] = useState<Phase>(initialPhase);

  useEffect(() => {
    if (phase === 'done') return;

    if (phase === 'leaving') {
      const timer = window.setTimeout(() => setPhase('done'), EXIT_MS);
      return () => window.clearTimeout(timer);
    }

    const leave = () => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // 저장에 실패해도 화면은 그대로 공개합니다.
      }
      setPhase('leaving');
    };
    const timer = window.setTimeout(leave, ASSEMBLE_MS);
    const skipEvents = ['pointerdown', 'keydown', 'wheel'] as const;
    skipEvents.forEach((type) => window.addEventListener(type, leave, { passive: true }));

    return () => {
      window.clearTimeout(timer);
      skipEvents.forEach((type) => window.removeEventListener(type, leave));
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div className="intro" data-phase={phase} aria-hidden="true">
      <IsuArtwork className="intro-art" />
    </div>
  );
}
