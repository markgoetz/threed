import { cellCorners } from './cellCorners';
import type { Hydrology } from './Hydrology';
import { neighbours } from './neighbours';
import { quantile } from './quantile';
import { TERRAIN_TYPE } from './TERRAIN_TYPE';
import type { TerrainType } from './TerrainType';

const HILL_FROM = 0.72;
const MOUNTAIN_FROM = 0.9;
/** Height difference across one Cell that makes it too steep to count as plain. */
const STEEP = 1.2;

/** A Terrain type code for every Cell. */
export function classifyTerrain({ heights, sea, river }: Hydrology, size: number): Uint8Array {
  const corners = Array.from({ length: size * size }, (_, cell) =>
    cellCorners(cell, size).map((c) => heights[c] ?? 0),
  );
  const mean = Float32Array.from(corners, (four) => four.reduce((sum, h) => sum + h / 4, 0));
  const hill = quantile(mean, HILL_FROM);
  const mountain = quantile(mean, MOUNTAIN_FROM);

  return Uint8Array.from(corners, (four, cell): TerrainType => {
    if (sea[cell]) return TERRAIN_TYPE.water;
    if (river[cell]) return TERRAIN_TYPE.river;
    const height = mean[cell] ?? 0;
    if (height >= mountain) return TERRAIN_TYPE.mountain;
    if (neighbours(cell, size).some((n) => sea[n])) return TERRAIN_TYPE.shore;
    const steep = Math.max(...four) - Math.min(...four) > STEEP;
    return height >= hill || steep ? TERRAIN_TYPE.hill : TERRAIN_TYPE.plain;
  });
}
