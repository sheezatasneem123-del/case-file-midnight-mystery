/**
 * Procedural Web Audio API sound effects + subtle rain ambience.
 * Works offline without external audio files and fails gracefully if blocked.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.6;
    this.rainEnabled = true;
    this.rainSource = null;
    this.rainGain = null;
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
    this.updateRainGain();
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol)));
    this.updateRainGain();
  }

  setRainEnabled(enabled) {
    this.rainEnabled = Boolean(enabled);
    if (this.rainEnabled) {
      this.startRain();
    } else {
      this.stopRain();
    }
  }

  updateRainGain() {
    if (this.rainGain && this.ctx) {
      const target = this.muted || !this.rainEnabled ? 0.0001 : 0.035 * this.volume;
      this.rainGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.15);
    }
  }

  startRain() {
    if (this.muted || !this.rainEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || this.rainSource) return;

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 2.2;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    gain.gain.value = 0.035 * this.volume;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();

    this.rainSource = source;
    this.rainGain = gain;
  }

  stopRain() {
    if (this.rainSource) {
      try {
        this.rainSource.stop();
      } catch {
        // Ignore if already stopped
      }
      this.rainSource = null;
      this.rainGain = null;
    }
  }

  playTone({ freq = 440, endFreq = 440, duration = 0.15, type = 'sine', vol = 0.14, delay = 0 }) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
    }

    const scaledVol = Math.max(0.001, vol * this.volume);
    gain.gain.setValueAtTime(scaledVol, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration);
  }

  playEvidenceFound() {
    this.playTone({ freq: 523.25, duration: 0.14, type: 'triangle', vol: 0.16 });
    this.playTone({ freq: 659.25, duration: 0.18, type: 'triangle', vol: 0.16, delay: 0.1 });
    this.playTone({ freq: 783.99, duration: 0.28, type: 'sine', vol: 0.18, delay: 0.2 });
  }

  playOpenEvidence() {
    this.playTone({ freq: 340, endFreq: 520, duration: 0.09, type: 'sine', vol: 0.1 });
  }

  playInterrogation() {
    this.playTone({ freq: 220, endFreq: 190, duration: 0.14, type: 'triangle', vol: 0.1 });
  }

  playCorrect() {
    this.playTone({ freq: 440, duration: 0.12, type: 'triangle', vol: 0.16 });
    this.playTone({ freq: 554.37, duration: 0.14, type: 'triangle', vol: 0.16, delay: 0.09 });
    this.playTone({ freq: 659.25, duration: 0.26, type: 'sine', vol: 0.18, delay: 0.18 });
  }

  playWrong() {
    this.playTone({ freq: 210, endFreq: 130, duration: 0.22, type: 'sawtooth', vol: 0.12 });
    this.playTone({ freq: 155, endFreq: 95, duration: 0.28, type: 'sawtooth', vol: 0.12, delay: 0.16 });
  }

  playAchievement() {
    this.playTone({ freq: 587.33, duration: 0.12, type: 'sine', vol: 0.15 });
    this.playTone({ freq: 739.99, duration: 0.12, type: 'sine', vol: 0.15, delay: 0.1 });
    this.playTone({ freq: 880, duration: 0.3, type: 'triangle', vol: 0.18, delay: 0.2 });
  }

  playCaseClosed() {
    const notes = [392, 493.88, 587.33, 783.99];
    notes.forEach((n, idx) => {
      this.playTone({ freq: n, duration: 0.32, type: 'triangle', vol: 0.16, delay: idx * 0.11 });
    });
  }
}

export const soundEngine = new SoundEngine();
