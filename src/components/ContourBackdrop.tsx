import { memo, useId } from 'react';

const TILE_WIDTH = 1260;
const TILE_HEIGHT = 990;
const CELL = 15;
/** 타일 경계에서 선 끝이 보이지 않도록 한 칸 바깥까지 계산하고 pattern이 잘라 내게 합니다. */
const COLUMNS = TILE_WIDTH / CELL + 2;
const ROWS = TILE_HEIGHT / CELL + 2;
/** 이보다 촘촘한 점은 곡선을 각지게 만들 뿐이라 건너뜁니다. */
const MIN_SPACING = 16;
const LEVELS = [-1.35, -1.1, -0.85, -0.6, -0.38, -0.16, 0.06, 0.28, 0.5, 0.74, 0.98, 1.24, 1.5];
const TURN = Math.PI * 2;

type Point = readonly [number, number];

/** 가로세로 모두 타일 크기를 주기로 되풀이되는 지형의 높이. 그래서 이어 붙여도 등고선이 끊기지 않습니다. */
function elevation(x: number, y: number): number {
  const u = (x / TILE_WIDTH) * TURN;
  const v = (y / TILE_HEIGHT) * TURN;
  const warpedU = u + 0.75 * Math.sin(v + 0.6) + 0.3 * Math.sin(2 * v + u);
  const warpedV = v + 0.6 * Math.sin(u + 1.9) + 0.35 * Math.cos(2 * u - v);
  return (
    Math.sin(warpedU + 0.4) * Math.cos(warpedV) +
    0.5 * Math.sin(2 * warpedU - warpedV + 1.1) +
    0.35 * Math.cos(warpedU + 2 * warpedV + 2.3)
  );
}

const HEIGHTS = Array.from({ length: ROWS + 1 }, (_, row) =>
  Array.from({ length: COLUMNS + 1 }, (_, column) => elevation((column - 1) * CELL, (row - 1) * CELL)),
);

/** 간격이 고르도록 점을 솎아 냅니다. 열린 선의 두 끝은 옆 타일과 만나므로 그대로 둡니다. */
function thin(points: Point[]): Point[] {
  const kept: Point[] = [];
  points.forEach((point, position) => {
    const previous = kept.at(-1);
    const isEnd = position === points.length - 1;
    if (!previous || isEnd || Math.hypot(point[0] - previous[0], point[1] - previous[1]) >= MIN_SPACING) {
      kept.push(point);
    }
  });
  return kept;
}

/** 꺾은선을 각 변의 중점을 지나는 부드러운 곡선으로 바꿉니다. */
function toPath(points: Point[], isClosed: boolean): string {
  const format = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const middle = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const first = points[0];
  const last = points.at(-1);
  if (!first || !last) return '';

  const start = isClosed ? middle(last, first) : first;
  const curves = points.map((point, position) => {
    const next = points[position + 1] ?? (isClosed ? first : point);
    return `Q${format(point)} ${format(middle(point, next))}`;
  });
  return `M${format(start)}${curves.join('')}`;
}

/** 마칭 스퀘어로 한 높이의 등고선을 모두 찾아 이어 줍니다. */
function traceLevel(level: number): string {
  const heightAt = (column: number, row: number) => (HEIGHTS[row]?.[column] ?? 0) - level;

  const points = new Map<string, Point>();
  const links = new Map<string, string[]>();

  const cross = (c1: number, r1: number, c2: number, r2: number): string | null => {
    const a = heightAt(c1, r1);
    const b = heightAt(c2, r2);
    if (a > 0 === b > 0) return null;
    const key = `${c1},${r1},${c2},${r2}`;
    const ratio = a / (a - b);
    points.set(key, [(c1 - 1 + (c2 - c1) * ratio) * CELL, (r1 - 1 + (r2 - r1) * ratio) * CELL]);
    return key;
  };
  const link = (a: string, b: string) => {
    links.set(a, [...(links.get(a) ?? []), b]);
    links.set(b, [...(links.get(b) ?? []), a]);
  };

  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const crossings = [
        cross(column, row, column + 1, row),
        cross(column + 1, row, column + 1, row + 1),
        cross(column, row + 1, column + 1, row + 1),
        cross(column, row, column, row + 1),
      ].filter((key) => key !== null);
      for (let pair = 0; pair + 1 < crossings.length; pair += 2) {
        link(crossings[pair] as string, crossings[pair + 1] as string);
      }
    }
  }

  const visited = new Set<string>();
  const trace = (origin: string): string => {
    const chain: Point[] = [];
    let current: string | undefined = origin;
    while (current !== undefined && !visited.has(current)) {
      visited.add(current);
      const point = points.get(current);
      if (point) chain.push(point);
      current = links.get(current)?.find((key) => !visited.has(key));
    }
    return toPath(thin(chain), links.get(origin)?.length === 2);
  };

  const keys = [...links.keys()];
  // 열린 선은 끝점에서 시작해야 하므로 닫힌 고리보다 먼저 따라갑니다.
  const ordered = [...keys.filter((key) => links.get(key)?.length === 1), ...keys];
  return ordered.map((key) => (visited.has(key) ? '' : trace(key))).join('');
}

const CONTOURS = LEVELS.map(traceLevel).join('');

interface ContourBackdropProps {
  /** map은 히어로의 미리보기 틀처럼 등고선 자체가 그림이 되는 곳에 씁니다. */
  tone: 'light' | 'olive' | 'carbon' | 'map';
  /** 구간마다 지형의 다른 부분이 보이도록 타일을 옮깁니다. */
  offset?: Point;
}

export const ContourBackdrop = memo(function ContourBackdrop({ tone, offset = [0, 0] }: ContourBackdropProps) {
  const id = useId();

  return (
    <svg className="contour" data-tone={tone} aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id={id}
          x={offset[0]}
          y={offset[1]}
          width={TILE_WIDTH}
          height={TILE_HEIGHT}
          patternUnits="userSpaceOnUse"
        >
          <path d={CONTOURS} fill="none" stroke="currentColor" strokeWidth={1} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
});
