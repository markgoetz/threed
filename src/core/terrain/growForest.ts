import { createFbm2D } from '../random/createFbm2D';
import { createNoise2D } from '../random/createNoise2D';
import { createRng } from '../random/createRng';
import { hashSeed } from '../random/hashSeed';
import { LAND_COVER } from '../timeline/LAND_COVER';
import { cellToX } from '../../lib/cellToX';
import { cellToY } from '../../lib/cellToY';
import { TERRAIN_TYPE } from './TERRAIN_TYPE';

/** Noise above this is wooded; raise it for sparser forest. */
const WOODED_ABOVE = 0.08;

/** The land cover before anyone arrives. Forest grows only on plains and hills. */
export function growForest(seed: string, types: Uint8Array, size: number): Uint8Array {
  const woods = createFbm2D(createNoise2D(createRng(hashSeed(`${seed}:forest`))));
  return types.map((type, cell) => {
    if (type !== TERRAIN_TYPE.plain && type !== TERRAIN_TYPE.hill) return LAND_COVER.open;
    const x = cellToX(cell, size);
    const y = cellToY(cell, size);
    return woods(x / 30, y / 30) > WOODED_ABOVE ? LAND_COVER.forest : LAND_COVER.open;
  });
}
