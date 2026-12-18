import { CAROLS, NOTE_FREQ } from './carols.js';

/**
 * Motor de audio celesta / caja musical usando Web Audio API.
 * Genera un timbre cálido y cristalino con filtro pasa-bajos suave
 * para que suene delicado en altavoces de celular.
 */
export class ChristmasAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;
    this.muted = false;
    this.carolTimer = null;
    this.isPlaying = false;
    this.currentCarolIndex = 0;
    this.currentNoteIndex = 0;
  }

  init() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = 'lowpass';
        this.filter.frequency.value = 3200;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.26;

        this.filter.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.26, this.ctx.currentTime, 0.06);
    }
  }

  playCelestaNote(freq, startTime, duration, volume = 0.3) {
    if (!this.ctx || !this.filter || !freq) return;
    try {
      const oscMain = this.ctx.createOscillator();
      const oscHarmonic = this.ctx.createOscillator();
      const gainMain = this.ctx.createGain();
      const gainHarmonic = this.ctx.createGain();

      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(freq, startTime);

      oscHarmonic.type = 'triangle';
      oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);

      // Envolvente cálida tipo caja musical con cola resonante
      gainMain.gain.setValueAtTime(0.0008, startTime);
      gainMain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
      gainMain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration * 1.4);

      gainHarmonic.gain.setValueAtTime(0.0005, startTime);
      gainHarmonic.gain.linearRampToValueAtTime(volume * 0.22, startTime + 0.01);
      gainHarmonic.gain.exponentialRampToValueAtTime(0.0004, startTime + duration * 0.65);

      oscMain.connect(gainMain);
      oscHarmonic.connect(gainHarmonic);
      gainMain.connect(this.filter);
      gainHarmonic.connect(this.filter);

      const stopTime = startTime + duration * 1.45;
      oscMain.start(startTime);
      oscHarmonic.start(startTime);
      oscMain.stop(stopTime);
      oscHarmonic.stop(stopTime);
    } catch {
      // Ignorar si el contexto de audio no está disponible
    }
  }

  playEnvelopeOpenSound() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    const arpeggio = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66, 1567.98];
    arpeggio.forEach((freq, idx) => {
      this.playCelestaNote(freq, now + idx * 0.065, 1.1, 0.22);
    });
  }

  playSparkleChime() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chime = [1046.5, 1318.51, 1567.98, 2093.0];
    chime.forEach((freq, idx) => {
      this.playCelestaNote(freq, now + idx * 0.055, 0.75, 0.16);
    });
  }

  startCarol(index = 0) {
    const ctx = this.init();
    if (!ctx) return;
    this.stopCarol();
    this.isPlaying = true;
    this.currentCarolIndex = index % CAROLS.length;
    this.currentNoteIndex = 0;
    this.scheduleNextNote();
  }

  scheduleNextNote() {
    if (!this.isPlaying || !this.ctx) return;
    const carol = CAROLS[this.currentCarolIndex];
    const [noteName, beats] = carol.notes[this.currentNoteIndex];
    const beatMs = (60 / carol.tempo) * 1000;
    const durationSec = (beats * beatMs) / 1000;

    if (noteName && NOTE_FREQ[noteName]) {
      this.playCelestaNote(
        NOTE_FREQ[noteName],
        this.ctx.currentTime + 0.02,
        Math.max(durationSec * 1.1, 0.45),
        0.24
      );
    }

    this.currentNoteIndex = (this.currentNoteIndex + 1) % carol.notes.length;
    this.carolTimer = window.setTimeout(() => {
      this.scheduleNextNote();
    }, beats * beatMs);
  }

  stopCarol() {
    this.isPlaying = false;
    if (this.carolTimer) {
      window.clearTimeout(this.carolTimer);
      this.carolTimer = null;
    }
  }

  cleanup() {
    this.stopCarol();
    if (this.ctx && this.ctx.state !== 'closed') {
      try {
        this.ctx.close();
      } catch {
        // Ignorar
      }
    }
  }
}
