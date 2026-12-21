import type { Rng } from '../random/Rng';
import { cellToX } from '../terrain/cellToX';
import { cellToY } from '../terrain/cellToY';
import type { Terrain } from '../terrain/Terrain';

/** How far, in Cells, jitter can reorder two Cells. It ragged-edges what would be a neat disc. */
const JITTER = 4;
/** Cells of extra distance for land across a river: bridges are not built yet, so it is a detour. */
const CROSSING = 12;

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
): number[] {
  const found: { cell: number; order: number }[] = [];
  types.forEach((type, cell) => {
    const distance = Math.hypot(cellToX(cell, size) - centre.x, cellToY(cell, size) - centre.y);
    if (distance < from || distance > to || !allowed.includes(type)) return;
    found.push({ cell, order: distance + rng() * JITTER + (walkable[cell] ? 0 : CROSSING) });
  });
  return found.sort((a, b) => a.order - b.order).map(({ cell }) => cell);
}
