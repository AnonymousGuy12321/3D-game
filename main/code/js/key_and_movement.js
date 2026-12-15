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
      console.log(player.flyMode)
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
  const oldY = player.position[1];
  const oldZ = player.position[2];
  let newX = oldX;
  let newY = oldY;
  let newZ = oldZ;

  // Horizontal movement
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

  if (keys[" "]) newY += player.speed;
  if (keys["Shift"]) newY -= player.speed;

  // X Collision
  player.position[0] = newX;
  updateHitbox();
  if (colliding()) {
    player.position[0] = oldX;
    updateHitbox();
  }

  // Y Collision
  player.position[1] = newY;
  updateHitbox();
  if (colliding()) {
    player.position[1] = oldY;
    updateHitbox();
  }

  // Z Collision
  player.position[2] = newZ;
  updateHitbox();
  if (colliding()) {
    player.position[2] = oldZ;
    updateHitbox();
  }
}
