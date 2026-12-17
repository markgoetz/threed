import type { Viewport } from './Viewport';

const MIN_CELL = 1;
const MAX_CELL = 48;

/** Scales the map by `factor`, keeping the point under (px, py) where it is. */
export function zoomAt({ x, y, cell }: Viewport, factor: number, px: number, py: number): Viewport {
  const next = Math.min(MAX_CELL, Math.max(MIN_CELL, cell * factor));
  const scale = next / cell;
  return { x: px - (px - x) * scale, y: py - (py - y) * scale, cell: next };
}
