import type { Terrain } from '../core/terrain/Terrain';
import { TERRAIN_TYPE } from '../core/terrain/TERRAIN_TYPE';
import { LAND_COVER } from '../core/timeline/LAND_COVER';
import type { Snapshot } from '../core/timeline/Snapshot';
import { STRUCTURE_KIND } from '../core/timeline/STRUCTURE_KIND';
import type { GlyphKey } from './GlyphKey';

const invert = <K extends string>(codes: Record<K, number>): Map<number, K> =>
  new Map((Object.keys(codes) as K[]).map((key) => [codes[key], key]));

const TERRAIN_NAMES = invert(TERRAIN_TYPE);
const STRUCTURE_NAMES = invert(STRUCTURE_KIND);

/**
 * What to draw in each Cell, row-major. A Cell shows one thing: its Structure, else rail, else
 * road, else forest, else its Terrain type.
 */
export function createGlyphGrid({ types }: Terrain, snapshot: Snapshot): GlyphKey[] {
  const { structure, rail, road, landCover } = snapshot;
  return Array.from(types, (type, cell) => {
    const kind = STRUCTURE_NAMES.get(structure[cell] ?? STRUCTURE_KIND.none);
    if (kind && kind !== 'none') return kind;
    if (rail[cell]) return 'rail';
    if (road[cell]) return 'road';
    if (landCover[cell] === LAND_COVER.forest) return 'forest';
    return TERRAIN_NAMES.get(type) ?? 'plain';
  });
}
