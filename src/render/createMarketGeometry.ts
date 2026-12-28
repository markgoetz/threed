import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AppearanceParams } from './AppearanceParams';
import { paintGeometry } from './paintGeometry';

/** A one-unit-footprint market stall: a counter under a striped awning on four posts, its base at y = 0. */
export function createMarketGeometry(market: AppearanceParams['market']): THREE.BufferGeometry {
  const post = new THREE.Color(market.post);
  const awning = new THREE.Color(market.awning);
  const stripe = new THREE.Color(market.stripe);
  const parts: THREE.BufferGeometry[] = [];
  const counter = new THREE.BoxGeometry(0.7, 0.25, 0.4);
  counter.translate(0, 0.125, 0);
  parts.push(paintGeometry(counter, new THREE.Color(market.counter)));
  // Posts stand just inside the awning's edge and stop at its underside.
  const inset = market.width / 2 - 0.05;
  const height = market.awningHeight - 0.03;
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    const pole = new THREE.BoxGeometry(0.06, height, 0.06);
    pole.translate(x * inset, height / 2, z * inset);
    parts.push(paintGeometry(pole, post));
  }
  // Alternating stripes of cloth, so a market reads as different from a house at a distance.
  const width = market.width / market.stripes;
  for (let i = 0; i < market.stripes; i++) {
    const cloth = new THREE.BoxGeometry(width, 0.05, market.width + 0.05);
    cloth.translate(-market.width / 2 + width * (i + 0.5), market.awningHeight, 0);
    parts.push(paintGeometry(cloth, i % 2 ? stripe : awning));
  }
  const merged = mergeGeometries(parts);
  if (!merged) throw new Error('market parts have mismatched attributes');
  return merged;
}
