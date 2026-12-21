import type * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';

/** World units per second. */
const SPEED = 40;
/** Roughly a brisk human pace, given an eye height of 1.7 units. */
const WALK_SPEED = 5;
const BOOST = 3;

/** Eye height above the ground when walking, in world units (one per Cell). */
const EYE_HEIGHT = 1.7;

/**
 * Click to capture the mouse and look around; WASD moves, Space and C go up and down, Shift is
 * faster. Returns a function to call each frame with the seconds elapsed. Given `groundAt`, the
 * camera walks instead: it stays at eye height above the ground and Space and C do nothing.
 */
export function createFlyCamera(
  camera: THREE.Camera,
  element: HTMLElement,
): (dt: number, groundAt?: (x: number, z: number) => number) => void {
  const controls = new PointerLockControls(camera, element);
  element.addEventListener('click', () => controls.lock());

  const held = new Set<string>();
  window.addEventListener('keydown', (e) => held.add(e.code));
  window.addEventListener('keyup', (e) => held.delete(e.code));
  window.addEventListener('blur', () => held.clear());

  const axis = (plus: string, minus: string): number => Number(held.has(plus)) - Number(held.has(minus));

  return (dt, groundAt) => {
    const boosted = held.has('ShiftLeft') || held.has('ShiftRight');
    const step = (groundAt ? WALK_SPEED : SPEED) * (boosted ? BOOST : 1) * dt;
    controls.moveForward(axis('KeyW', 'KeyS') * step);
    controls.moveRight(axis('KeyD', 'KeyA') * step);
    if (groundAt) {
      camera.position.y = groundAt(camera.position.x, camera.position.z) + EYE_HEIGHT;
      return;
    }
    camera.position.y += axis('Space', 'KeyC') * step;
  };
}
