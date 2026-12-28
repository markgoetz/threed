import type { GenerationParams } from '../params/GenerationParams';
import type { Rng } from '../random/Rng';
import { cellToX } from '../../lib/cellToX';
import { cellToY } from '../../lib/cellToY';
import type { Terrain } from '../terrain/Terrain';

/**
 * Cells of the `allowed` Terrain types between `from` and `to` Cells of `centre`, roughly nearest first.
 * Cells not marked in `walkable` count as further away, so the near bank fills before the far one.
 */
export function landAround(
  { size, types }: Terrain,
  centre: { x: number; y: number },
  { from, to, allowed }: { from: number; to: number; allowed: readonly number[] },
  rng: Rng,
  walkable: Uint8Array,
  { jitter, crossingPenalty }: Pick<GenerationParams['layout'], 'jitter' | 'crossingPenalty'>,
): number[] {
  const found: { cell: number; order: number }[] = [];
  types.forEach((type, cell) => {
    const distance = Math.hypot(cellToX(cell, size) - centre.x, cellToY(cell, size) - centre.y);
    if (distance < from || distance > to || !allowed.includes(type)) return;
    found.push({ cell, order: distance + rng() * jitter + (walkable[cell] ? 0 : crossingPenalty) });
  });
  return found.sort((a, b) => a.order - b.order).map(({ cell }) => cell);
}
