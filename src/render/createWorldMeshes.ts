import * as THREE from 'three';
import type { Terrain } from '../core/terrain/Terrain';
import type { Snapshot } from '../core/timeline/Snapshot';
import { STRUCTURE_KIND } from '../core/timeline/STRUCTURE_KIND';
import type { StructureKind } from '../core/timeline/StructureKind';
import type { AppearanceParams } from './AppearanceParams';
import { createFarmGeometry } from './createFarmGeometry';
import { createHouseGeometry } from './createHouseGeometry';
import { createMarketGeometry } from './createMarketGeometry';
import { createStructureMesh } from './createStructureMesh';
import { createTerrainMesh } from './createTerrainMesh';

/**
 * The 3D world as a group of meshes. `show` swaps it to a Snapshot outright, with no tweening.
 * Structure geometry is built once and shared by every Snapshot.
 * Call `dispose` before dropping it.
 */
export function createWorldMeshes(terrain: Terrain, appearance: AppearanceParams): {
  group: THREE.Group;
  show: (snapshot: Snapshot) => void;
  dispose: () => void;
} {
  const group = new THREE.Group();
  // A new Structure kind gets rendered by adding a geometry here; nothing else changes.
  const geometries: Partial<Record<StructureKind, THREE.BufferGeometry>> = {
    [STRUCTURE_KIND.house]: createHouseGeometry(appearance.house),
    [STRUCTURE_KIND.farm]: createFarmGeometry(appearance.farm),
    [STRUCTURE_KIND.market]: createMarketGeometry(appearance.market),
  };
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true });

  // Instances and terrain are rebuilt per Snapshot; only the shared geometry survives.
  const clear = (): void => {
    for (const child of group.children) {
      if (child instanceof THREE.InstancedMesh) child.dispose();
      else if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        child.material.dispose();
      }
    }
    group.clear();
  };

  const show = (snapshot: Snapshot): void => {
    clear();
    const cellsByKind = new Map<StructureKind, number[]>();
    for (let cell = 0; cell < snapshot.structure.length; cell++) {
      const kind = snapshot.structure[cell];
      if (kind === undefined || !geometries[kind]) continue;
      const cells = cellsByKind.get(kind) ?? [];
      cells.push(cell);
      cellsByKind.set(kind, cells);
    }
    group.add(createTerrainMesh(terrain, snapshot, appearance.ground));
    for (const [kind, cells] of cellsByKind) {
      const geometry = geometries[kind];
      if (geometry) group.add(createStructureMesh(terrain, cells, geometry, material));
    }
  };
  const dispose = (): void => {
    clear();
    for (const geometry of Object.values(geometries)) geometry.dispose();
    material.dispose();
  };
  return { group, show, dispose };
}
