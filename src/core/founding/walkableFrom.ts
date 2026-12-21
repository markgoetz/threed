import { neighbours } from '../terrain/neighbours';
import type { Terrain } from '../terrain/Terrain';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';

/** Marks (1) the Cells reachable from `site` on foot, without wading a river or the sea. */
export function walkableFrom({ size, types }: Terrain, site: number): Uint8Array {
  const reached = new Uint8Array(types.length);
  reached[site] = 1;
  const queue = [site];
  for (let next = 0; next < queue.length; next++) {
    for (const cell of neighbours(queue[next] ?? 0, size)) {
      const type = types[cell];
      if (reached[cell] || type === TERRAIN_TYPE.river || type === TERRAIN_TYPE.water) continue;
      reached[cell] = 1;
      queue.push(cell);
    }
  }
  return reached;
}
