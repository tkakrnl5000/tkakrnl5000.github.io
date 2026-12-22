import { useEffect, useRef } from 'react';

/**
 * 문서 전체 스크롤 진행률(0~1)을 프레임당 최대 한 번 콜백으로 전달합니다.
 * 리렌더링 없이 SVG 속성을 직접 갱신할 때 사용합니다.
 */
export function useScrollProgress(onProgress: (progress: number) => void): void {
  const callback = useRef(onProgress);

  useEffect(() => {
    callback.current = onProgress;
  });

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      callback.current(Math.min(1, Math.max(0, progress)));
    };
    const request = () => {
      if (frame === 0) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    const observer = new ResizeObserver(request);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      observer.disconnect();
    };
  }, []);
}
