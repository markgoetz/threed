import * as THREE from 'three';
import { cellCorners } from '../core/terrain/cellCorners';
import { cellToX } from '../core/terrain/cellToX';
import { cellToY } from '../core/terrain/cellToY';
import type { Terrain } from '../core/terrain/Terrain';
import { TERRAIN_TYPE } from '../core/terrain/TERRAIN_TYPE';
import { LAND_COVER } from '../core/timeline/LAND_COVER';
import type { Snapshot } from '../core/timeline/Snapshot';

const COLORS: Record<number, THREE.Color> = {
  [TERRAIN_TYPE.water]: new THREE.Color(0x2f6690),
  [TERRAIN_TYPE.river]: new THREE.Color(0x4a92c4),
  [TERRAIN_TYPE.shore]: new THREE.Color(0xd8c690),
  [TERRAIN_TYPE.plain]: new THREE.Color(0x8fb35a),
  [TERRAIN_TYPE.hill]: new THREE.Color(0x8a9150),
  [TERRAIN_TYPE.mountain]: new THREE.Color(0x8d8780),
};
const FOREST = new THREE.Color(0x3f6b3a);

/** One flat-shaded mesh, one world unit per Cell, centred on the origin. */
export function createTerrainMesh(
  { size, heights, types }: Terrain,
  { landCover }: Snapshot,
): THREE.Mesh {
  const side = size + 1;
  const surface = heights.slice();
  // The sea is flat, including the corners it shares with land, so the mesh stays watertight.
  types.forEach((type, cell) => {
    if (type !== TERRAIN_TYPE.water) return;
    for (const c of cellCorners(cell, size)) surface[c] = 0;
  });

  const positions = new Float32Array(size * size * 18);
  const colors = new Float32Array(size * size * 18);
  let offset = 0;
  types.forEach((type, cell) => {
    const color = landCover[cell] === LAND_COVER.forest ? FOREST : COLORS[type];
    const [a, b, c, d] = cellCorners(cell, size);
    for (const corner of [a, c, b, b, c, d]) {
      positions[offset] = cellToX(corner, side) - size / 2;
      positions[offset + 1] = surface[corner] ?? 0;
      positions[offset + 2] = cellToY(corner, side) - size / 2;
      color?.toArray(colors, offset);
      offset += 3;
    }
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true });
  return new THREE.Mesh(geometry, material);
}
