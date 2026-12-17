import type { TERRAIN_TYPE } from '../core/terrain/TERRAIN_TYPE';
import type { STRUCTURE_KIND } from '../core/timeline/STRUCTURE_KIND';

export type GlyphKey =
  | keyof typeof TERRAIN_TYPE
  | 'forest'
  | 'road'
  | 'rail'
  | Exclude<keyof typeof STRUCTURE_KIND, 'none'>;
