import type * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';

/** World units per second. */
const SPEED = 40;
const BOOST = 3;

/**
 * Click to capture the mouse and look around; WASD moves, Space and C go up and down, Shift is
 * faster. Returns a function to call each frame with the seconds elapsed.
 */
export function createFlyCamera(camera: THREE.Camera, element: HTMLElement): (dt: number) => void {
  const controls = new PointerLockControls(camera, element);
  element.addEventListener('click', () => controls.lock());

  const held = new Set<string>();
  window.addEventListener('keydown', (e) => held.add(e.code));
  window.addEventListener('keyup', (e) => held.delete(e.code));
  window.addEventListener('blur', () => held.clear());

  const axis = (plus: string, minus: string): number => Number(held.has(plus)) - Number(held.has(minus));

  return (dt) => {
    const boosted = held.has('ShiftLeft') || held.has('ShiftRight');
    const step = SPEED * (boosted ? BOOST : 1) * dt;
    controls.moveForward(axis('KeyW', 'KeyS') * step);
    controls.moveRight(axis('KeyD', 'KeyA') * step);
    camera.position.y += axis('Space', 'KeyC') * step;
  };
}
