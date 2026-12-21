import type { Rng } from '../random/Rng';
import { cellToX } from '../terrain/cellToX';
import { cellToY } from '../terrain/cellToY';
import type { Terrain } from '../terrain/Terrain';

/** How far, in Cells, jitter can reorder two Cells. It ragged-edges what would be a neat disc. */
const JITTER = 4;

/** Cells of the `allowed` Terrain types between `from` and `to` Cells of `site`, roughly nearest first. */
export function landAround(
  { size, types }: Terrain,
  site: number,
  { from, to, allowed }: { from: number; to: number; allowed: readonly number[] },
  rng: Rng,
): number[] {
  const siteX = cellToX(site, size);
  const siteY = cellToY(site, size);
  const found: { cell: number; order: number }[] = [];
  types.forEach((type, cell) => {
    const distance = Math.hypot(cellToX(cell, size) - siteX, cellToY(cell, size) - siteY);
    if (distance < from || distance > to || !allowed.includes(type)) return;
    found.push({ cell, order: distance + rng() * JITTER });
  });
  return found.sort((a, b) => a.order - b.order).map(({ cell }) => cell);
}
