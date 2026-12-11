import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { player } from './data.js';

export const canvas = document.getElementById("canvas");
export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky blue

export const camera = new THREE.PerspectiveCamera(70, canvas.width / canvas.height, 0.1, 1000);
camera.position.set(4.5, 2, 10);
camera.lookAt(0, 0, 0);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 1);
sunLight.position.set(5, 10, 7);
scene.add(sunLight);

export const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false });
renderer.setPixelRatio(1);
renderer.setSize(canvas.width, canvas.height);

export const controls = new PointerLockControls(camera, document.body);
document.body.addEventListener('click', () => {
  controls.lock();
});

const direction = new THREE.Vector3();
export function updateAngle() {
  camera.getWorldDirection(direction);
  player.dir = Math.atan2(direction.z, direction.x);
}
