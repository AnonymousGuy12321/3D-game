export const WIDTH = 11;
export const LENGTH = 11;
export const HEIGHT = 8;

export const getMapIndex = (x, y, z) => x + z * WIDTH + y * WIDTH * LENGTH;

export const outOfBound = (p) =>
  p.x < 0 || p.x >= WIDTH || p.y < 0 || p.y >= HEIGHT || p.z < 0 || p.z >= LENGTH;

class Item {
  constructor(name, type, textureID) {
    this.name = name;
    this.type = type;
    this.textureID = Number(textureID);
  }
}

export const itemList = [
  new Item("grass", "block", 1),
  new Item("bedrock", "block", 2),
  new Item("stone", "block", 3),
  new Item("log", "block", 4),
  new Item("plank", "block", 5),
  new Item("glass", "block", 6),
  new Item("leaves", "block", 7),
  new Item("dirt", "block", 8),
  new Item("sand", "block", 9),
  new Item("gravel", "block", 10),
  new Item("water", "block", 11),
  new Item("checker", "block", 12),
  new Item("fire", "block", 13),
  new Item("stone_bricks", "block", 14),
  new Item("metal_casing", "block", 15)
];

export const input = {
  keys: {},
  ctrlKey: false,
};

export const player = {
  position: [4.5, 3.5, 10],
  dir: 0,
  hitbox: [
    [4.2, 4.8],
    [2.0, 3.5],
    [9.7, 10.3],
  ],
  hitboxNear: [],
  velocity:[0, 0, 0],
  flyMode: true,
  flyToggleInterval: 0,
  blockBelow: false,
  facingCoord: null,
  facingBlock: null,
  facingSide: null,
  setCoord: null,
  distanceToTarget: null,
  speed: 0.15,
  hitting: false,
  interact: false,
  hitCooldown: 0,
  intCooldown: 0,
  holding: null,
  inventory_index: 1,
  inventory:[7, 8, 9, 10, 11, 12, 13, 14, 15]
};
