import type { StructureKinds } from './StructureKinds';

/** An all-`none` StructureKinds of `cells` Cells. Zero is `none`, which is a StructureKind. */
export function createStructureKinds(cells: number): StructureKinds {
  return new Uint8Array(cells) as StructureKinds;
}
