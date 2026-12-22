import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Lenis를 GSAP 티커에 연결합니다. 동작 줄이기 설정에서는 네이티브 스크롤만 사용합니다.
 *
 * lenis.css는 일부러 불러오지 않습니다. 정지 상태에서 <html>에 overflow: clip을 걸기 때문입니다.
 * 모달의 스크롤 격리는 overscroll-behavior와 paused 옵션이 맡습니다.
 */
export function useSmoothScroll(paused: boolean): (targetId: string) => void {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION);
    let teardown: (() => void) | null = null;

    const setup = () => {
      teardown?.();
      teardown = null;
      if (media.matches) return;

      const lenis = new Lenis({ autoRaf: false, lerp: 0.12 });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      if (pausedRef.current) lenis.stop();
      lenisRef.current = lenis;

      teardown = () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenisRef.current = null;
      };
    };

    setup();
    media.addEventListener('change', setup);
    return () => {
      media.removeEventListener('change', setup);
      teardown?.();
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [paused]);

  return useCallback((targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin);

    if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: 1.1 });
    else window.scrollTo({ top, behavior: 'instant' });

    // 키보드와 스크린 리더의 읽기 위치도 함께 옮깁니다.
    target.focus({ preventScroll: true });
  }, []);
}
