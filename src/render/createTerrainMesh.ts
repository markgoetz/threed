import * as THREE from 'three';
import { cellCorners } from '../core/terrain/cellCorners';
import { cellToX } from '../lib/cellToX';
import { cellToY } from '../lib/cellToY';
import type { Terrain } from '../core/terrain/Terrain';
import { TERRAIN_TYPE } from '../core/terrain/TERRAIN_TYPE';
import { LAND_COVER } from '../core/timeline/LAND_COVER';
import type { Snapshot } from '../core/timeline/Snapshot';
import type { AppearanceParams } from './AppearanceParams';

/** One flat-shaded mesh, one world unit per Cell, centred on the origin. */
export function createTerrainMesh(
  { size, heights, types }: Terrain,
  { landCover, road, rail }: Snapshot,
  ground: AppearanceParams['ground'],
): THREE.Mesh {
  const colorOf: Record<number, THREE.Color> = {
    [TERRAIN_TYPE.water]: new THREE.Color(ground.water),
    [TERRAIN_TYPE.river]: new THREE.Color(ground.river),
    [TERRAIN_TYPE.shore]: new THREE.Color(ground.shore),
    [TERRAIN_TYPE.plain]: new THREE.Color(ground.plain),
    [TERRAIN_TYPE.hill]: new THREE.Color(ground.hill),
    [TERRAIN_TYPE.mountain]: new THREE.Color(ground.mountain),
  };
  const forest = new THREE.Color(ground.forest);
  // Paved over the ground rather than modelled, so a road follows the terrain exactly.
  const roadColor = new THREE.Color(ground.road);
  const railColor = new THREE.Color(ground.rail);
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
    const base = landCover[cell] === LAND_COVER.forest ? forest : colorOf[type];
    const color = rail[cell] ? railColor : road[cell] ? roadColor : base;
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
