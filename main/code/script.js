import * as THREE from 'three';

const map = [
  [
    [0, 0, 0],
    [0, 0, 0],
    [1, 1, 1]
  ],
  [
    [0, 0, 0],
    [0, 0, 0],
    [1, 2, 1]
  ],
  [
    [0, 0, 0],
    [0, 0, 0],
    [1, 1, 1]
  ]
]
const canvas = document.getElementById("canvas");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky blue

const camera = new THREE.PerspectiveCamera(60, 500 / 500, 0.1, 1000);
camera.position.set(5, 5, 5);
camera.lookAt(0, 0, 0);

// 1. Load your single sprite-sheet image (e.g., a 4x4 grid of block textures)
const loader = new THREE.TextureLoader();

loader.load('../assets/block_textures.png', (atlas) => {
  atlas.magFilter = THREE.NearestFilter;
  atlas.colorSpace = THREE.SRGBColorSpace;

  const types = 2;
  const rowLength = 6;

  function getTile(col, row) {
    row = types - 1 - row;
    const tile = atlas.clone();
    tile.needsUpdate = true;
    tile.repeat.set(1 / rowLength, 1 / types);
    tile.offset.set(col / rowLength, row / types);
    return new THREE.MeshStandardMaterial({ map: tile });
  }
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const blockMaterials = [];
  for(let i = 1; i < types; i++){
    blockMaterials.push(
    [
      getTile(0, i), // Right side
      getTile(1, i), // Left side
      getTile(2, i), // Top
      getTile(3, i), // Bottom
      getTile(4, i), // Front
      getTile(5, i)  // Back
    ]
  )
  }
  console.log(blockMaterials)
  for(let i = 0; i < map.length; i++){
    for(let j = 0; j < map[i].length; j++){
      for(let k = 0; k < map[i][j].length; k++){
        const id = map[i][j][k]
        const blockMaterial = blockMaterials[id]
        const block = new THREE.Mesh(geometry, blockMaterial);
        block.position.set(i, j, k)
        scene.add(block);
      }
    }
  }
  renderer.render(scene, camera)
});

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 1);
sunLight.position.set(5, 10, 7);
scene.add(sunLight);

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(500, 500);