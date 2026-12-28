import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AppearanceParams } from './AppearanceParams';
import { paintGeometry } from './paintGeometry';

/** A one-unit-footprint cottage: a box with a four-sided roof, its base at y = 0. */
export function createHouseGeometry(house: AppearanceParams['house']): THREE.BufferGeometry {
  const { width, wallHeight, roofHeight } = house;
  const walls = new THREE.BoxGeometry(width, wallHeight, width);
  walls.translate(0, wallHeight / 2, 0);
  const roof = new THREE.ConeGeometry(house.roofRadius, roofHeight, 4);
  roof.rotateY(Math.PI / 4);
  roof.translate(0, wallHeight + roofHeight / 2, 0);
  const merged = mergeGeometries([
    paintGeometry(walls, new THREE.Color(house.wall)),
    paintGeometry(roof, new THREE.Color(house.roof)),
  ]);
  if (!merged) throw new Error('house parts have mismatched attributes');
  return merged;
}
