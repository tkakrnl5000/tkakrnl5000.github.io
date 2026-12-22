import type { CSSProperties } from 'react';
import { siteConfig } from '../data/siteConfig';

type Tone = 'ink' | 'stone';
/** [x, y, width, height, tone, 조립 순서] */
type Block = readonly [number, number, number, number, Tone, number];

/**
 * 300 x 100 모듈 위에 짠 I, S, U.
 * 사각형만 사용하므로 어떤 비율로 늘려도 모서리가 흐트러지지 않습니다.
 */
const BLOCKS: readonly Block[] = [
  // I
  [0, 0, 14, 100, 'stone', 0],
  [14, 0, 42, 100, 'ink', 1],
  [56, 0, 14, 100, 'stone', 2],
  // S
  [72, 0, 110, 25, 'ink', 3],
  [72, 25, 42, 13, 'ink', 4],
  [114, 25, 68, 13, 'stone', 4],
  [72, 38, 110, 24, 'ink', 5],
  [72, 62, 68, 13, 'stone', 6],
  [140, 62, 42, 13, 'ink', 6],
  [72, 75, 110, 25, 'ink', 7],
  // U
  [184, 0, 42, 100, 'ink', 6],
  [226, 0, 32, 75, 'stone', 7],
  [226, 75, 32, 25, 'ink', 8],
  [258, 0, 42, 100, 'ink', 9],
];

interface IsuArtworkProps {
  className?: string;
}

export function IsuArtwork({ className }: IsuArtworkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {BLOCKS.map(([x, y, width, height, tone, order]) => (
        <rect
          key={`${x}-${y}`}
          className={height > width ? 'isu-block isu-block--y' : 'isu-block isu-block--x'}
          x={x}
          y={y}
          width={width}
          height={height}
          fill={tone === 'ink' ? 'var(--color-ink)' : 'var(--color-stone)'}
          style={{ '--order': order } as CSSProperties}
        />
      ))}
    </svg>
  );
}

export const MASTHEAD_ID = 'top';

export function GeometricMasthead() {
  return (
    <header id={MASTHEAD_ID} className="masthead" tabIndex={-1} aria-label={siteConfig.brand}>
      <IsuArtwork className="masthead-art" />
    </header>
  );
}
