import * as THREE from 'three';
import type { Terrain } from '../core/terrain/Terrain';
import type { Snapshot } from '../core/timeline/Snapshot';
import { STRUCTURE_KIND } from '../core/timeline/STRUCTURE_KIND';
import type { StructureKind } from '../core/timeline/StructureKind';
import { createFarmGeometry } from './createFarmGeometry';
import { createHouseGeometry } from './createHouseGeometry';
import { createStructureMesh } from './createStructureMesh';
import { createTerrainMesh } from './createTerrainMesh';

/**
 * The 3D world as a group of meshes. `show` swaps it to a Snapshot outright, with no tweening.
 * Structure geometry is built once and shared by every Snapshot.
 */
export function createWorldMeshes(terrain: Terrain): {
  group: THREE.Group;
  show: (snapshot: Snapshot) => void;
} {
  const group = new THREE.Group();
  // A new Structure kind gets rendered by adding a geometry here; nothing else changes.
  const geometries: Partial<Record<StructureKind, THREE.BufferGeometry>> = {
    [STRUCTURE_KIND.house]: createHouseGeometry(),
    [STRUCTURE_KIND.farm]: createFarmGeometry(),
  };
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true });

  const show = (snapshot: Snapshot): void => {
    // Instances and terrain are rebuilt per Snapshot; only the shared geometry survives.
    for (const child of group.children) {
      if (child instanceof THREE.InstancedMesh) child.dispose();
      else if (child instanceof THREE.Mesh) child.geometry.dispose();
    }
    group.clear();
    const cellsByKind = new Map<StructureKind, number[]>();
    snapshot.structure.forEach((value, cell) => {
      // The typed array holds plain numbers; this is the one place they are known to be kinds.
      const kind = value as StructureKind;
      if (!geometries[kind]) return;
      const cells = cellsByKind.get(kind) ?? [];
      cells.push(cell);
      cellsByKind.set(kind, cells);
    });
    group.add(createTerrainMesh(terrain, snapshot));
    for (const [kind, cells] of cellsByKind) {
      const geometry = geometries[kind];
      if (geometry) group.add(createStructureMesh(terrain, cells, geometry, material));
    }
  };
  return { group, show };
}
