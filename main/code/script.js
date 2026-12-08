import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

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
  [
    [1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1],
    [1, 1, 2, 2, 2, 1, 1],
    [1, 1, 2, 2, 2, 1, 1],
    [1, 1, 2, 2, 2, 1, 1],
    [1, 1, 1, 4, 1, 1, 1],
    [1, 1, 4, 4, 4, 1, 1],
  ],
  [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 3, 3, 0, 0],
    [0, 0, 3, 0, 3, 0, 0],
    [0, 0, 3, 0, 3, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 5, 3, 0, 0],
    [0, 0, 5, 0, 5, 0, 0],
    [0, 0, 3, 0, 3, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 3, 3, 0, 0],
    [0, 0, 3, 3, 3, 0, 0],
    [0, 0, 3, 3, 3, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 3, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0]
  ],
  [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0]
  ],
]
const map = nestedMap.flat(2)

const canvas = document.getElementById("canvas");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky blue

const camera = new THREE.PerspectiveCamera(60, 700 / 700, 0.1, 1000);
camera.position.set(4.5, 2, 10);
camera.lookAt(0, 0, 0);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);
const sunLight = new THREE.DirectionalLight(0xffffff, 1);
sunLight.position.set(5, 10, 7);
scene.add(sunLight);

// 1. Load your single sprite-sheet image (e.g., a 4x4 grid of block textures)
const loader = new THREE.TextureLoader();

const atlas = await loader.loadAsync(`../assets/block_textures.png?t=${Date.now()}`)
atlas.magFilter = THREE.NearestFilter;
atlas.colorSpace = THREE.SRGBColorSpace;
const types = 5;
const rowLength = 6;

function getTile(col, row) {
  row = types - 1 - row;
  const tile = atlas.clone();
  tile.needsUpdate = true;
  tile.repeat.set(1 / rowLength, 1 / types);
  tile.offset.set(col / rowLength, row / types);
  return new THREE.MeshLambertMaterial({
    map: tile,
    alphaTest: 0.5,
    side: THREE.DoubleSide 
  });
}
const blockGeometry = new THREE.BoxGeometry(1, 1, 1);
const blockMaterials = [];
for(let i = 1; i <= types; i++){
  const row = i - 1
  blockMaterials.push(
  [
    getTile(0, row), // Right side
    getTile(1, row), // Left side
    getTile(2, row), // Top
    getTile(3, row), // Bottom
    getTile(4, row), // Front
    getTile(5, row)  // Back
  ]
)
}
const width = 7
const length = 7
function buildMap(){
  for(let i = 0; i < map.length; i++){
    const y = Math.floor(i/(width*length))
    const x = (i%(width*length))%length
    const z = Math.floor((i%(width*length))/length)
    const id = map[i]
    if(!id)continue;
    const blockMaterial = blockMaterials[id - 1]
    const block = new THREE.Mesh(blockGeometry, blockMaterial);
    block.position.set(x, y, z)
    scene.add(block);
  }
}

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false });
renderer.setPixelRatio(1)
renderer.setSize(700, 700);

const controls = new PointerLockControls(camera, renderer.domElement);
canvas.addEventListener('click', () => {
  controls.lock();
});
buildMap()

const keys = {}
window.addEventListener("keydown", (event)=>{keys[event.key]=true})
window.addEventListener("keyup", (event)=>{keys[event.key]=false})
const playerSpeed = 0.2
let playerPosition = [4.5, 2, 10]
//to clarify, the angle part is AI, i can't figure out a way to get it
const direction = new THREE.Vector3();
controls.getDirection(direction);
let yawRadians = Math.atan2(direction.z, direction.x);
let playerDir = yawRadians

function movePlayer(){
  if(keys["w"] || keys["W"]){
    playerPosition[0]+=playerSpeed*Math.cos(playerDir)
    playerPosition[2]+=playerSpeed*Math.sin(playerDir)
  }
  if(keys["a"] || keys["A"]){
    playerPosition[0]+=playerSpeed*Math.cos(playerDir-Math.PI/2)
    playerPosition[2]+=playerSpeed*Math.sin(playerDir-Math.PI/2)
  }
  if(keys["s"] || keys["S"]){
    playerPosition[0]-=playerSpeed*Math.cos(playerDir)
    playerPosition[2]-=playerSpeed*Math.sin(playerDir)
  }
  if(keys["d"] || keys["D"]){
    playerPosition[0]+=playerSpeed*Math.cos(playerDir+Math.PI/2)
    playerPosition[2]+=playerSpeed*Math.sin(playerDir+Math.PI/2)
  }
  if(keys[" "]){
    playerPosition[1]+=playerSpeed
  }
  if(keys["Shift"]){
    playerPosition[1]-=playerSpeed
  }
}
function updateAngle(){
  controls.getDirection(direction);
  yawRadians = Math.atan2(direction.z, direction.x);
  playerDir = yawRadians
}

const ui = document.getElementById("ui")
const ctx = ui.getContext("2d");
ctx.strokeStyle="white"
ctx.lineWidth = "3"
ctx.beginPath()
ctx.moveTo(ui.width/2-20,ui.height/2)
ctx.lineTo(ui.width/2+20,ui.height/2)
ctx.stroke()
ctx.beginPath()
ctx.moveTo(ui.width/2,ui.height/2-20)
ctx.lineTo(ui.width/2,ui.height/2+20)
ctx.stroke()

function gameLoop(){
  //buildMap();
  movePlayer()
  updateAngle()
  camera.position.set(playerPosition[0], playerPosition[1], playerPosition[2]);
  renderer.render(scene, camera)
  requestAnimationFrame(gameLoop);
}
gameLoop()