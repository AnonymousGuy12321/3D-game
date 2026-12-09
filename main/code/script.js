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
    [0, 1, 1, 1, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1],
    [1, 1, 2, 2, 2, 1, 1],
    [1, 1, 2, 2, 2, 1, 1],
    [1, 1, 2, 2, 2, 1, 1],
    [1, 1, 1, 4, 1, 1, 1],
    [0, 1, 1, 4, 1, 1, 0],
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
    [0, 0, 3, 3, 3, 0, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 0, 3, 3, 3, 0, 0],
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

const atlas_blocks = await loader.loadAsync(`../assets/block_textures.png?t=${Date.now()}`)
atlas_blocks.magFilter = THREE.NearestFilter;
atlas_blocks.colorSpace = THREE.SRGBColorSpace;
const types = 5;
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
    side: THREE.DoubleSide 
  });
}

const atlas_pointer = await loader.loadAsync(`../assets/pointer_textures.png?t=${Date.now()}`)
atlas_pointer.magFilter = THREE.NearestFilter;
atlas_pointer.colorSpace = THREE.SRGBColorSpace;
function getTile2(col) {
  const tile = atlas_pointer.clone();
  tile.needsUpdate = true;
  tile.repeat.set(1 / 6, 1 / 1);
  tile.offset.set(col/ 6, 0);
  return new THREE.MeshLambertMaterial({
    map: tile,
    alphaTest: 0.5,
    side: THREE.DoubleSide 
  });
}
let pointerMaterials = []
for(let i = 0; i < 6; i++){
  pointerMaterials.push(getTile2(0))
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

const player = {
  position:[4.5, 2, 10],
  dir:0,
  facing:null,
  facingBlock:null,
  speed:0.2,
  hitting:false,
  hitCooldown:0,
  holding:null,
  inventory_index:1
}
const inventory_pointer = document.getElementById("inventory_pointer")
const keys = {}
window.addEventListener("keydown", (event)=>{
  keys[event.key]=true
  const numkey = Number(event.key)
  if(numkey){
    player.inventory_index = numkey
    inventory_pointer.style.left = `${33+70*(numkey-1)}px`
  }
})
window.addEventListener("keyup", (event)=>{keys[event.key]=false})
player.position = [4.5, 2, 10]
//to clarify, the angle part is AI, i can't figure out a way to get it
const direction = new THREE.Vector3();
controls.getDirection(direction);
let yawRadians = Math.atan2(direction.z, direction.x);
player.dir = yawRadians

function movePlayer(){
  if(keys["w"] || keys["W"]){
    player.position[0]+=player.speed*Math.cos(player.dir)
    player.position[2]+=player.speed*Math.sin(player.dir)
  }
  if(keys["a"] || keys["A"]){
    player.position[0]+=player.speed*Math.cos(player.dir-Math.PI/2)
    player.position[2]+=player.speed*Math.sin(player.dir-Math.PI/2)
  }
  if(keys["s"] || keys["S"]){
    player.position[0]-=player.speed*Math.cos(player.dir)
    player.position[2]-=player.speed*Math.sin(player.dir)
  }
  if(keys["d"] || keys["D"]){
    player.position[0]+=player.speed*Math.cos(player.dir+Math.PI/2)
    player.position[2]+=player.speed*Math.sin(player.dir+Math.PI/2)
  }
  if(keys[" "]){
    player.position[1]+=player.speed
  }
  if(keys["Shift"]){
    player.position[1]-=player.speed
  }
}
function updateAngle(){
  controls.getDirection(direction);
  yawRadians = Math.atan2(direction.z, direction.x);
  player.dir = yawRadians
}

const raycaster = new THREE.Raycaster();
const center = new THREE.Vector2(0, 0);
function getObjectInFront() {
  raycaster.setFromCamera(center, camera);
  const intersects = raycaster.intersectObjects(scene.children.filter(c=>c!==pointer), true);
  if (intersects.length > 0) {
    return intersects[0].object;
  }
  return null;
}

const pointerGeometry = new THREE.BoxGeometry(1.01, 1.01, 1.01);
const pointer = new THREE.Mesh(pointerGeometry, pointerMaterials);
scene.add(pointer)
function blockPointer(){
  player.facingBlock = getObjectInFront()
  player.facing = player.facingBlock ? player.facingBlock.position : null
  if(!player.facing){
    pointer.visible = false;
    return;
  }else{
    pointer.visible=true;
  }
  pointer.position.set(player.facing.x, player.facing.y, player.facing.z)
}

canvas.addEventListener("pointerdown", ()=>{if(player.hitCooldown <= 0)player.hitting = true;})
canvas.addEventListener("pointerup", ()=>{player.hitting = false})

function interaction(){
  if(!controls.isLocked)player.hitCooldown = 2;
  if(player.hitting && player.facing && player.hitCooldown <= 0){
    scene.remove(player.facingBlock)
    map[player.facing.x + player.facing.z * width + player.facing.y * width * length] = 0
    player.hitCooldown = 1
  }
  if(player.hitCooldown > 0){
    player.hitCooldown-=0.05
  }else{
    player.hitCooldown = 0
  }
}

function gameLoop(){
  movePlayer()
  updateAngle()
  camera.position.set(player.position[0], player.position[1], player.position[2]);
  blockPointer()
  interaction()
  renderer.render(scene, camera)
  requestAnimationFrame(gameLoop);
}
gameLoop()

const ui = document.getElementById("ui")
const ctx = ui.getContext("2d");
function drawUI(){
  const hotbar_img = new Image()
  hotbar_img.src = `../assets/hotbar_textures.png?t=${Date.now()}`
  hotbar_img.onload=()=>{
    ctx.drawImage(hotbar_img, 35, 615, 637, 77)
  }
  ctx.strokeStyle="white"
  ctx.lineWidth = "3"
  ctx.beginPath()
  ctx.moveTo(ui.width/2-15,ui.height/2)
  ctx.lineTo(ui.width/2+15,ui.height/2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(ui.width/2,ui.height/2-15)
  ctx.lineTo(ui.width/2,ui.height/2+15)
  ctx.stroke()
}
drawUI()