import * as THREE from 'three';

/** Returns `geometry` as non-indexed with one flat vertex colour, so parts of differing colour can be merged. */
export function paintGeometry(geometry: THREE.BufferGeometry, color: THREE.Color): THREE.BufferGeometry {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const count = flat.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) color.toArray(colors, i * 3);
  flat.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return flat;
}
