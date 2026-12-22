import Phaser from 'phaser';
import { HIGH_SCORE_KEY } from './MenuScene.js';

export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOverScene');
  }

  init(data) {
    this.finalScore = data?.score ?? 0;
    this.waveReached = data?.wave ?? 1;
    this.isNewHigh = Boolean(data?.isNewHigh);
  }

  create() {
    const { width, height } = this.scale;
    const highScore = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);

    this.add.rectangle(width / 2, height / 2, width, height, 0x050814, 0.95);

    this.add
      .text(width / 2, 130, 'MISSION FAILED', {
        fontSize: '50px',
        fontStyle: 'bold',
        color: '#f43f5e',
        stroke: '#4c0519',
        strokeThickness: 6
      })
      .setOrigin(0.5);

    if (this.isNewHigh) {
      this.add
        .text(width / 2, 195, 'NEW HIGH SCORE!', {
          fontSize: '22px',
          fontStyle: 'bold',
          color: '#facc15'
        })
        .setOrigin(0.5);
    }

    const card = this.add.rectangle(width / 2, 290, 380, 140, 0x0f172a, 0.9);
    card.setStrokeStyle(1.5, 0x334155);

    this.add
      .text(
        width / 2,
        290,
        [
          `FINAL SCORE: ${this.finalScore}`,
          `WAVE REACHED: ${this.waveReached}`,
          `BEST SCORE: ${highScore}`
        ].join('\n'),
        {
          fontSize: '22px',
          color: '#e2e8f0',
          align: 'center',
          lineSpacing: 12
        }
      )
      .setOrigin(0.5);

    const retryBtn = this.add
      .rectangle(width / 2, 425, 240, 52, 0x0284c7, 1)
      .setStrokeStyle(2, 0x7dd3fc)
      .setInteractive({ useHandCursor: true });

    this.add
      .text(width / 2, 425, 'PLAY AGAIN', {
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#ffffff'
      })
      .setOrigin(0.5);

    retryBtn.on('pointerover', () => retryBtn.setFillStyle(0x0ea5e9));
    retryBtn.on('pointerout', () => retryBtn.setFillStyle(0x0284c7));
    retryBtn.on('pointerdown', () => this.scene.start('GameScene'));

    const menuBtn = this.add
      .rectangle(width / 2, 495, 240, 46, 0x1e293b, 1)
      .setStrokeStyle(1.5, 0x475569)
      .setInteractive({ useHandCursor: true });

    this.add
      .text(width / 2, 495, 'MAIN MENU', {
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#cbd5e1'
      })
      .setOrigin(0.5);

    menuBtn.on('pointerover', () => menuBtn.setFillStyle(0x334155));
    menuBtn.on('pointerout', () => menuBtn.setFillStyle(0x1e293b));
    menuBtn.on('pointerdown', () => this.scene.start('MenuScene'));

    this.input.keyboard.once('keydown-SPACE', () => this.scene.start('GameScene'));
    this.input.keyboard.once('keydown-ENTER', () => this.scene.start('GameScene'));
  }
}
