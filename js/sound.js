class SoundBoard {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.7;
  }

  ensureContext() {
    if (this.muted) return null;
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

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
  }

  // Classic bright Family Feud "Survey Says!" bell ding
  ding() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(this.volume * 0.45, now);
    master.connect(ctx.destination);

    // Rich metallic bell partials (B5 / E6 shimmer)
    const freqs = [987.77, 1975.53, 2960.0, 3951.07];
    const gains = [0.65, 0.35, 0.16, 0.08];
    const decays = [0.85, 0.65, 0.42, 0.28];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(gains[idx], now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, now + decays[idx]);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + decays[idx] + 0.05);
    });
  }

  // Classic harsh low Family Feud "X" Strike Buzzer
  strike() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 0.62;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(340, now);
    filter.Q.setValueAtTime(1.1, now);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(this.volume * 0.55, now + 0.02);
    master.gain.setValueAtTime(this.volume * 0.52, now + dur - 0.1);
    master.gain.exponentialRampToValueAtTime(0.001, now + dur);

    filter.connect(master);
    master.connect(ctx.destination);

    [98, 105, 196].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * 0.96, now + dur);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    });
  }

  // Face-Off podium buzzer (distinct pitch per team)
  buzz(teamId = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const base = teamId === 0 ? 523.25 : 622.25; // C5 vs Eb5
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(this.volume * 0.38, now + 0.01);
    master.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    master.connect(ctx.destination);

    [base, base * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(master);
      osc.start(now);
      osc.stop(now + 0.34);
    });
  }

  // Fast Money "EH-EH!" duplicate answer double buzz
  duplicate() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.17].forEach(offset => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(165, now + offset);
      osc.frequency.setValueAtTime(145, now + offset + 0.06);
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(this.volume * 0.38, now + offset + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.15);
    });
  }

  // Suspenseful "Chance to Steal!" rising brass sting
  stealAlert() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [293.66, 369.99, 440.0, 587.33]; // D4 F#4 A4 D5
    notes.forEach((freq, i) => {
      const t = now + i * 0.09;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, t);

      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(this.volume * 0.22, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

      osc.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.42);
    });
  }

  // Round win upbeat arpeggio
  roundWin() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const t = now + i * 0.095;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(this.volume * 0.35, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + (i === 3 ? 0.7 : 0.25));
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.75);
    });
  }

  // Grand victory / Fast Money 200+ fanfare
  victory() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = [
      { f: 523.25, t: 0.0, d: 0.16 },
      { f: 659.25, t: 0.14, d: 0.16 },
      { f: 783.99, t: 0.28, d: 0.16 },
      { f: 1046.5, t: 0.44, d: 0.25 },
      { f: 783.99, t: 0.66, d: 0.15 },
      { f: 1046.5, t: 0.82, d: 0.9 }
    ];
    melody.forEach(({ f, t, d }) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc2.type = 'sine';
      osc.frequency.setValueAtTime(f, now + t);
      osc2.frequency.setValueAtTime(f * 2, now + t);

      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(this.volume * 0.3, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + d);

      osc.connect(g);
      osc2.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc2.start(now + t);
      osc.stop(now + t + d + 0.05);
      osc2.stop(now + t + d + 0.05);
    });
  }

  // Fast Money clock tick
  tick(urgent = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(urgent ? 1100 : 760, now);
    g.gain.setValueAtTime(this.volume * (urgent ? 0.22 : 0.11), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  // Soft chime for already-revealed / gentle feedback
  softBlip() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(550, now + 0.1);
    g.gain.setValueAtTime(this.volume * 0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }
}

export const sound = new SoundBoard();
