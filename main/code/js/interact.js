import * as THREE from 'three';
import { player, getMapIndex, outOfBound } from './data.js';
import { scene, controls } from './THREE_setup.js';
import { map, blockMaterials, blockGeometry, meshArray, visibility } from './asset_loader_and_map.js';

export function interaction() {
  if (player.distanceToTarget === null || player.distanceToTarget > 5) return;

  if (!controls.isLocked) {
    player.hitCooldown = 0.2;
    player.intCooldown = 0.2;
    return;
  }

  // Break block
  if (player.hitting && player.facingCoord && player.hitCooldown <= 0) {
    const targetIndex = getMapIndex(player.facingCoord.x, player.facingCoord.y, player.facingCoord.z);
    if (map[targetIndex] !== 2) { // Bedrock (2) is unbreakable
      scene.remove(player.facingBlock);
      const index = meshArray.findIndex(m=>{getMapIndex(m.x, m.y, m.z) === targetIndex})
      meshArray.splice(index, 1)
      map[targetIndex] = 0;
      player.hitCooldown = 1;
      visibility()
    }
  }

  if (player.hitCooldown > 0) {
    player.hitCooldown = Math.max(0, player.hitCooldown - 0.05);
  }

  // Place block
  if (player.interact && player.facingCoord && player.intCooldown <= 0) {
    if (
      player.holding &&
      player.holding.type === "block" &&
      player.setCoord &&
      !outOfBound(player.setCoord) &&
      player.distanceToTarget > 1.2
    ) {
      const placeIndex = getMapIndex(player.setCoord.x, player.setCoord.y, player.setCoord.z);
      if (!map[placeIndex]) {
        const blockMaterial = blockMaterials[player.holding.textureID - 1];
        const block = new THREE.Mesh(blockGeometry, blockMaterial);
        block.position.set(player.setCoord.x, player.setCoord.y, player.setCoord.z);
        scene.add(block);
        meshArray.push(block)
        map[placeIndex] = player.holding.textureID;
        visibility();
      }
    }
    player.intCooldown = 1;
  }

  if (player.intCooldown > 0) {
    player.intCooldown = Math.max(0, player.intCooldown - 0.05);
  }
}
