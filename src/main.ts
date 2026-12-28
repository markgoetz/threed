import * as THREE from 'three';
import './ui/tokens.css';
import './ui/base.css';
import './ui/hud.css';
import { createAsciiView } from './ascii/createAsciiView';
import { GENERATION_PARAMS } from './core/params/GENERATION_PARAMS';
import { generateTimeline } from './core/timeline/generateTimeline';
import { resolveSeed } from './core/random/resolveSeed';
import { randomSeed } from './randomSeed';
import { APPEARANCE_PARAMS } from './render/APPEARANCE_PARAMS';
import { createCameraMode } from './render/createCameraMode';
import { createLighting } from './render/createLighting';
import { createWorldMeshes } from './render/createWorldMeshes';
import { eraAt } from './core/timeline/eraAt';
import { erasOf } from './core/timeline/erasOf';
import type { TunedParams } from './tuning/TunedParams';
import { createTimelineSlider } from './ui/createTimelineSlider';
import { createToggle } from './ui/createToggle';

const { seed, generated } = resolveSeed(location.search, randomSeed);
if (generated) {
  const url = new URL(location.href);
  url.searchParams.set('seed', seed);
  history.replaceState(null, '', url);
}

const seedLabel = document.querySelector('#seed');
if (seedLabel) seedLabel.textContent = `seed: ${seed}`;

const canvas = document.querySelector<HTMLCanvasElement>('#scene');
if (!canvas) throw new Error('index.html is missing the #scene canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 160, 200);
camera.lookAt(0, 0, 0);

let params: TunedParams = { generation: GENERATION_PARAMS, appearance: APPEARANCE_PARAMS };
const light = createLighting(scene);
light(params.appearance.light);
let { terrain, snapshots } = generateTimeline(seed, params.generation);
let eras = erasOf(params.generation);
const modeRoot = document.querySelector<HTMLElement>('#mode');
if (!modeRoot) throw new Error('index.html is missing the #mode element');
const fly = createCameraMode(camera, canvas, () => terrain, modeRoot);
const asciiRoot = document.querySelector<HTMLElement>('#ascii');
if (!asciiRoot) throw new Error('index.html is missing the #ascii element');
const legendRoot = document.querySelector<HTMLElement>('#legend');
if (!legendRoot) throw new Error('index.html is missing the #legend element');
const ascii = createAsciiView(asciiRoot, legendRoot, terrain.size);
let world = createWorldMeshes(terrain, params.appearance);
scene.add(world.group);
const timelineRoot = document.querySelector<HTMLElement>('#timeline');
if (!timelineRoot) throw new Error('index.html is missing the #timeline element');
const refresh = createTimelineSlider(timelineRoot, snapshots.length, eras, (step) => {
  const snapshot = snapshots[step];
  if (!snapshot) throw new Error(`no Snapshot at step ${step}`);
  world.show(snapshot);
  ascii.show(terrain, snapshot);
  const people = snapshot.population.reduce((sum, n) => sum + n, 0);
  return `${eraAt(eras, step).name} · year ${snapshot.year} · population ${people}`;
});

// Dev only: `?tune` opens the tuning panel, which redraws the world from changed parameters.
const tune = new URLSearchParams(location.search).get('tune');
if (import.meta.env.DEV && tune !== null) {
  const { startTuning } = await import('./tuning/startTuning');
  startTuning(params, tune, camera, (next) => {
    if (next.generation !== params.generation) ({ terrain, snapshots } = generateTimeline(seed, next.generation));
    params = next;
    eras = erasOf(params.generation);
    light(params.appearance.light);
    scene.remove(world.group);
    world.dispose();
    world = createWorldMeshes(terrain, params.appearance);
    scene.add(world.group);
    refresh(eras);
  });
}

const help = document.querySelector('#help');
const flyHelp = help?.textContent ?? '';
const showView = (view: 'ascii' | '3d'): void => {
  asciiRoot.hidden = view === '3d';
  legendRoot.hidden = asciiRoot.hidden;
  if (help) help.textContent = asciiRoot.hidden ? flyHelp : 'drag to pan · scroll to zoom · WASD move camera · M 3D';
  if (asciiRoot.hidden) return;
  document.exitPointerLock();
  ascii.resize();
};
const viewRoot = document.querySelector<HTMLElement>('#view');
if (!viewRoot) throw new Error('index.html is missing the #view element');
const selectView = createToggle(viewRoot, [{ value: '3d', label: '3D' }, { value: 'ascii', label: 'ASCII' }], showView);
window.addEventListener('keydown', (e) => {
  if (e.code !== 'KeyM' || e.repeat || e.metaKey || e.ctrlKey) return;
  const view = asciiRoot.hidden ? 'ascii' : '3d';
  selectView(view);
  showView(view);
});
const facing = new THREE.Euler();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  ascii.resize();
});

const clock = new THREE.Timer();
renderer.setAnimationLoop(() => {
  clock.update();
  // Capped so a backgrounded tab does not leap the camera on return.
  fly(Math.min(clock.getDelta(), 0.1));
  if (asciiRoot.hidden) {
    renderer.render(scene, camera);
    return;
  }
  // The mesh is centred on the origin with one unit per Cell, and north is -z.
  facing.setFromQuaternion(camera.quaternion, 'YXZ');
  const { x, z } = camera.position;
  ascii.placeCamera(x + terrain.size / 2, z + terrain.size / 2, -facing.y);
});
