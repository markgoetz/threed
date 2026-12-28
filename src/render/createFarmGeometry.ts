import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AppearanceParams } from './AppearanceParams';
import { paintGeometry } from './paintGeometry';

/** A field filling its Cell: a low plot of soil with raised rows of crop, its base at y = 0. */
export function createFarmGeometry(farm: AppearanceParams['farm']): THREE.BufferGeometry {
  const { rows, cropHeight } = farm;
  const cropColor = new THREE.Color(farm.crop);
  const parts: THREE.BufferGeometry[] = [];
  const plot = new THREE.BoxGeometry(1, 0.1, 1);
  plot.translate(0, 0.05, 0);
  parts.push(paintGeometry(plot, new THREE.Color(farm.soil)));
  for (let row = 0; row < rows; row++) {
    const crop = new THREE.BoxGeometry(0.8, cropHeight, farm.rowWidth);
    crop.translate(0, 0.1 + cropHeight / 2, (row - (rows - 1) / 2) * farm.rowSpacing);
    parts.push(paintGeometry(crop, cropColor));
  }
  const merged = mergeGeometries(parts);
  if (!merged) throw new Error('farm parts have mismatched attributes');
  return merged;
}
