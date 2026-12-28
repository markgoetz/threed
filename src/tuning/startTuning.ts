import type * as THREE from 'three';
import { applyOverrides } from './applyOverrides';
import { createOverrideStore } from './createOverrideStore';
import { createTuningPanel } from './createTuningPanel';
import { flattenParams } from './flattenParams';
import { keepViewpoint } from './keepViewpoint';
import type { Overrides } from './Overrides';
import { pruneOverrides } from './pruneOverrides';
import type { TunedParams } from './TunedParams';

/**
 * Opens the tuning panel over the running app. `areas` is the value of `?tune=`: comma-separated
 * parameter groups to open first. `retune` must redraw the world from the parameters it is given.
 */
export function startTuning(
  params: TunedParams,
  areas: string,
  camera: THREE.Camera,
  retune: (params: TunedParams) => void,
): void {
  const store = createOverrideStore();
  let latest: Overrides | undefined;
  const update = (overrides: Overrides): void => {
    store.save(overrides);
    // A drag fires faster than the world regenerates, so only the newest values each frame are used.
    if (!latest) {
      requestAnimationFrame(() => {
        const next = latest ?? {};
        latest = undefined;
        retune(applyOverrides(params, next));
      });
    }
    latest = overrides;
  };
  const context = (): string =>
    [document.querySelector('#seed')?.textContent, document.querySelector('.timeline__label')?.textContent].join(', ');

  const saved = pruneOverrides(flattenParams(params), store.load());
  store.save(saved);
  const sidebar = document.querySelector('#sidebar') ?? document.body;
  sidebar.prepend(createTuningPanel(params, saved, areas.split(','), context, update));
  retune(applyOverrides(params, saved));
  keepViewpoint(camera);
}
