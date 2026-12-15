import * as THREE from 'three';
import { WIDTH, LENGTH, HEIGHT, getMapIndex } from './data.js';
import { scene } from './THREE_setup.js';

const nestedMap = [
  /*
   <HOW TO SEE THE GRID>

   0 --------->x ||  (length)
   |                         ||
   |                         ||
   |                         ||
  V                        ||
  z    (width)       ||
  ===========||
   |
   |      y   (height)
   |
  V
  */
 //*
  [
    [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2],
    [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
  ],
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 5, 5, 5, 5, 5, 5, 5, 1, 1],
    [1, 1, 5, 5, 5, 5, 5, 5, 5, 1, 1],
    [1, 1, 5, 3, 5, 5, 5, 5, 5, 1, 1],
    [1, 1, 5, 5, 5, 5, 5, 5, 5, 1, 1],
    [1, 1, 5, 5, 5, 5, 5, 5, 5, 1, 1],
    [1, 1, 5, 5, 5, 5, 5, 5, 5, 1, 1],
    [1, 1, 5, 5, 5, 5, 5, 5, 5, 1, 1],
    [1, 1, 1, 1, 1, 9, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 9, 1, 1, 1, 1, 1]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 4, 5, 5, 5, 5, 5, 4, 0, 0],
    [0, 0, 3, 3, 0, 0, 0, 0, 5, 0, 0],
    [0, 0, 3, 0, 0, 0, 4, 0, 5, 0, 0],
    [0, 0, 3, 3, 0, 0, 0, 0, 5, 0, 0],
    [0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0],
    [0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0],
    [0, 0, 4, 5, 5, 0, 5, 5, 4, 0, 0],
    [0, 0, 7, 7, 0, 0, 0, 7, 7, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 4, 5, 6, 6, 6, 5, 4, 0, 0],
    [0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0],
    [0, 0, 3, 3, 0, 0, 0, 0, 6, 0, 0],
    [0, 0, 6, 0, 0, 0, 0, 0, 6, 0, 0],
    [0, 0, 6, 0, 0, 0, 0, 0, 6, 0, 0],
    [0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0],
    [0, 0, 4, 6, 5, 0, 5, 6, 4, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 4, 4, 4, 4, 4, 4, 4, 0, 0],
    [0, 0, 4, 0, 0, 0, 0, 0, 4, 0, 0],
    [0, 0, 3, 3, 0, 0, 0, 0, 4, 0, 0],
    [0, 0, 4, 0, 0, 0, 0, 0, 4, 0, 0],
    [0, 0, 4, 0, 0, 0, 0, 0, 4, 0, 0],
    [0, 0, 4, 0, 0, 0, 0, 0, 4, 0, 0],
    [0, 0, 4, 4, 4, 4, 4, 4, 4, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 3, 3, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 5, 5, 5, 5, 5, 5, 5, 0, 0],
    [0, 0, 5, 5, 5, 5, 5, 5, 5, 0, 0],
    [0, 0, 3, 3, 5, 5, 5, 5, 5, 0, 0],
    [0, 0, 5, 5, 5, 5, 5, 5, 5, 0, 0],
    [0, 0, 5, 5, 5, 5, 5, 5, 5, 0, 0],
    [0, 0, 5, 5, 5, 5, 5, 5, 5, 0, 0],
    [0, 0, 5, 5, 5, 5, 5, 5, 5, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ]
]

export const map = new Uint8Array(nestedMap.flat(2)); 

const loader = new THREE.TextureLoader();

const atlas_blocks = await loader.loadAsync(`../assets/block_textures.png?t=${Date.now()}`);
atlas_blocks.magFilter = THREE.NearestFilter;
atlas_blocks.colorSpace = THREE.SRGBColorSpace;
const types = 15;
const rowLength = 6;

function getTile(col, row) {
  row = types - 1 - row;
  const tile = atlas_blocks.clone();
  tile.needsUpdate = true;
  tile.repeat.set(1 / rowLength, 1 / types);
  tile.offset.set(col / rowLength, row / types);
  return new THREE.MeshLambertMaterial({
    map: tile,
    alphaTest: 0.5,
    side: THREE.DoubleSide,
  });
}

const atlas_pointer = await loader.loadAsync(`../assets/pointer_textures.png?t=${Date.now()}`);
atlas_pointer.magFilter = THREE.NearestFilter;
atlas_pointer.colorSpace = THREE.SRGBColorSpace;

function getTile2(col) {
  const tile = atlas_pointer.clone();
  tile.needsUpdate = true;
  tile.repeat.set(1 / 6, 1 / 1);
  tile.offset.set(col / 6, 0);
  return new THREE.MeshLambertMaterial({
    map: tile,
    alphaTest: 0.5,
    side: THREE.FrontSide,
  });
}

export const pointerMaterials = [];
for (let i = 0; i < 6; i++) {
  pointerMaterials.push(getTile2(0));
}

export const blockGeometry = new THREE.BoxGeometry(1, 1, 1);
export const blockMaterials = [];
for (let i = 1; i <= types; i++) {
  const row = i - 1;
  blockMaterials.push([
    getTile(0, row), // Right
    getTile(1, row), // Left
    getTile(2, row), // Top
    getTile(3, row), // Bottom
    getTile(4, row), // Front
    getTile(5, row), // Back
  ]);
}
export let meshArray = []
export function buildMap() {
  for (let i = 0; i < map.length; i++) {
    const y = Math.floor(i / (WIDTH * LENGTH));
    const x = (i % (WIDTH * LENGTH)) % LENGTH;
    const z = Math.floor((i % (WIDTH * LENGTH)) / LENGTH);
    const id = map[i];
    if (!id) continue;
    const blockMaterial = blockMaterials[id - 1].map((mat) => mat.clone());

    const block = new THREE.Mesh(blockGeometry, blockMaterial);
    block.position.set(x, y, z);
    scene.add(block);
    meshArray.push(block)
  }
}
function isEdge(index) {
  const layerSize = WIDTH * LENGTH;
  const x = (index % layerSize) % LENGTH;
  const y = Math.floor(index / layerSize);
  const z = Math.floor((index % layerSize) / LENGTH);

  return (
    x === 0 || x === LENGTH - 1 ||
    y === 0 || y === HEIGHT - 1 ||
    z === 0 || z === WIDTH - 1
  );
}
export function visibility(){
  function buriedTiles(index){
    if(isEdge(index))return [0, 0, 0, 0, 0, 0];
    const offsets = [1, -1, WIDTH*LENGTH, -WIDTH*LENGTH, LENGTH, -LENGTH]
    const tilesBuriedBool = []
    for(let i = 0; i < 6; i++){
      tilesBuriedBool.push(
        (map[index + offsets[i]] !== 0)
      )
    }
    return tilesBuriedBool;
  }
  for(const mesh of meshArray){
    const index = getMapIndex(mesh.position.x, mesh.position.y, mesh.position.z)
    const tilesBuriedBool = buriedTiles(index)
    for(let i = 0; i < 6; i++){
      if(tilesBuriedBool[i]){
        mesh.material[i].visible = false;
      }else{
        mesh.material[i].visible = true;
      }
    }
  }
}
buildMap();
visibility()
