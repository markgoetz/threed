import { sampleSurface } from '../core/terrain/sampleSurface';
import type { Terrain } from '../core/terrain/Terrain';

/** The Terrain height under a world position, where the mesh is centred on the origin. */
export function createGroundHeight(terrain: Terrain): (x: number, z: number) => number {
  const half = terrain.size / 2;
  return (x, z) => sampleSurface(terrain, x + half, z + half);
}
