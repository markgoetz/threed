import type { Terrain } from './Terrain';
import { TERRAIN_TYPE } from './TERRAIN_TYPE';

/** Whether any of the up to four Cells meeting at corner (i, j) is sea. */
function touchesSea({ size, types }: Terrain, i: number, j: number): boolean {
  for (const row of [j - 1, j]) {
    for (const col of [i - 1, i]) {
      if (row < 0 || col < 0 || row >= size || col >= size) continue;
      if (types[row * size + col] === TERRAIN_TYPE.water) return true;
    }
  }
  return false;
}

/**
 * The height of the visible surface at a point, in Cell units from the north-west corner of the
 * world. It matches the rendered mesh exactly: the sea is flat at 0 and each Cell is split into
 * the same two triangles. Points outside the world are clamped to its edge.
 */
export function sampleSurface(terrain: Terrain, x: number, y: number): number {
  const { size, heights } = terrain;
  const cx = Math.min(Math.max(x, 0), size);
  const cy = Math.min(Math.max(y, 0), size);
  const i = Math.min(Math.floor(cx), size - 1);
  const j = Math.min(Math.floor(cy), size - 1);
  const fx = cx - i;
  const fy = cy - j;
  const corner = (di: number, dj: number): number =>
    touchesSea(terrain, i + di, j + dj) ? 0 : (heights[(j + dj) * (size + 1) + i + di] ?? 0);
  const a = corner(0, 0);
  const b = corner(1, 0);
  const c = corner(0, 1);
  const d = corner(1, 1);
  // The diagonal runs from b to c, as in createTerrainMesh.
  if (fx + fy <= 1) return a + fx * (b - a) + fy * (c - a);
  return d + (1 - fx) * (c - d) + (1 - fy) * (b - d);
}
