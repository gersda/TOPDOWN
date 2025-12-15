import Phaser from "phaser";
import { playerSettings } from "./properties.js";

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, texture) {
    super(scene, x, y, texture);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.frameRate = 8

    this.setScale(0.55);
    this.body.setSize(140, 150);
    this.body.setOffset(55, 15);

    this.speed = playerSettings.speed;

    this.createAnimations(scene);
  }

  createAnimations(scene) {
    // idle anims
    scene.anims.create({
      key: 'idleUp',
      frames: scene.anims.generateFrameNumbers('player', { frames: [6] }),
      frameRate: this.frameRate,
      repeat: -1
    });
    scene.anims.create({
      key: 'idleDown',
      frames: scene.anims.generateFrameNumbers('player', { frames: [0] }),
      frameRate: this.frameRate,
      repeat: -1
    });
    scene.anims.create({
      key: 'idleHorizontal',
      frames: scene.anims.generateFrameNumbers('player', { frames: [3] }),
      frameRate: this.frameRate,
      repeat: -1
    });

    // walk anims
    scene.anims.create({
      key: 'walkDown',
      frames: scene.anims.generateFrameNumbers('player', { frames: [1,0,2,0] }),
      frameRate: this.frameRate,
      repeat: -1
    });
    scene.anims.create({
      key: 'walkUp',
      frames: scene.anims.generateFrameNumbers('player', { frames: [7,6,8,6] }),
      frameRate: this.frameRate,
      repeat: -1
    });
    scene.anims.create({
      key: 'walkHorizontal',
      frames: scene.anims.generateFrameNumbers('player', { frames: [4,3,5,3] }),
      frameRate: this.frameRate,
      repeat: -1
    });
  }

  update(cursors) {
    let vx = 0;
    let vy = 0;

    if (cursors.up.isDown) vy -= 1;
    if (cursors.down.isDown) vy += 1;
    if (cursors.left.isDown) vx -= 1;
    if (cursors.right.isDown) vx += 1;

    if (vx !== 0 || vy !== 0) {
      let magnitude = Math.hypot(vx, vy);
      vx = (vx / magnitude) * this.speed;
      vy = (vy / magnitude) * this.speed;
      this.setVelocity(vx, vy);

    if (vy < 0) {
      this.lastDir = 'up';
      this.anims.play('walkUp', true);
    } else if (vy > 0) {
      this.lastDir = 'down';
      this.anims.play('walkDown', true);
    } else if (vx < 0) {
      this.lastDir = 'left';
      this.anims.play('walkHorizontal', true);
      this.setFlipX(true)
    } else if (vx > 0) {  
      this.lastDir = 'right';
      this.anims.play('walkHorizontal', true);
      this.setFlipX(false)
    }
  } else {
    this.setVelocity(0);
    if (this.lastDir === 'up') this.anims.play('idleUp', true);
    if (this.lastDir === 'down') this.anims.play('idleDown', true);
    if (this.lastDir === 'left') this.anims.play('idleHorizontal', true);
    if (this.lastDir === 'right') this.anims.play('idleHorizontal', true);
    }
  }
}
