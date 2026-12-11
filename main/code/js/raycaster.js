import * as THREE from 'three';
import { player } from './data.js';
import { camera, scene } from './THREE_setup.js';
import { pointerMaterials } from './asset_loader_and_map.js';

const raycaster = new THREE.Raycaster();
const center = new THREE.Vector2(0, 0);

const pointerGeometry = new THREE.BoxGeometry(1.01, 1.01, 1.01);
const pointer = new THREE.Mesh(pointerGeometry, pointerMaterials);
scene.add(pointer);

function getObjectInFront() {
  raycaster.setFromCamera(center, camera);
  const intersects = raycaster.intersectObjects(
    scene.children.filter((c) => c !== pointer && c.isMesh),
    true
  );
  if (intersects.length > 0) {
    return { block: intersects[0].object, side: intersects[0].face.normal };
  }
  return null;
}

export function blockPointer() {
  const objectInFront = getObjectInFront();
  if (!objectInFront) {
    pointer.visible = false;
    player.facingBlock = null;
    player.facingSide = null;
    player.facingCoord = null;
    player.setCoord = null;
    player.distanceToTarget = null;
    return;
  }

  player.facingBlock = objectInFront.block;
  player.facingSide = objectInFront.side;
  player.facingCoord = player.facingBlock.position;
  player.distanceToTarget = Math.hypot(
    player.facingCoord.x - player.position[0],
    player.facingCoord.y + 0.5 - player.position[1],
    player.facingCoord.z - player.position[2]
  );

  pointer.visible = player.distanceToTarget < 5;

  const b = player.facingBlock.position;
  const s = player.facingSide;
  player.setCoord = {
    x: Math.round(b.x + s.x),
    y: Math.round(b.y + s.y),
    z: Math.round(b.z + s.z),
  };
  pointer.position.set(player.facingCoord.x, player.facingCoord.y, player.facingCoord.z);
}
