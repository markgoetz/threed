import * as THREE from 'three';
import { generateTimeline } from './core/timeline/generateTimeline';
import { resolveSeed } from './core/random/resolveSeed';
import { randomSeed } from './randomSeed';
import { createTempTimelineControl } from './createTempTimelineControl';
import { createFlyCamera } from './render/createFlyCamera';
import { createTempStructureMarkers } from './render/createTempStructureMarkers';
import { createTerrainMesh } from './render/createTerrainMesh';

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
scene.background = new THREE.Color(0x9fc4e0);
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 160, 200);
camera.lookAt(0, 0, 0);
const fly = createFlyCamera(camera, canvas);

scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.5));
const sun = new THREE.DirectionalLight(0xfff2dd, 1.5);
sun.position.set(1, 1, 0.5);
scene.add(sun);
const { terrain, snapshots } = generateTimeline(seed);
// TEMPORARY: rebuilds the scene for the chosen Snapshot.
const shown = new THREE.Group();
scene.add(shown);
createTempTimelineControl(snapshots.length, (step) => {
  const snapshot = snapshots[step];
  if (!snapshot) throw new Error(`no Snapshot at step ${step}`);
  shown.children.forEach((child) => {
    if (child instanceof THREE.Mesh) child.geometry.dispose();
  });
  shown.clear();
  shown.add(createTerrainMesh(terrain, snapshot), createTempStructureMarkers(terrain, snapshot));
  const people = snapshot.population.reduce((sum, n) => sum + n, 0);
  return `step ${step} · year ${snapshot.year} · population ${people}`;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Timer();
renderer.setAnimationLoop(() => {
  clock.update();
  // Capped so a backgrounded tab does not leap the camera on return.
  fly(Math.min(clock.getDelta(), 0.1));
  renderer.render(scene, camera);
});
