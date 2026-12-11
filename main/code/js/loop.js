import { player } from './data.js';
import { camera, scene, renderer, updateAngle } from './THREE_setup.js';
import { checkHitboxNear } from './collision.js';
import { movePlayer } from './key_and_movement.js';
import { blockPointer } from './raycaster.js';
import { interaction } from './interact.js';
import { drawUI } from './ui.js';

drawUI();

function gameLoop() {
  updateAngle();
  checkHitboxNear();
  movePlayer();
  camera.position.set(player.position[0], player.position[1], player.position[2]);
  blockPointer();
  interaction();

  if (player.flyToggleInterval > 0) {
    player.flyToggleInterval = Math.max(0, player.flyToggleInterval - 0.01);
  }

  renderer.render(scene, camera);
  requestAnimationFrame(gameLoop);
}

gameLoop();
