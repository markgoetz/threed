import type { TERRAIN_TYPE } from './TERRAIN_TYPE';

export type TerrainType = (typeof TERRAIN_TYPE)[keyof typeof TERRAIN_TYPE];
