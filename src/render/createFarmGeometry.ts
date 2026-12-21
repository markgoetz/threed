import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { paintGeometry } from './paintGeometry';

const SOIL = new THREE.Color(0x8a6a3c);
const CROP = new THREE.Color(0xe0cc58);
const ROWS = 3;

/** A field filling its Cell: a low plot of soil with raised rows of crop, its base at y = 0. */
export function createFarmGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const plot = new THREE.BoxGeometry(1, 0.1, 1);
  plot.translate(0, 0.05, 0);
  parts.push(paintGeometry(plot, SOIL));
  for (let row = 0; row < ROWS; row++) {
    const crop = new THREE.BoxGeometry(0.8, 0.12, 0.16);
    crop.translate(0, 0.16, (row - (ROWS - 1) / 2) * 0.3);
    parts.push(paintGeometry(crop, CROP));
  }
  const merged = mergeGeometries(parts);
  if (!merged) throw new Error('farm parts have mismatched attributes');
  return merged;
}
