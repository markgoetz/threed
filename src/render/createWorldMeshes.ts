import * as THREE from 'three';
import type { Terrain } from '../core/terrain/Terrain';
import type { Snapshot } from '../core/timeline/Snapshot';
import { STRUCTURE_KIND } from '../core/timeline/STRUCTURE_KIND';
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
  const house = createHouseGeometry();
  const farm = createFarmGeometry();
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true });

  const show = (snapshot: Snapshot): void => {
    // Instances and terrain are rebuilt per Snapshot; only the shared geometry survives.
    for (const child of group.children) {
      if (child instanceof THREE.InstancedMesh) child.dispose();
      else if (child instanceof THREE.Mesh) child.geometry.dispose();
    }
    group.clear();
    const houses: number[] = [];
    const farms: number[] = [];
    snapshot.structure.forEach((kind, cell) => {
      if (kind === STRUCTURE_KIND.house) houses.push(cell);
      else if (kind === STRUCTURE_KIND.farm) farms.push(cell);
    });
    group.add(
      createTerrainMesh(terrain, snapshot),
      createStructureMesh(terrain, houses, house, material),
      createStructureMesh(terrain, farms, farm, material),
    );
  };
  return { group, show };
}
