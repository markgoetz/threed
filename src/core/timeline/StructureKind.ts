import type { STRUCTURE_KIND } from './STRUCTURE_KIND';

/** One of the values of STRUCTURE_KIND. */
export type StructureKind = (typeof STRUCTURE_KIND)[keyof typeof STRUCTURE_KIND];
