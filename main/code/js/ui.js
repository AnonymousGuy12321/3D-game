import { player, itemList } from './data.js';

const ui = document.getElementById("ui");
const ctx = ui.getContext("2d");

export function drawUI() {
  const hotbar_img = new Image();
  hotbar_img.src = `../assets/hotbar_textures.png?t=${Date.now()}`;
  hotbar_img.onload = () => {
    ctx.drawImage(hotbar_img, 150, 615, 637, 77);
    const blockTextureImage = new Image();
    blockTextureImage.src = `../assets/block_textures.png?t=${Date.now()}`;
    blockTextureImage.onload = () => {
      for (let i = 0; i < 9; i++) {
        const itemData = itemList[player.inventory[i] - 1];
        if (itemData && itemData.type === "block") {
          ctx.drawImage(
            blockTextureImage,
            0,
            (itemData.textureID - 1) * 48,
            48,
            48,
            148 + 70 * i + 17,
            615 + 15,
            48,
            48
          );
        }
      }
    };
  };

  ctx.strokeStyle = "white";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(ui.width / 2 - 15, ui.height / 2);
  ctx.lineTo(ui.width / 2 + 15, ui.height / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(ui.width / 2, ui.height / 2 - 15);
  ctx.lineTo(ui.width / 2, ui.height / 2 + 15);
  ctx.stroke();
}
