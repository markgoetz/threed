import type { StructureKind } from './StructureKind';

/**
 * A Uint8Array whose elements are StructureKinds. A typed array cannot be generic over its
 * elements, so this narrows the index signature; the bytes are the same.
 */
export type StructureKinds = Uint8Array & { [cell: number]: StructureKind };
