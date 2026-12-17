import type { Terrain } from '../core/terrain/Terrain';
import { TERRAIN_TYPE } from '../core/terrain/TERRAIN_TYPE';
import { GLYPHS } from './GLYPHS';
import type { GlyphKey } from './GlyphKey';

/**
 * Everything the map draws, plus every Terrain type in the world, including one that is wholly
 * covered. In legend order.
 */
export function legendKeys({ types }: Terrain, grid: GlyphKey[]): GlyphKey[] {
  const used = new Set(grid);
  const codes = new Set(types);
  for (const [name, code] of Object.entries(TERRAIN_TYPE)) {
    if (codes.has(code)) used.add(name as keyof typeof TERRAIN_TYPE);
  }
  return (Object.keys(GLYPHS) as GlyphKey[]).filter((key) => used.has(key));
}
