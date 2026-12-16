import { carveRivers } from './carveRivers';
import { classifyTerrain } from './classifyTerrain';
import { generateElevation } from './generateElevation';
import { growForest } from './growForest';
import { MAP_SIZE } from './MAP_SIZE';
import type { Terrain } from './Terrain';

/** The fixed natural world for a seed. */
export function generateTerrain(seed: string): Terrain {
  const size = MAP_SIZE;
  const hydrology = carveRivers(generateElevation(seed, size), size);
  const types = classifyTerrain(hydrology, size);
  return { size, heights: hydrology.heights, types, forest: growForest(seed, types, size) };
}
