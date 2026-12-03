/**
 * Gentle romantic music-box ambient synthesizer fallback using Web Audio API.
 * Used ONLY when no audio files exist in public/assets/music/ and ONLY after
 * explicit user interaction.
 */
export class RomanticChimePlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.timerId = null;
    this.isPlaying = false;
    this.volume = 0.45;
    this.muted = false;
    this.step = 0;

    // Soft Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4 romantic arpeggio notes (Hz)
    this.sequence = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
      233.08, 349.23, 440.0, 587.33, 440.0, 349.23,
      261.63, 392.0, 440.0, 523.25, 440.0, 392.0,
    ];
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.25;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  playNote(freq) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.38, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.7);
  }

  play() {
    if (!this.initContext()) return;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playNote(this.sequence[this.step % this.sequence.length]);
    this.step += 1;

    this.timerId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playNote(this.sequence[this.step % this.sequence.length]);
      this.step += 1;
    }, 620);
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume * 0.25,
        this.ctx.currentTime,
        0.04
      );
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    this.setVolume(this.volume);
  }

  destroy() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
