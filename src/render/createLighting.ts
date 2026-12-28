import * as THREE from 'three';
import type { AppearanceParams } from './AppearanceParams';

/** Adds the sky and lights to `scene`. The returned function sets how they look, and must be called once. */
export function createLighting(scene: THREE.Scene): (light: AppearanceParams['light']) => void {
  const ambient = new THREE.HemisphereLight();
  const sun = new THREE.DirectionalLight();
  scene.add(ambient, sun);
  return (light) => {
    scene.background = new THREE.Color(light.sky);
    ambient.color.set(light.ambientSky);
    ambient.groundColor.set(light.ambientGround);
    ambient.intensity = light.ambientStrength;
    sun.color.set(light.sun);
    sun.intensity = light.sunStrength;
    const height = THREE.MathUtils.degToRad(light.sunHeight);
    const bearing = THREE.MathUtils.degToRad(light.sunBearing);
    // North is -z.
    sun.position.set(Math.cos(height) * Math.sin(bearing), Math.sin(height), -Math.cos(height) * Math.cos(bearing));
  };
}
