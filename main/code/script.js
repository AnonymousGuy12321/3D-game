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
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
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
const map = nestedMap.flat(2)

const canvas = document.getElementById("canvas");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky blue

const camera = new THREE.PerspectiveCamera(70, canvas.width / canvas.height, 0.1, 1000);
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
const types = 9;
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
const width = 11
const length = 11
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
class item{
  constructor(name, type, textureID){
    this.name = name;
    this.type = type
    this.textureID = textureID;
  }
}
const itemList = [
  new item("grass", "block", "1"),
  new item("bedrock", "block", "2"),
  new item("stone", "block", "3"),
  new item("log", "block", "4"),
  new item("plank", "block", "5"),
  new item("glass", "block", "6"),
  new item("leaves", "block", "7"),
  new item("dirt", "block", "8"),
  new item("sand", "block", "9"),
]
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false });
renderer.setPixelRatio(1)
renderer.setSize(canvas.width, canvas.height);

const controls = new PointerLockControls(camera, renderer.domElement);
canvas.addEventListener('click', () => {
  controls.lock();
});
buildMap()

const player = {
  position:[4.5, 2, 10],
  dir:0,
  hitbox:[
    [4.2, 4.8],
    [0, 1.9],
    [9.7, 10.3]
  ],
  hitboxNear:[],
  velocity:[0, 0, 0],
  facingCoord:null,
  facingBlock:null,
  facingSide:null,
  setCoord:null,
  distanceToTarget:null,
  speed:0.15,
  hitting:false,
  hitCooldown:0,
  intCooldown:0,
  holding:null,
  inventory_index:1,
  inventory:[
    1, 2, 3, 4, 5, 6, 7, 8, 9
  ]
}
const inventory_pointer = document.getElementById("inventory_pointer")
const keys = {}
window.addEventListener("keydown", (event)=>{
  keys[event.key]=true
  const numkey = Number(event.key)
  if(numkey){
    player.inventory_index = numkey
    inventory_pointer.style.left = `${148+70*(numkey-1)}px`
    player.holding = itemList[player.inventory[numkey - 1] - 1]
  }
})
player.holding = itemList[player.inventory[player.inventory_index - 1] - 1]

window.addEventListener("keyup", (event)=>{keys[event.key]=false})
player.position = [10, 10, 12]
//to clarify, the angle part is AI, i can't figure out a way to get it
const direction = new THREE.Vector3();
controls.getDirection(direction);
let yawRadians = Math.atan2(direction.z, direction.x);
player.dir = yawRadians

function updateHitbox(){
  player.hitbox = [
    [player.position[0]-0.3, player.position[0]+0.3],
    [player.position[1]-1.5, player.position[1]],
    [player.position[2]-0.3, player.position[2]+0.3]
  ]
}
function movePlayer(){
  const oldX = player.position[0]
  const oldY = player.position[1]
  const oldZ = player.position[2]
  let newX = oldX;
  let newY = oldY;
  let newZ = oldZ;
  if(keys["w"] || keys["W"]){
    newX = player.position[0]+player.speed*Math.cos(player.dir)
    newZ = player.position[2]+player.speed*Math.sin(player.dir)
  }
  if(keys["a"] || keys["A"]){
    newX = player.position[0]+player.speed*Math.cos(player.dir-Math.PI/2)
    newZ = player.position[2]+player.speed*Math.sin(player.dir-Math.PI/2)
  }
  if(keys["s"] || keys["S"]){
    newX = player.position[0]-player.speed*Math.cos(player.dir)
    newZ = player.position[2]-player.speed*Math.sin(player.dir)
  }
  if(keys["d"] || keys["D"]){
    newX = player.position[0]+player.speed*Math.cos(player.dir+Math.PI/2)
    newZ = player.position[2]+player.speed*Math.sin(player.dir+Math.PI/2)
  }
  if (keys["p"]){
    //for debug purposes
  }
  if(keys[" "]){
    newY = player.position[1]+player.speed
  }
  if(keys["Shift"]){
    newY = player.position[1]-player.speed
  }
  if(keys["Control"]){
    ctrlKey = true;
  }else{
    ctrlKey = false;
  }
  player.position[0] = newX;
  updateHitbox()
  if(colliding()){
    player.position[0] = oldX
    updateHitbox()
  }
  player.position[1] = newY;
  updateHitbox()
  if(colliding()){
    player.position[1] = oldY
    updateHitbox()
  }
  player.position[2] = newZ;
  updateHitbox()
  if(colliding()){
    player.position[2] = oldZ
    updateHitbox()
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
    return {block:intersects[0].object, side:intersects[0].face.normal};
  }
  return null;
}

const pointerGeometry = new THREE.BoxGeometry(1.01, 1.01, 1.01);
const pointer = new THREE.Mesh(pointerGeometry, pointerMaterials);
scene.add(pointer)
function blockPointer(){
  const objectInFront = getObjectInFront()
  player.facingCoord = player.facingBlock ? player.facingBlock.position : null
  if(!objectInFront){
    pointer.visible = false;
    player.facingBlock = null
    player.facingSide = null
    player.facingCoord = null
    player.setCoord = null
    return;
  }
  pointer.visible = (player.distanceToTarget < 5)
  player.facingBlock = objectInFront.block
  player.facingSide = objectInFront.side
  player.facingCoord = player.facingBlock.position
  const b = player.facingBlock.position
  const s = player.facingSide
  player.setCoord = {x: b.x+s.x,y: b.y+s.y,z: b.z+s.z}
  pointer.position.set(player.facingCoord.x, player.facingCoord.y, player.facingCoord.z)
}
let ctrlKey = false;
canvas.addEventListener("pointerdown", (event)=>{
  if(event.button===0 && player.hitCooldown <= 0 && !ctrlKey){
    player.hitting = true;
  }
  if (event.button === 2 || (event.button === 0 && ctrlKey)) {
    if(player.intCooldown <= 0){
      player.interact = true;
    }
  }
})
canvas.addEventListener("pointerup", (event)=>{
  if(event.button === 0){
    player.hitting = false
  }
  if (event.button === 2 || (event.button === 0 && ctrlKey)) {
    player.interact = false;
  }
})
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey) {
    event.preventDefault();
  }
})

function interaction(){
  if(player.distanceToTarget > 5)return;
  if(!controls.isLocked){
    player.hitCooldown = 2;
    player.intCooldown = 2;
  }
  if(player.hitting && player.facingCoord && player.hitCooldown <= 0 && map[player.facingCoord.x + player.facingCoord.z * width + player.facingCoord.y * width * length] !== 2){
    scene.remove(player.facingBlock)
    map[player.facingCoord.x + player.facingCoord.z * width + player.facingCoord.y * width * length] = 0
    player.hitCooldown = 1
  }
  if(player.hitCooldown > 0){
    player.hitCooldown-=0.05
  }else{
    player.hitCooldown = 0
  }

  if(player.interact && player.facingCoord && player.intCooldown <= 0){
    if(player.holding.type === "block" && !outOfBound(player.setCoord) && player.distanceToTarget > 1){
      const blockMaterial = blockMaterials[player.holding.textureID - 1]
      const block = new THREE.Mesh(blockGeometry, blockMaterial);
      block.position.set(player.setCoord.x, player.setCoord.y, player.setCoord.z)
      scene.add(block)
      map[player.setCoord.x + player.setCoord.z * width + player.setCoord.y * width * length] = player.holding.textureID
    }
    player.intCooldown = 1
  }
  if(player.intCooldown > 0){
    player.intCooldown-=0.05
  }else{
    player.intCooldown = 0
  }
}
const outOfBound = (p) => (p.x < 0 || p.x > 10 || p.y < 0 || p.y > 7 || p.z < 0 || p.z > 10)

function checkHitboxNear(){
  let checkArea = []
  const r = 1;
  for(let i = 0; i < 3; i++){
    checkArea.push([Math.floor(player.hitbox[i][0]) - r, Math.floor(player.hitbox[i][1]) + r])
  }
  let solidBlocks = []
  for(let x = checkArea[0][0]; x <= checkArea[0][1]; x++){
    for(let y = checkArea[1][0]; y <= checkArea[1][1]; y++){
      for(let z = checkArea[2][0]; z <= checkArea[2][1]; z++){
        if (outOfBound({ x, y, z })) continue;
        const index = x + z * width + y * width * length
        if(map[index])solidBlocks.push(index)
      }
    }
  }
  let nearbyBoxHitbox = []
  for(const index of solidBlocks){
    const y = Math.floor(index/(width*length))
    const x = (index%(width*length))%length
    const z = Math.floor((index%(width*length))/length)
    nearbyBoxHitbox.push([[x - 0.5, x + 0.5], [y - 0.5, y + 0.5], [z - 0.5, z + 0.5]])
  }
  player.hitboxNear = nearbyBoxHitbox
}
function colliding(){
  for(const box of player.hitboxNear){
    if(box[0][1] > player.hitbox[0][0] &&
    box[1][1] > player.hitbox[1][0] &&
    box[2][1] > player.hitbox[2][0] &&
    box[0][0] < player.hitbox[0][1] &&
    box[1][0] < player.hitbox[1][1] &&
    box[2][0] < player.hitbox[2][1])return true;
  }
  return false;
}
function gameLoop(){
  if(player.facingCoord)player.distanceToTarget = Math.hypot(player.facingCoord.x-player.position[0], player.facingCoord.y+0.5-player.position[1], player.facingCoord.z-player.position[2])
  checkHitboxNear()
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
    ctx.drawImage(hotbar_img, 150, 615, 637, 77)
    const blockTextureImage = new Image();
    blockTextureImage.src = `../assets/block_textures.png?t=${Date.now()}`;
    blockTextureImage.onload=()=>{
      for(let i = 0; i < 9; i++){
        const itemData = itemList[player.inventory[i] - 1]
        if(itemData.type === "block"){
          ctx.drawImage(blockTextureImage, 0, (itemData.textureID-1)*48, 48, 48, 148+70*i + 17, 615 + 15, 48, 48);
        }
      }
    }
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