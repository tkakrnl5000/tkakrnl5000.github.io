import { memo, useRef } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';

type Tone = 'ink' | 'stone' | 'gap';

/** I, S, U의 단면을 한 줄로 압축한 막대 배열: [두께, 색] */
const WORD: readonly (readonly [number, Tone])[] = [
  // I
  [2, 'stone'],
  [6, 'ink'],
  [2, 'stone'],
  [1, 'gap'],
  // S
  [4, 'ink'],
  [2, 'stone'],
  [4, 'ink'],
  [2, 'stone'],
  [4, 'ink'],
  [1, 'gap'],
  // U
  [6, 'ink'],
  [5, 'stone'],
  [6, 'ink'],
  [2, 'gap'],
];

const REPEATS = 4;
const LENGTH = 1000;
const LENS_WIDTH = 0.13;
/** 라임 초점 막대의 두께와, 어떤 막대 위에서도 읽히도록 두르는 카본 테두리 */
const FOCUS_SIZE = 9;
const FOCUS_EDGE = 3;

const BARS = Array.from({ length: REPEATS }, () => WORD)
  .flat()
  .slice(0, -1);

const TOTAL_WEIGHT = BARS.reduce((sum, [weight]) => sum + weight, 0);

/** 각 막대의 중심 위치(0~1) */
const CENTERS = BARS.map(([weight], position) => {
  const before = BARS.slice(0, position).reduce((sum, [previous]) => sum + previous, 0);
  return (before + weight / 2) / TOTAL_WEIGHT;
});

/** 스크롤 위치 근처의 막대는 넓어지고 나머지는 압축됩니다. */
function layoutBars(progress: number): { start: number; size: number }[] {
  const scaled = BARS.map(([weight], position) => {
    const distance = ((CENTERS[position] ?? 0) - progress) / LENS_WIDTH;
    return weight * (0.32 + 2.4 * Math.exp(-0.5 * distance * distance));
  });
  const total = scaled.reduce((sum, size) => sum + size, 0);

  let start = 0;
  return scaled.map((value) => {
    const size = (value / total) * LENGTH;
    const bar = { start, size };
    start += size;
    return bar;
  });
}

/** 압축된 배열 안에서 렌즈의 중심이 실제로 놓이는 위치 */
function focusStart(progress: number, layout: { start: number; size: number }[]): number {
  let before = 0;
  let center = LENGTH;
  for (const [position, [weight]] of BARS.entries()) {
    const share = weight / TOTAL_WEIGHT;
    const bar = layout[position];
    if (bar && progress <= before + share) {
      center = bar.start + (bar.size * (progress - before)) / share;
      break;
    }
    before += share;
  }
  return Math.min(LENGTH - FOCUS_SIZE, Math.max(0, center - FOCUS_SIZE / 2));
}

const INITIAL = layoutBars(0);

export const BarcodeRail = memo(function BarcodeRail() {
  const railRef = useRef<SVGSVGElement>(null);
  const stripRef = useRef<SVGSVGElement>(null);

  useScrollProgress((progress) => {
    const layout = layoutBars(progress);
    const railBars = railRef.current?.children;
    const stripBars = stripRef.current?.children;

    layout.forEach(({ start, size }, position) => {
      const railBar = railBars?.[position];
      railBar?.setAttribute('y', start.toFixed(2));
      railBar?.setAttribute('height', size.toFixed(2));
      const stripBar = stripBars?.[position];
      stripBar?.setAttribute('x', start.toFixed(2));
      stripBar?.setAttribute('width', size.toFixed(2));
    });

    const focus = focusStart(progress, layout);
    railRef.current?.querySelectorAll('.barcode-focus').forEach((bar, position) => {
      bar.setAttribute('y', (position === 0 ? focus - FOCUS_EDGE : focus).toFixed(2));
    });
    stripRef.current?.querySelectorAll('.barcode-focus').forEach((bar, position) => {
      bar.setAttribute('x', (position === 0 ? focus - FOCUS_EDGE : focus).toFixed(2));
    });
  });

  const fill = (tone: Tone) =>
    tone === 'gap' ? 'var(--color-limestone)' : tone === 'ink' ? 'var(--color-carbon)' : 'var(--color-stone)';

  return (
    <div className="barcode" aria-hidden="true">
      <svg
        ref={railRef}
        className="barcode-rail"
        viewBox={`0 0 1 ${LENGTH}`}
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        {BARS.map(([, tone], position) => (
          <rect
            key={position}
            x={0}
            width={1}
            y={INITIAL[position]?.start}
            height={INITIAL[position]?.size}
            fill={fill(tone)}
          />
        ))}
        <rect
          className="barcode-focus"
          width={1}
          height={FOCUS_SIZE + FOCUS_EDGE * 2}
          y={-FOCUS_EDGE}
          fill="var(--color-carbon)"
        />
        <rect className="barcode-focus" width={1} height={FOCUS_SIZE} fill="var(--color-lime)" />
      </svg>
      <svg
        ref={stripRef}
        className="barcode-strip"
        viewBox={`0 0 ${LENGTH} 1`}
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        {BARS.map(([, tone], position) => (
          <rect
            key={position}
            y={0}
            height={1}
            x={INITIAL[position]?.start}
            width={INITIAL[position]?.size}
            fill={fill(tone)}
          />
        ))}
        <rect
          className="barcode-focus"
          height={1}
          width={FOCUS_SIZE * 2 + FOCUS_EDGE * 2}
          x={-FOCUS_EDGE}
          fill="var(--color-carbon)"
        />
        <rect className="barcode-focus" height={1} width={FOCUS_SIZE * 2} fill="var(--color-lime)" />
      </svg>
    </div>
  );
});
