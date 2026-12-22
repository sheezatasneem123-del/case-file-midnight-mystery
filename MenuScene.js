import Phaser from 'phaser';
import { soundFX } from '../audio/SoundFX.js';

export const HIGH_SCORE_KEY = 'nebula_striker_high_score';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
    this.stars = [];
  }

  create() {
    const { width, height } = this.scale;
    this.stars = this.createStarfield(80);

    const highScore = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);

    this.add
      .text(width / 2, 130, 'NEBULA STRIKER', {
        fontSize: '54px',
        fontStyle: 'bold',
        color: '#38bdf8',
        stroke: '#0c4a6e',
        strokeThickness: 6
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, 185, '2D ARCADE SPACE SHOOTER', {
        fontSize: '18px',
        color: '#94a3b8',
        letterSpacing: 4
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, 245, `HIGH SCORE: ${highScore}`, {
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#facc15'
      })
      .setOrigin(0.5);

    // Controls panel
    const panel = this.add.rectangle(width / 2, 355, 470, 145, 0x0f172a, 0.85);
    panel.setStrokeStyle(1.5, 0x334155);

    this.add
      .text(
        width / 2,
        355,
        [
          'CONTROLS',
          'Move: Arrow Keys or WASD',
          'Shoot: Spacebar   |   Auto-Fire: F',
          'Pause: P or ESC   |   Mute Audio: M'
        ].join('\n'),
        {
          fontSize: '16px',
          color: '#cbd5e1',
          align: 'center',
          lineSpacing: 8
        }
      )
      .setOrigin(0.5);

    // Start button
    const startBtn = this.add
      .rectangle(width / 2, 485, 250, 56, 0x0284c7, 1)
      .setStrokeStyle(2, 0x7dd3fc)
      .setInteractive({ useHandCursor: true });

    const startText = this.add
      .text(width / 2, 485, 'LAUNCH MISSION', {
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#ffffff'
      })
      .setOrigin(0.5);

    startBtn.on('pointerover', () => {
      startBtn.setFillStyle(0x0ea5e9);
      startText.setScale(1.04);
    });
    startBtn.on('pointerout', () => {
      startBtn.setFillStyle(0x0284c7);
      startText.setScale(1);
    });
    startBtn.on('pointerdown', () => this.startGame());

    this.add
      .text(width / 2, 540, 'Press SPACE or ENTER to launch', {
        fontSize: '14px',
        color: '#64748b'
      })
      .setOrigin(0.5);

    this.input.keyboard.once('keydown-SPACE', () => this.startGame());
    this.input.keyboard.once('keydown-ENTER', () => this.startGame());
  }

  createStarfield(count) {
    const { width, height } = this.scale;
    const stars = [];
    for (let i = 0; i < count; i += 1) {
      const speed = Phaser.Math.FloatBetween(25, 110);
      const star = this.add.image(
        Phaser.Math.Between(0, width),
        Phaser.Math.Between(0, height),
        'star'
      );
      star.setAlpha(Phaser.Math.FloatBetween(0.25, 0.9));
      star.setScale(Phaser.Math.FloatBetween(0.5, 1.3));
      stars.push({ sprite: star, speed });
    }
    return stars;
  }

  update(_time, delta) {
    const dt = delta / 1000;
    const { width, height } = this.scale;
    for (const s of this.stars) {
      s.sprite.y += s.speed * dt;
      if (s.sprite.y > height + 5) {
        s.sprite.y = -5;
        s.sprite.x = Phaser.Math.Between(0, width);
      }
    }
  }

  startGame() {
    soundFX.ensureContext();
    this.scene.start('GameScene');
  }
}
