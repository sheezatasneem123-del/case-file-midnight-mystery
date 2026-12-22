import Phaser from 'phaser';
import { soundFX } from '../audio/SoundFX.js';
import { HIGH_SCORE_KEY } from './MenuScene.js';

const ENEMY_CONFIGS = {
  scout: {
    texture: 'enemy-scout',
    hp: 1,
    speedY: 165,
    score: 100,
    canShoot: false,
    dropChance: 0.12
  },
  fighter: {
    texture: 'enemy-fighter',
    hp: 2,
    speedY: 115,
    score: 220,
    canShoot: true,
    fireRate: 1800,
    dropChance: 0.2
  },
  heavy: {
    texture: 'enemy-heavy',
    hp: 5,
    speedY: 72,
    score: 450,
    canShoot: true,
    fireRate: 1400,
    dropChance: 0.42
  }
};

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    const { width, height } = this.scale;

    this.score = 0;
    this.highScore = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);
    this.wave = 1;
    this.hp = 3;
    this.maxHp = 5;
    this.hasShield = false;
    this.isInvulnerable = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.autoFire = false;
    this.lastFired = 0;
    this.rapidUntil = 0;
    this.spreadUntil = 0;

    this.stars = this.createStarfield(90);

    // Particle emitter for explosions and hit sparks
    this.explosionEmitter = this.add.particles(0, 0, 'particle', {
      speed: { min: 45, max: 230 },
      scale: { start: 1.2, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: { min: 220, max: 520 },
      tint: [0xfef08a, 0xf97316, 0x38bdf8, 0xf43f5e],
      emitting: false
    });

    // Physics groups
    this.playerLasers = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      maxSize: 60
    });
    this.enemyLasers = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      maxSize: 60
    });
    this.enemies = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      maxSize: 40
    });
    this.powerUps = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      maxSize: 16
    });

    // Player setup
    this.player = this.physics.add.image(width / 2, height - 65, 'player-ship');
    this.player.setCollideWorldBounds(true);
    this.player.setDepth(10);
    this.player.body.setSize(28, 30);

    this.shieldRing = this.add
      .circle(this.player.x, this.player.y, 30, 0x22d3ee, 0.16)
      .setStrokeStyle(2, 0x22d3ee, 0.9)
      .setVisible(false)
      .setDepth(11);

    // Controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      fire: Phaser.Input.Keyboard.KeyCodes.SPACE,
      autoFire: Phaser.Input.Keyboard.KeyCodes.F,
      pause: Phaser.Input.Keyboard.KeyCodes.P,
      esc: Phaser.Input.Keyboard.KeyCodes.ESC,
      mute: Phaser.Input.Keyboard.KeyCodes.M,
      quit: Phaser.Input.Keyboard.KeyCodes.Q
    });

    this.keys.autoFire.on('down', () => {
      if (this.isPaused || this.isGameOver) return;
      this.autoFire = !this.autoFire;
      this.updateHud();
    });

    this.keys.mute.on('down', () => {
      soundFX.toggleMute();
      this.updateHud();
    });

    this.keys.pause.on('down', () => this.togglePause());
    this.keys.esc.on('down', () => this.togglePause());
    this.keys.quit.on('down', () => {
      if (this.isPaused) {
        this.scene.start('MenuScene');
      }
    });

    // Collisions / Overlaps
    this.physics.add.overlap(
      this.playerLasers,
      this.enemies,
      this.handleLaserHitEnemy,
      null,
      this
    );
    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.handlePlayerHitEnemy,
      null,
      this
    );
    this.physics.add.overlap(
      this.player,
      this.enemyLasers,
      this.handleEnemyLaserHitPlayer,
      null,
      this
    );
    this.physics.add.overlap(
      this.player,
      this.powerUps,
      this.handleCollectPowerUp,
      null,
      this
    );

    // Enemy spawner timer
    this.spawnTimer = this.time.addEvent({
      delay: 1100,
      callback: this.spawnEnemy,
      callbackScope: this,
      loop: true
    });

    this.createHud();
    this.createPauseOverlay();
    this.showBanner(`WAVE ${this.wave}`);
  }

  createStarfield(count) {
    const { width, height } = this.scale;
    const stars = [];
    for (let i = 0; i < count; i += 1) {
      const speed = Phaser.Math.FloatBetween(35, 160);
      const star = this.add.image(
        Phaser.Math.Between(0, width),
        Phaser.Math.Between(0, height),
        'star'
      );
      star.setAlpha(Phaser.Math.FloatBetween(0.2, 0.95));
      star.setScale(Phaser.Math.FloatBetween(0.5, 1.4));
      stars.push({ sprite: star, speed });
    }
    return stars;
  }

  createHud() {
    const { width } = this.scale;

    this.scoreText = this.add
      .text(16, 14, 'SCORE: 0', {
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#f8fafc'
      })
      .setDepth(20);

    this.waveText = this.add
      .text(width / 2, 14, 'WAVE 1', {
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#38bdf8'
      })
      .setOrigin(0.5, 0)
      .setDepth(20);

    this.hpText = this.add
      .text(width - 16, 14, '', {
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#4ade80'
      })
      .setOrigin(1, 0)
      .setDepth(20);

    this.statusText = this.add
      .text(16, 42, '', {
        fontSize: '14px',
        color: '#facc15'
      })
      .setDepth(20);

    this.controlsHint = this.add
      .text(width - 16, 42, '', {
        fontSize: '13px',
        color: '#94a3b8'
      })
      .setOrigin(1, 0)
      .setDepth(20);

    this.updateHud();
  }

  createPauseOverlay() {
    const { width, height } = this.scale;
    this.pauseOverlay = this.add.container(0, 0).setDepth(30).setVisible(false);

    const bg = this.add.rectangle(width / 2, height / 2, width, height, 0x020617, 0.72);
    const title = this.add
      .text(width / 2, height / 2 - 40, 'PAUSED', {
        fontSize: '46px',
        fontStyle: 'bold',
        color: '#38bdf8'
      })
      .setOrigin(0.5);

    const hint = this.add
      .text(width / 2, height / 2 + 25, 'Press P or ESC to Resume\nPress Q for Main Menu', {
        fontSize: '18px',
        color: '#cbd5e1',
        align: 'center',
        lineSpacing: 10
      })
      .setOrigin(0.5);

    this.pauseOverlay.add([bg, title, hint]);
  }

  togglePause() {
    if (this.isGameOver) return;
    this.isPaused = !this.isPaused;
    this.pauseOverlay.setVisible(this.isPaused);
    this.spawnTimer.paused = this.isPaused;

    if (this.isPaused) {
      this.physics.world.pause();
    } else {
      this.physics.world.resume();
    }
  }

  updateHud() {
    this.scoreText.setText(`SCORE: ${this.score}`);
    this.waveText.setText(`WAVE ${this.wave}`);

    const hearts = '♥'.repeat(Math.max(0, this.hp));
    const empty = '♡'.repeat(Math.max(0, this.maxHp - this.hp));
    const shieldLabel = this.hasShield ? ' [SHIELD]' : '';
    this.hpText.setText(`HP: ${hearts}${empty}${shieldLabel}`);
    this.hpText.setColor(this.hp <= 1 ? '#f43f5e' : '#4ade80');

    const now = this.time.now;
    const buffs = [];
    if (now < this.rapidUntil) {
      buffs.push(`RAPID ${Math.ceil((this.rapidUntil - now) / 1000)}s`);
    }
    if (now < this.spreadUntil) {
      buffs.push(`SPREAD ${Math.ceil((this.spreadUntil - now) / 1000)}s`);
    }
    this.statusText.setText(buffs.join('  |  '));

    const autoLabel = this.autoFire ? 'ON' : 'OFF';
    const muteLabel = soundFX.muted ? 'MUTED' : 'ON';
    this.controlsHint.setText(`[F] Auto-Fire: ${autoLabel}  |  [M] Sound: ${muteLabel}  |  [P] Pause`);
  }

  showBanner(text) {
    const { width, height } = this.scale;
    const banner = this.add
      .text(width / 2, height / 2 - 70, text, {
        fontSize: '36px',
        fontStyle: 'bold',
        color: '#38bdf8',
        stroke: '#0c4a6e',
        strokeThickness: 5
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: banner,
      alpha: 0,
      y: banner.y - 30,
      duration: 1300,
      ease: 'Power2',
      onComplete: () => banner.destroy()
    });
  }

  update(time, delta) {
    if (this.isPaused || this.isGameOver) return;

    const dt = delta / 1000;
    const { width, height } = this.scale;

    // Scroll starfield
    for (const s of this.stars) {
      s.sprite.y += s.speed * dt;
      if (s.sprite.y > height + 5) {
        s.sprite.y = -5;
        s.sprite.x = Phaser.Math.Between(0, width);
      }
    }

    this.handlePlayerMovement();
    this.handlePlayerShooting(time);

    // Sync shield ring position
    if (this.hasShield) {
      this.shieldRing.setPosition(this.player.x, this.player.y);
      this.shieldRing.setVisible(true);
    } else {
      this.shieldRing.setVisible(false);
    }

    // Update enemies (sine-wave scouts & enemy firing)
    this.enemies.children.iterate((enemy) => {
      if (!enemy || !enemy.active) return;

      if (enemy.getData('type') === 'scout') {
        const baseX = enemy.getData('baseX');
        const phase = enemy.getData('phase');
        enemy.x = baseX + Math.sin(time * 0.004 + phase) * 48;
      }

      if (enemy.getData('canShoot') && time > enemy.getData('nextFire')) {
        this.fireEnemyLaser(enemy);
        enemy.setData('nextFire', time + enemy.getData('fireRate'));
      }

      if (enemy.y > height + 60) {
        enemy.destroy();
      }
    });

    // Clean up off-screen projectiles and power-ups
    this.cleanupGroup(this.playerLasers, -40, height + 40);
    this.cleanupGroup(this.enemyLasers, -40, height + 40);
    this.cleanupGroup(this.powerUps, -40, height + 40);

    // Refresh buff countdowns in HUD
    if (time < this.rapidUntil || time < this.spreadUntil) {
      this.updateHud();
    }
  }

  cleanupGroup(group, minY, maxY) {
    const { width } = this.scale;
    group.children.iterate((item) => {
      if (!item || !item.active) return;
      if (item.y < minY || item.y > maxY || item.x < -40 || item.x > width + 40) {
        item.destroy();
      }
    });
  }

  handlePlayerMovement() {
    const speed = 330;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown || this.keys.left.isDown) vx -= 1;
    if (this.cursors.right.isDown || this.keys.right.isDown) vx += 1;
    if (this.cursors.up.isDown || this.keys.up.isDown) vy -= 1;
    if (this.cursors.down.isDown || this.keys.down.isDown) vy += 1;

    if (vx !== 0 && vy !== 0) {
      const inv = 1 / Math.SQRT2;
      vx *= inv;
      vy *= inv;
    }

    this.player.setVelocity(vx * speed, vy * speed);
  }

  handlePlayerShooting(time) {
    const wantsToFire =
      this.autoFire || this.cursors.space.isDown || this.keys.fire.isDown;
    if (!wantsToFire) return;

    const fireDelay = time < this.rapidUntil ? 115 : 220;
    if (time - this.lastFired < fireDelay) return;

    this.lastFired = time;
    const isSpread = time < this.spreadUntil;

    if (isSpread) {
      this.spawnPlayerLaser(this.player.x, this.player.y - 24, 0, -560, 'laser-spread');
      this.spawnPlayerLaser(this.player.x - 10, this.player.y - 18, -135, -540, 'laser-spread');
      this.spawnPlayerLaser(this.player.x + 10, this.player.y - 18, 135, -540, 'laser-spread');
    } else {
      this.spawnPlayerLaser(this.player.x, this.player.y - 24, 0, -560, 'laser-player');
    }

    soundFX.playLaser(isSpread);
  }

  spawnPlayerLaser(x, y, vx, vy, texture) {
    const laser = this.playerLasers.get(x, y, texture);
    if (!laser) return;
    laser.setActive(true);
    laser.setVisible(true);
    laser.body.enable = true;
    laser.setVelocity(vx, vy);
  }

  spawnEnemy() {
    if (this.isPaused || this.isGameOver) return;

    const { width } = this.scale;
    const roll = Math.random();
    let type = 'scout';
    if (this.wave >= 2 && roll > 0.55) {
      type = 'fighter';
    }
    if (this.wave >= 3 && roll > 0.84) {
      type = 'heavy';
    }

    const cfg = ENEMY_CONFIGS[type];
    const x = Phaser.Math.Between(48, width - 48);
    const enemy = this.enemies.get(x, -36, cfg.texture);
    if (!enemy) return;

    const speedMultiplier = 1 + (this.wave - 1) * 0.08;
    enemy.setActive(true);
    enemy.setVisible(true);
    enemy.body.enable = true;
    enemy.setVelocity(0, cfg.speedY * speedMultiplier);

    enemy.setData('type', type);
    enemy.setData('hp', cfg.hp + Math.floor((this.wave - 1) / 3));
    enemy.setData('score', cfg.score);
    enemy.setData('canShoot', cfg.canShoot);
    enemy.setData('fireRate', cfg.fireRate || 2000);
    enemy.setData('nextFire', this.time.now + Phaser.Math.Between(600, 1400));
    enemy.setData('dropChance', cfg.dropChance);
    enemy.setData('baseX', x);
    enemy.setData('phase', Phaser.Math.FloatBetween(0, Math.PI * 2));
  }

  fireEnemyLaser(enemy) {
    const laser = this.enemyLasers.get(enemy.x, enemy.y + 18, 'laser-enemy');
    if (!laser) return;

    laser.setActive(true);
    laser.setVisible(true);
    laser.body.enable = true;

    const angle = Phaser.Math.Angle.Between(
      enemy.x,
      enemy.y,
      this.player.x,
      this.player.y
    );
    const speed = 250 + this.wave * 12;
    laser.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
  }

  handleLaserHitEnemy(laser, enemy) {
    if (!laser.active || !enemy.active) return;

    laser.destroy();

    const hp = enemy.getData('hp') - 1;
    enemy.setData('hp', hp);

    if (hp <= 0) {
      const ex = enemy.x;
      const ey = enemy.y;
      const scoreValue = enemy.getData('score');
      const dropChance = enemy.getData('dropChance');
      const isHeavy = enemy.getData('type') === 'heavy';

      enemy.destroy();
      this.explosionEmitter.explode(isHeavy ? 28 : 16, ex, ey);
      soundFX.playExplosion(isHeavy);

      if (isHeavy) {
        this.cameras.main.shake(140, 0.008);
      }

      this.addScore(scoreValue);

      if (Math.random() < dropChance) {
        this.spawnPowerUp(ex, ey);
      }
    } else {
      soundFX.playEnemyHit();
      enemy.setTintFill(0xffffff);
      this.time.delayedCall(65, () => {
        if (enemy.active) enemy.clearTint();
      });
    }
  }

  addScore(points) {
    this.score += points;
    const nextWave = Math.floor(this.score / 1500) + 1;
    if (nextWave > this.wave) {
      this.wave = nextWave;
      this.spawnTimer.delay = Math.max(420, 1100 - (this.wave - 1) * 90);
      this.showBanner(`WAVE ${this.wave}`);
    }
    this.updateHud();
  }

  spawnPowerUp(x, y) {
    const types = ['rapid', 'spread', 'shield', 'heal'];
    const kind = Phaser.Utils.Array.GetRandom(types);
    const textureMap = {
      rapid: 'powerup-rapid',
      spread: 'powerup-spread',
      shield: 'powerup-shield',
      heal: 'powerup-heal'
    };

    const item = this.powerUps.get(x, y, textureMap[kind]);
    if (!item) return;

    item.setActive(true);
    item.setVisible(true);
    item.body.enable = true;
    item.setVelocity(0, 115);
    item.setData('kind', kind);
  }

  handleCollectPowerUp(_player, item) {
    if (!item.active) return;
    const kind = item.getData('kind');
    item.destroy();

    soundFX.playPowerUp();
    const now = this.time.now;

    if (kind === 'rapid') {
      this.rapidUntil = now + 8000;
    } else if (kind === 'spread') {
      this.spreadUntil = now + 8000;
    } else if (kind === 'shield') {
      this.hasShield = true;
    } else if (kind === 'heal') {
      this.hp = Math.min(this.maxHp, this.hp + 1);
    }

    this.updateHud();
  }

  handlePlayerHitEnemy(_player, enemy) {
    if (!enemy.active) return;
    this.explosionEmitter.explode(16, enemy.x, enemy.y);
    enemy.destroy();
    this.damagePlayer();
  }

  handleEnemyLaserHitPlayer(_player, laser) {
    if (!laser.active) return;
    laser.destroy();
    this.damagePlayer();
  }

  damagePlayer() {
    if (this.isInvulnerable || this.isGameOver) return;

    if (this.hasShield) {
      this.hasShield = false;
      this.triggerInvulnerability(700);
      soundFX.playEnemyHit();
      this.updateHud();
      return;
    }

    this.hp -= 1;
    this.cameras.main.shake(180, 0.012);
    soundFX.playPlayerHit();
    this.updateHud();

    if (this.hp <= 0) {
      this.endGame();
      return;
    }

    this.triggerInvulnerability(1400);
  }

  triggerInvulnerability(durationMs) {
    this.isInvulnerable = true;
    const blink = this.tweens.add({
      targets: this.player,
      alpha: 0.25,
      duration: 90,
      yoyo: true,
      repeat: Math.floor(durationMs / 180)
    });

    this.time.delayedCall(durationMs, () => {
      this.isInvulnerable = false;
      blink.stop();
      if (this.player.active) {
        this.player.setAlpha(1);
      }
    });
  }

  endGame() {
    this.isGameOver = true;
    this.spawnTimer.paused = true;
    this.player.setVisible(false);
    this.player.body.enable = false;
    this.shieldRing.setVisible(false);

    this.explosionEmitter.explode(40, this.player.x, this.player.y);
    soundFX.playExplosion(true);
    soundFX.playGameOver();

    const isNewHigh = this.score > this.highScore;
    if (isNewHigh) {
      localStorage.setItem(HIGH_SCORE_KEY, String(this.score));
    }

    this.time.delayedCall(900, () => {
      this.scene.start('GameOverScene', {
        score: this.score,
        wave: this.wave,
        isNewHigh
      });
    });
  }
}
