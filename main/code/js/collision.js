import { player, WIDTH, LENGTH, getMapIndex, outOfBound } from './data.js';
import { map } from './asset_loader_and_map.js';

export function checkHitboxNear() {
  const checkArea = [];
  const r = 1;
  for (let i = 0; i < 3; i++) {
    checkArea.push([Math.floor(player.hitbox[i][0]) - r, Math.floor(player.hitbox[i][1]) + r]);
  }

  const solidBlocks = [];
  for (let x = checkArea[0][0]; x <= checkArea[0][1]; x++) {
    for (let y = checkArea[1][0]; y <= checkArea[1][1]; y++) {
      for (let z = checkArea[2][0]; z <= checkArea[2][1]; z++) {
        if (outOfBound({ x, y, z })) continue;
        const index = getMapIndex(x, y, z);
        if (map[index]) solidBlocks.push(index);
      }
    }
  }

  const nearbyBoxHitbox = [];
  for (const index of solidBlocks) {
    const y = Math.floor(index / (WIDTH * LENGTH));
    const x = (index % (WIDTH * LENGTH)) % LENGTH;
    const z = Math.floor((index % (WIDTH * LENGTH)) / LENGTH);
    nearbyBoxHitbox.push([
      [x - 0.5, x + 0.5],
      [y - 0.5, y + 0.5],
      [z - 0.5, z + 0.5],
    ]);
  }
  player.hitboxNear = nearbyBoxHitbox;
}

export function colliding() {
  for (const box of player.hitboxNear) {
    if (
      box[0][1] > player.hitbox[0][0] &&
      box[1][1] > player.hitbox[1][0] &&
      box[2][1] > player.hitbox[2][0] &&
      box[0][0] < player.hitbox[0][1] &&
      box[1][0] < player.hitbox[1][1] &&
      box[2][0] < player.hitbox[2][1]
    ) {
      return box; // Returns collided block bounds for flush snapping
    }
  }
  return null;
}
