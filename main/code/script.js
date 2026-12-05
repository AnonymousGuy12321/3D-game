import * as THREE from 'three';

const canvas = document.getElementById("canvas");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky blue

const camera = new THREE.PerspectiveCamera(60, 500 / 500, 0.1, 1000);
camera.position.set(3, 3, 3);
camera.lookAt(0, 0, 0);

// 1. Load your single sprite-sheet image (e.g., a 4x4 grid of block textures)
const loader = new THREE.TextureLoader();

loader.load('../assets/missingTexture.png', (atlas) => {
  atlas.magFilter = THREE.NearestFilter;
  atlas.colorSpace = THREE.SRGBColorSpace;

  const types = 1;
  const rowLength = 6;

  function getTile(col, row) {
    row = types - 1 - row;
    const tile = atlas.clone();
    tile.needsUpdate = true;
    tile.repeat.set(1 / rowLength, 1 / types);
    tile.offset.set(col / rowLength, row / types);
    return new THREE.MeshStandardMaterial({ map: tile });
  }

  const grassMaterials = [
    getTile(0, 0), // Right side
    getTile(1, 0), // Left side
    getTile(2, 0), // Top
    getTile(3, 0), // Bottom
    getTile(4, 0), // Front
    getTile(5, 0)  // Back
  ];

  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const grassBlock = new THREE.Mesh(geometry, grassMaterials);
  scene.add(grassBlock);
  renderer.render(scene, camera)
});

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 1);
sunLight.position.set(5, 10, 7);
scene.add(sunLight);

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(500, 500);