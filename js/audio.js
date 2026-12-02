// Procedural Web Audio API Sound Engine (Zero external assets, crisp TCG tactile feel)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this._noiseBuf = null;
  }

  setEnabled(v) {
    this.enabled = !!v;
  }

  _ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _getNoise(ctx) {
    if (this._noiseBuf) return this._noiseBuf;
    const len = ctx.sampleRate * 0.4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this._noiseBuf = buf;
    return buf;
  }

  click() {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  tearTick(progress = 0.5) {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this._getNoise(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1600 + progress * 2400, now);
    bp.Q.value = 3.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(now, Math.random() * 0.2, 0.05);
  }

  rip(tier = 0) {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Metallic foil tear swoosh
    const src = ctx.createBufferSource();
    src.buffer = this._getNoise(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(1200, now);
    hp.frequency.exponentialRampToValueAtTime(5200, now + 0.22);
    hp.Q.value = 1.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    src.connect(hp).connect(g).connect(ctx.destination);
    src.start(now, 0, 0.28);

    // Rising tension hum for SSR / UR
    if (tier >= 3) {
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(tier === 4 ? 880 : 660, now + 0.45);
      og.gain.setValueAtTime(0.001, now);
      og.gain.linearRampToValueAtTime(0.12, now + 0.15);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(og).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    }
  }

  reveal(tier = 0) {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    const chords = [
      [392.0, 493.88],                             // N: warm fifth
      [440.0, 554.37, 659.25],                     // R: crisp A major triad
      [523.25, 659.25, 783.99, 987.77],            // SR: shimmering Cmaj7
      [293.66, 440.0, 587.33, 739.99, 880.0, 1174.66], // SSR: golden D major fanfare
      [261.63, 392.0, 523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98], // UR: cosmic prismatic swell
    ];
    const notes = chords[Math.min(4, Math.max(0, tier))];
    const dur = [0.35, 0.55, 0.78, 1.2, 1.85][tier];
    const stagger = [0.03, 0.04, 0.055, 0.065, 0.075][tier];

    notes.forEach((freq, i) => {
      const t = now + i * stagger;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = tier >= 3 ? (i % 2 === 0 ? 'triangle' : 'sine') : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      const peak = (tier >= 3 ? 0.085 : 0.065) / Math.sqrt(notes.length * 0.6);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    });

    // High bell shimmer for SSR / UR
    if (tier >= 3) {
      const bells = tier === 4 ? [2093, 2637, 3136, 4186] : [1760, 2349];
      bells.forEach((f, idx) => {
        const t = now + 0.25 + idx * 0.11;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        osc.connect(g).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.95);
      });
    }
  }

  chest() {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const t = now + i * 0.085;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  trophy() {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    [587.33, 880.0, 1174.66].forEach((f, i) => {
      const t = now + i * 0.07;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.07, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }
}

export const sfx = new SoundEngine();
