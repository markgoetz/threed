import type { Rng } from '../random/Rng';
import type { Terrain } from '../terrain/Terrain';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';

const SITES = 4;
/** Cells between sites, so each Settlement has room to grow before it meets another. */
const APART = 50;
/** How far settlers look around a Cell to judge it. */
const REACH = 8;
/** Worth this many Cells of flat ground: people settle by fresh water when they can. */
const RIVER_BONUS = 100;
/** Only every nth Cell is judged, which is ample and much cheaper. */
const STRIDE = 3;

/** The plain Cells people settle on, best first. */
export function findSites({ size, types }: Terrain, rng: Rng): number[] {
  const flat: number[] = [TERRAIN_TYPE.plain, TERRAIN_TYPE.shore];
  const score = (x: number, y: number): number => {
    let ground = 0;
    let river = false;
    for (let dy = -REACH; dy <= REACH; dy++) {
      for (let dx = -REACH; dx <= REACH; dx++) {
        if (x + dx < 0 || x + dx >= size || y + dy < 0 || y + dy >= size) continue;
        const type = types[(y + dy) * size + x + dx] ?? -1;
        if (flat.includes(type)) ground++;
        if (type === TERRAIN_TYPE.river) river = true;
      }
    }
    return ground + (river ? RIVER_BONUS : 0);
  };

  const candidates: { x: number; y: number; score: number }[] = [];
  for (let y = 0; y < size; y += STRIDE) {
    for (let x = 0; x < size; x += STRIDE) {
      if (types[y * size + x] !== TERRAIN_TYPE.plain) continue;
      candidates.push({ x, y, score: score(x, y) + rng() * 30 });
    }
  }
  candidates.sort((a, b) => b.score - a.score);

  const chosen: { x: number; y: number }[] = [];
  for (const next of candidates) {
    if (chosen.length === SITES) break;
    if (chosen.every((c) => Math.hypot(c.x - next.x, c.y - next.y) >= APART)) chosen.push(next);
  }
  return chosen.map(({ x, y }) => y * size + x);
}
