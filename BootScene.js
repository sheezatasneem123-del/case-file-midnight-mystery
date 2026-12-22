import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    this.createTextures();
    this.scene.start('MenuScene');
  }

  createTextures() {
    // Player ship (40x44)
    const playerGfx = this.make.graphics({ x: 0, y: 0, add: false });
    playerGfx.fillStyle(0x38bdf8, 1);
    playerGfx.fillTriangle(20, 2, 4, 38, 36, 38);
    playerGfx.fillStyle(0x0284c7, 1);
    playerGfx.fillTriangle(20, 10, 10, 38, 30, 38);
    playerGfx.fillStyle(0xe0f2fe, 1);
    playerGfx.fillEllipse(20, 20, 8, 14);
    playerGfx.fillStyle(0xf97316, 1);
    playerGfx.fillRect(10, 38, 5, 5);
    playerGfx.fillRect(25, 38, 5, 5);
    playerGfx.generateTexture('player-ship', 40, 44);
    playerGfx.destroy();

    // Player standard laser (6x18)
    const laserGfx = this.make.graphics({ x: 0, y: 0, add: false });
    laserGfx.fillStyle(0x38bdf8, 1);
    laserGfx.fillRoundedRect(0, 0, 6, 18, 3);
    laserGfx.fillStyle(0xffffff, 1);
    laserGfx.fillRoundedRect(2, 2, 2, 14, 1);
    laserGfx.generateTexture('laser-player', 6, 18);
    laserGfx.destroy();

    // Player spread laser (8x16)
    const spreadGfx = this.make.graphics({ x: 0, y: 0, add: false });
    spreadGfx.fillStyle(0xa855f7, 1);
    spreadGfx.fillRoundedRect(0, 0, 8, 16, 4);
    spreadGfx.fillStyle(0xf3e8ff, 1);
    spreadGfx.fillRoundedRect(2, 2, 4, 12, 2);
    spreadGfx.generateTexture('laser-spread', 8, 16);
    spreadGfx.destroy();

    // Enemy laser (8x16)
    const enemyLaserGfx = this.make.graphics({ x: 0, y: 0, add: false });
    enemyLaserGfx.fillStyle(0xf43f5e, 1);
    enemyLaserGfx.fillCircle(4, 8, 4);
    enemyLaserGfx.fillStyle(0xfecdd3, 1);
    enemyLaserGfx.fillCircle(4, 8, 2);
    enemyLaserGfx.generateTexture('laser-enemy', 8, 16);
    enemyLaserGfx.destroy();

    // Enemy Scout (30x30)
    const scoutGfx = this.make.graphics({ x: 0, y: 0, add: false });
    scoutGfx.fillStyle(0xf43f5e, 1);
    scoutGfx.fillTriangle(15, 28, 2, 4, 28, 4);
    scoutGfx.fillStyle(0xbe123c, 1);
    scoutGfx.fillTriangle(15, 22, 8, 6, 22, 6);
    scoutGfx.fillStyle(0xfef08a, 1);
    scoutGfx.fillCircle(15, 13, 3);
    scoutGfx.generateTexture('enemy-scout', 30, 30);
    scoutGfx.destroy();

    // Enemy Fighter (38x36)
    const fighterGfx = this.make.graphics({ x: 0, y: 0, add: false });
    fighterGfx.fillStyle(0xf97316, 1);
    fighterGfx.fillRoundedRect(4, 6, 30, 18, 6);
    fighterGfx.fillTriangle(19, 34, 6, 18, 32, 18);
    fighterGfx.fillStyle(0xea580c, 1);
    fighterGfx.fillRect(0, 8, 6, 16);
    fighterGfx.fillRect(32, 8, 6, 16);
    fighterGfx.fillStyle(0xfef9c3, 1);
    fighterGfx.fillCircle(19, 16, 4);
    fighterGfx.generateTexture('enemy-fighter', 38, 36);
    fighterGfx.destroy();

    // Enemy Heavy (52x46)
    const heavyGfx = this.make.graphics({ x: 0, y: 0, add: false });
    heavyGfx.fillStyle(0x8b5cf6, 1);
    heavyGfx.fillRoundedRect(6, 4, 40, 30, 8);
    heavyGfx.fillStyle(0x6d28d9, 1);
    heavyGfx.fillRect(0, 10, 10, 24);
    heavyGfx.fillRect(42, 10, 10, 24);
    heavyGfx.fillTriangle(26, 44, 14, 30, 38, 30);
    heavyGfx.fillStyle(0xf43f5e, 1);
    heavyGfx.fillCircle(26, 19, 6);
    heavyGfx.generateTexture('enemy-heavy', 52, 46);
    heavyGfx.destroy();

    // Power-up badges (24x24)
    this.createPowerUpTexture('powerup-rapid', 0xfacc15, 'R');
    this.createPowerUpTexture('powerup-spread', 0xc084fc, 'S');
    this.createPowerUpTexture('powerup-shield', 0x22d3ee, 'D');
    this.createPowerUpTexture('powerup-heal', 0x4ade80, '+');

    // Particle & star textures
    const particleGfx = this.make.graphics({ x: 0, y: 0, add: false });
    particleGfx.fillStyle(0xffffff, 1);
    particleGfx.fillCircle(4, 4, 4);
    particleGfx.generateTexture('particle', 8, 8);
    particleGfx.destroy();

    const starGfx = this.make.graphics({ x: 0, y: 0, add: false });
    starGfx.fillStyle(0xffffff, 1);
    starGfx.fillRect(0, 0, 3, 3);
    starGfx.generateTexture('star', 3, 3);
    starGfx.destroy();
  }

  createPowerUpTexture(key, color, symbol) {
    const gfx = this.make.graphics({ x: 0, y: 0, add: false });
    gfx.fillStyle(0x0f172a, 0.9);
    gfx.fillCircle(12, 12, 11);
    gfx.lineStyle(2, color, 1);
    gfx.strokeCircle(12, 12, 10);

    // Simple pixel glyph in center
    gfx.fillStyle(color, 1);
    if (symbol === '+') {
      gfx.fillRect(10, 6, 4, 12);
      gfx.fillRect(6, 10, 12, 4);
    } else if (symbol === 'D') {
      gfx.fillCircle(12, 12, 5);
    } else if (symbol === 'S') {
      gfx.fillTriangle(12, 6, 7, 17, 17, 17);
    } else {
      gfx.fillRect(8, 7, 8, 3);
      gfx.fillRect(8, 12, 8, 3);
    }

    gfx.generateTexture(key, 24, 24);
    gfx.destroy();
  }
}
