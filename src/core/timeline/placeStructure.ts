import { LAND_COVER } from './LAND_COVER';
import type { Snapshot } from './Snapshot';
import type { StructureKind } from './StructureKind';
import { STRUCTURE_KIND } from './STRUCTURE_KIND';

/**
 * Puts a Structure on a Cell and clears its land cover. Returns false, changing nothing, if the
 * Cell already has one, so callers can move on to the next candidate.
 */
export function placeStructure(state: Snapshot, cell: number, kind: StructureKind, material: number): boolean {
  if (state.structure[cell] !== STRUCTURE_KIND.none) return false;
  state.structure[cell] = kind;
  state.material[cell] = material;
  state.landCover[cell] = LAND_COVER.open;
  return true;
}
