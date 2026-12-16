import { createFbm2D } from '../random/createFbm2D';
import { createNoise2D } from '../random/createNoise2D';
import { createRng } from '../random/createRng';
import { hashSeed } from '../random/hashSeed';
import { TERRAIN_TYPE } from './TERRAIN_TYPE';

/** Noise above this is wooded; raise it for sparser forest. */
const WOODED_ABOVE = 0.08;

/** 1 for each forested Cell. Forest grows only on plains and hills. */
export function growForest(seed: string, types: Uint8Array, size: number): Uint8Array {
  const woods = createFbm2D(createNoise2D(createRng(hashSeed(`${seed}:forest`))));
  return types.map((type, cell) => {
    if (type !== TERRAIN_TYPE.plain && type !== TERRAIN_TYPE.hill) return 0;
    const x = cell % size;
    const y = Math.floor(cell / size);
    return woods(x / 30, y / 30) > WOODED_ABOVE ? 1 : 0;
  });
}
