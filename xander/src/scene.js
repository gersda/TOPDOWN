import Phaser from "phaser";
import Player from "./player.js";
import { cameraSettings } from "./properties.js";

export default class Scene extends Phaser.Scene {
  constructor() {
    super("Scene");
  }

  preload() {
    this.load.spritesheet("player", "src/assets/plrSheet.png", {
      frameWidth: 240,
      frameHeight: 320
    });

    this.load.image("block", "src/assets/Tree.png");
    this.load.image("bg", "src/assets/bg.png");
  }

  create() {
    this.player = new Player(this, 500, 100, "player");

    this.cursors = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });

    this.block = this.physics.add.staticSprite(200, 300, "block");
    this.block.setScale(0.7);
    this.block.refreshBody();
    this.block.setSize(175,100)
    this.block.setOffset(this.block.x - this.block.width/1.5, this.block.y-this.block.height/6.5)

    this.physics.add.collider(this.player, this.block);

    // camera follows player
    this.cameras.main.setZoom(cameraSettings.zoom);
    this.cameras.main.startFollow(this.player);
  }

  update() {
    this.player.update(this.cursors);
  }
}
