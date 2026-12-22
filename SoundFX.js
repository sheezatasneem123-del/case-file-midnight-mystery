/**
 * Procedural Web Audio API sound effects generator.
 * Avoids external audio file dependencies while providing crisp arcade SFX.
 */
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone({
    type = 'square',
    startFreq = 440,
    endFreq = 110,
    duration = 0.12,
    volume = 0.12
  }) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  playLaser(isSpread = false) {
    this.playTone({
      type: isSpread ? 'sawtooth' : 'square',
      startFreq: isSpread ? 920 : 780,
      endFreq: 220,
      duration: 0.08,
      volume: 0.08
    });
  }

  playEnemyHit() {
    this.playTone({
      type: 'triangle',
      startFreq: 320,
      endFreq: 140,
      duration: 0.07,
      volume: 0.1
    });
  }

  playExplosion(large = false) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const duration = large ? 0.38 : 0.22;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(large ? 620 : 900, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(large ? 0.24 : 0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  }

  playPowerUp() {
    this.playTone({
      type: 'sine',
      startFreq: 440,
      endFreq: 880,
      duration: 0.16,
      volume: 0.14
    });
  }

  playPlayerHit() {
    this.playTone({
      type: 'sawtooth',
      startFreq: 210,
      endFreq: 65,
      duration: 0.22,
      volume: 0.16
    });
  }

  playGameOver() {
    this.playTone({
      type: 'sawtooth',
      startFreq: 300,
      endFreq: 55,
      duration: 0.5,
      volume: 0.18
    });
  }
}

export const soundFX = new SoundFX();
