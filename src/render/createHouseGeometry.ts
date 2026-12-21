import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { paintGeometry } from './paintGeometry';

const WALL = new THREE.Color(0xc9a77a);
const ROOF = new THREE.Color(0xa8432a);

/** A one-unit-footprint cottage: a box with a four-sided roof, its base at y = 0. */
export function createHouseGeometry(): THREE.BufferGeometry {
  const walls = new THREE.BoxGeometry(0.7, 0.5, 0.7);
  walls.translate(0, 0.25, 0);
  const roof = new THREE.ConeGeometry(0.62, 0.45, 4);
  roof.rotateY(Math.PI / 4);
  roof.translate(0, 0.725, 0);
  const merged = mergeGeometries([paintGeometry(walls, WALL), paintGeometry(roof, ROOF)]);
  if (!merged) throw new Error('house parts have mismatched attributes');
  return merged;
}
