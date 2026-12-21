import * as THREE from 'three';
import { cellCorners } from '../core/terrain/cellCorners';
import { cellToX } from '../core/terrain/cellToX';
import { cellToY } from '../core/terrain/cellToY';
import type { Terrain } from '../core/terrain/Terrain';
import type { Snapshot } from '../core/timeline/Snapshot';
import { STRUCTURE_KIND } from '../core/timeline/STRUCTURE_KIND';

const HOUSE = new THREE.Color(0xc0502d);
const FARM = new THREE.Color(0xe8d35a);

/** TEMPORARY: one box per house or farm, so the Founding Era can be seen before real Structure rendering exists. */
export function createTempStructureMarkers({ size, heights }: Terrain, { structure }: Snapshot): THREE.InstancedMesh {
  const cells: number[] = [];
  structure.forEach((kind, cell) => {
    if (kind === STRUCTURE_KIND.house || kind === STRUCTURE_KIND.farm) cells.push(cell);
  });
  const mesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ flatShading: true }),
    cells.length,
  );
  const placement = new THREE.Object3D();
  cells.forEach((cell, i) => {
    const isHouse = structure[cell] === STRUCTURE_KIND.house;
    const height = isHouse ? 1.2 : 0.3;
    const ground = cellCorners(cell, size).reduce((sum, corner) => sum + (heights[corner] ?? 0), 0) / 4;
    placement.position.set(cellToX(cell, size) + 0.5 - size / 2, ground + height / 2, cellToY(cell, size) + 0.5 - size / 2);
    placement.scale.set(isHouse ? 0.7 : 1, height, isHouse ? 0.7 : 1);
    placement.updateMatrix();
    mesh.setMatrixAt(i, placement.matrix);
    mesh.setColorAt(i, isHouse ? HOUSE : FARM);
  });
  return mesh;
}
