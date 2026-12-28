import type * as THREE from 'three';

const KEY = 'tuning.viewpoint';

/** Restores the camera and the Timeline position from before the last reload, and saves them for the next. */
export function keepViewpoint(camera: THREE.Camera): void {
  const slider = document.querySelector<HTMLInputElement>('.timeline__slider');
  const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
  if (Array.isArray(saved) && saved.length === 8 && saved.every((n) => typeof n === 'number')) {
    camera.position.fromArray(saved, 0);
    camera.quaternion.fromArray(saved, 3);
    if (slider) {
      slider.value = String(saved[7]);
      slider.dispatchEvent(new Event('input'));
    }
  }
  window.addEventListener('pagehide', () => {
    const view = [...camera.position.toArray(), ...camera.quaternion.toArray(), Number(slider?.value ?? 0)];
    sessionStorage.setItem(KEY, JSON.stringify(view));
  });
}
