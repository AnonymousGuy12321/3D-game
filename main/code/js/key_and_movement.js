import { player, itemList, input } from './data.js';
import { colliding } from './collision.js';

const inventory_pointer = document.getElementById("inventory_pointer");

player.holding = itemList[player.inventory[player.inventory_index - 1] - 1];

window.addEventListener("keydown", (event) => {
  input.keys[event.key] = true;
  const numkey = Number(event.key);
  if (numkey >= 1 && numkey <= 9) {
    player.inventory_index = numkey;
    inventory_pointer.style.left = `${148 + 70 * (numkey - 1)}px`;
    player.holding = itemList[player.inventory[numkey - 1] - 1];
  }
});

window.addEventListener("keyup", (event) => {
  input.keys[event.key] = false;
});

window.addEventListener("pointerdown", (event) => {
  if (event.button === 0 && player.hitCooldown <= 0 && !input.ctrlKey) {
    player.hitting = true;
  }
  if (event.button === 2 || (event.button === 0 && input.ctrlKey)) {
    if (player.intCooldown <= 0) {
      player.interact = true;
    }
  }
});

window.addEventListener("pointerup", (event) => {
  if (event.button === 0) {
    player.hitting = false;
  }
  if (event.button === 2 || (event.button === 0 && input.ctrlKey)) {
    player.interact = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey) {
    event.preventDefault();
  }
  if (event.key === " ") {
    if (event.repeat) return;
    if (player.flyToggleInterval > 0) {
      player.flyMode = !player.flyMode;
      player.velocity[1] = 0;
      player.flyToggleInterval = 0;
    } else {
      player.flyToggleInterval = 0.25;
    }
  }
});

function updateHitbox() {
  player.hitbox = [
    [player.position[0] - 0.3, player.position[0] + 0.3],
    [player.position[1] - 1.5, player.position[1]],
    [player.position[2] - 0.3, player.position[2] + 0.3],
  ];
}

export function movePlayer() {
  const keys = input.keys;
  const oldX = player.position[0];
  const oldZ = player.position[2];
  let newX = oldX;
  let newZ = oldZ;

  // Horizontal movement (normalized so diagonals aren't 41% faster)
  let forward = 0;
  let right = 0;
  if (keys["w"] || keys["W"]) forward += 1;
  if (keys["s"] || keys["S"]) forward -= 1;
  if (keys["d"] || keys["D"]) right += 1;
  if (keys["a"] || keys["A"]) right -= 1;

  if (forward !== 0 || right !== 0) {
    const moveAngle = Math.atan2(right, forward) + player.dir;
    newX += Math.cos(moveAngle) * player.speed;
    newZ += Math.sin(moveAngle) * player.speed;
  }

  input.ctrlKey = Boolean(keys["Control"]);

  // Vertical movement: Fly Mode vs Gravity + Jumping
  if (player.flyMode) {
    player.velocity[1] = 0;
    if (keys[" "]) player.velocity[1] = player.speed;
    if (keys["Shift"]) player.velocity[1] = -player.speed;
  } else {
    if (keys[" "] && player.blockBelow) {
      player.velocity[1] = 0.28; // Jump impulse
      player.blockBelow = false;
    }
    player.velocity[1] = Math.max(player.velocity[1] - 0.015, -0.5); // Gravity + terminal velocity
  }

  newX += player.velocity[0];
  newZ += player.velocity[2];

  // X Collision
  player.position[0] = newX;
  updateHitbox();
  if (colliding()) {
    player.position[0] = oldX;
    updateHitbox();
  }

  // Y Collision with flush block snapping
  player.position[1] += player.velocity[1];
  updateHitbox();
  const hitBoxY = colliding();
  if (hitBoxY) {
    if (player.velocity[1] < 0) {
      player.position[1] = hitBoxY[1][1] + 1.5; // Snap feet flush to block top
      player.blockBelow = true;
    } else if (player.velocity[1] > 0) {
      player.position[1] = hitBoxY[1][0]; // Snap head flush to block bottom
      player.blockBelow = false;
    }
    player.velocity[1] = 0;
    updateHitbox();
  } else {
    player.blockBelow = false;
  }

  // Z Collision
  player.position[2] = newZ;
  updateHitbox();
  if (colliding()) {
    player.position[2] = oldZ;
    updateHitbox();
  }
}
