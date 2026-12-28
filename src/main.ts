import * as THREE from 'three';
import './ui/tokens.css';
import './ui/base.css';
import './ui/hud.css';
import { createAsciiView } from './ascii/createAsciiView';
import { generateTimeline } from './core/timeline/generateTimeline';
import { resolveSeed } from './core/random/resolveSeed';
import { randomSeed } from './randomSeed';
import { APPEARANCE_PARAMS } from './render/APPEARANCE_PARAMS';
import { createCameraMode } from './render/createCameraMode';
import { createLighting } from './render/createLighting';
import { createWorldMeshes } from './render/createWorldMeshes';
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

createLighting(scene)(APPEARANCE_PARAMS.light);
const { terrain, snapshots } = generateTimeline(seed);
const modeRoot = document.querySelector<HTMLElement>('#mode');
if (!modeRoot) throw new Error('index.html is missing the #mode element');
const fly = createCameraMode(camera, canvas, terrain, modeRoot);
const asciiRoot = document.querySelector<HTMLElement>('#ascii');
if (!asciiRoot) throw new Error('index.html is missing the #ascii element');
const ascii = createAsciiView(asciiRoot, terrain);
const world = createWorldMeshes(terrain, APPEARANCE_PARAMS);
scene.add(world.group);
const timelineRoot = document.querySelector<HTMLElement>('#timeline');
if (!timelineRoot) throw new Error('index.html is missing the #timeline element');
createTimelineSlider(timelineRoot, snapshots.length, (step) => {
  const snapshot = snapshots[step];
  if (!snapshot) throw new Error(`no Snapshot at step ${step}`);
  world.show(snapshot);
  ascii.show(snapshot);
  const people = snapshot.population.reduce((sum, n) => sum + n, 0);
  return `step ${step} · year ${snapshot.year} · population ${people}`;
});

const help = document.querySelector('#help');
const flyHelp = help?.textContent ?? '';
const showView = (view: 'ascii' | '3d'): void => {
  asciiRoot.hidden = view === '3d';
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
