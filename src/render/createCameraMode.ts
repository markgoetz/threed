import type * as THREE from 'three';
import type { Terrain } from '../core/terrain/Terrain';
import { createToggle } from '../ui/createToggle';
import { createFlyCamera } from './createFlyCamera';
import { createGroundHeight } from './createGroundHeight';

type Mode = 'fly' | 'walk';

/**
 * The first-person camera with a Fly/Walk toggle in `toggleRoot`, also switched by the G key.
 * Returns a function to call each frame with the seconds elapsed.
 */
export function createCameraMode(
  camera: THREE.Camera,
  element: HTMLElement,
  terrain: Terrain,
  toggleRoot: HTMLElement,
): (dt: number) => void {
  const move = createFlyCamera(camera, element);
  const groundAt = createGroundHeight(terrain);
  let mode: Mode = 'fly';
  const setMode = (next: Mode): void => {
    mode = next;
    // Both callers are user gestures, which browsers require for pointer lock. Walking captures
    // the mouse at once so the player can look around without an extra click.
    if (next === 'walk') element.requestPointerLock();
  };
  const select = createToggle<Mode>(
    toggleRoot,
    [{ value: 'fly', label: 'Fly' }, { value: 'walk', label: 'Walk' }],
    setMode,
  );
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyG' || e.repeat || e.metaKey || e.ctrlKey) return;
    setMode(mode === 'fly' ? 'walk' : 'fly');
    select(mode);
  });
  const half = terrain.size / 2;
  return (dt) => {
    if (mode === 'fly') return move(dt);
    // Walking stays on the map; the fly camera may start well outside it.
    camera.position.x = Math.min(Math.max(camera.position.x, -half), half);
    camera.position.z = Math.min(Math.max(camera.position.z, -half), half);
    move(dt, groundAt);
  };
}
