import { GENERATION_PARAMS } from '../params/GENERATION_PARAMS';
import type { GenerationParams } from '../params/GenerationParams';
import { carveRivers } from './carveRivers';
import { classifyTerrain } from './classifyTerrain';
import { generateElevation } from './generateElevation';
import { MAP_SIZE } from './MAP_SIZE';
import type { Terrain } from './Terrain';

/** The fixed natural world for a seed. */
export function generateTerrain(seed: string, params: GenerationParams = GENERATION_PARAMS): Terrain {
  const size = MAP_SIZE;
  const hydrology = carveRivers(generateElevation(seed, size, params.relief), size, params.rivers);
  const types = classifyTerrain(hydrology, size, params.terrainTypes);
  return { size, heights: hydrology.heights, types };
}
