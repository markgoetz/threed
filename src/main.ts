import * as THREE from 'three';
import { resolveSeed } from './core/resolveSeed';
import { randomSeed } from './randomSeed';

const { seed, generated } = resolveSeed(location.search, randomSeed);
if (generated) {
  const url = new URL(location.href);
  url.searchParams.set('seed', seed);
  history.replaceState(null, '', url);
}

const seedLabel = document.createElement('div');
seedLabel.textContent = `seed: ${seed}`;
seedLabel.style.cssText = 'position:fixed;top:8px;left:8px;color:#ccc;font:12px monospace';
document.body.appendChild(seedLabel);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(3, 3, 3);
camera.lookAt(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 2));
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(),
  new THREE.MeshStandardMaterial({ color: 0x88aa66, flatShading: true }),
);
scene.add(cube);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

renderer.setAnimationLoop(() => {
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
});
