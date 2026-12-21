import * as THREE from 'three';
import { cellCorners } from '../core/terrain/cellCorners';
import type { Terrain } from '../core/terrain/Terrain';
import { cellToX } from '../lib/cellToX';
import { cellToY } from '../lib/cellToY';

/** One instance of `geometry` on every Cell of `cells`, standing on the average height of the Cell's corners. */
export function createStructureMesh(
  { size, heights }: Terrain,
  cells: readonly number[],
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, cells.length);
  const placement = new THREE.Object3D();
  cells.forEach((cell, i) => {
    const ground = cellCorners(cell, size).reduce((sum, corner) => sum + (heights[corner] ?? 0), 0) / 4;
    placement.position.set(cellToX(cell, size) + 0.5 - size / 2, ground, cellToY(cell, size) + 0.5 - size / 2);
    placement.updateMatrix();
    mesh.setMatrixAt(i, placement.matrix);
  });
  return mesh;
}
