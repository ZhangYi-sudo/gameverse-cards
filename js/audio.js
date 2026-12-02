// Studio-Grade Procedural Web Audio Engine
// Master bus: Dry + Stereo Convolver Reverb -> DynamicsCompressor -> Master Gain
// Instruments: 3-layer Stereo Foil/Paper Tear, Card Flip Whoosh, Detuned Pads, Sub-Bass Thumps, FM Inharmonic Bells

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.master = null;
    this.comp = null;
    this.reverb = null;
    this.padBus = null;
    this._noiseBuf = null;
    this._activeVoices = 0;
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
      this._buildBus(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _buildBus(ctx) {
    // Dynamics compressor keeps dense UR chords + trophy chimes warm and punchy without clipping
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16;
    this.comp.knee.value = 12;
    this.comp.ratio.value = 3.2;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.16;

    this.master = ctx.createGain();
    this.master.gain.value = 0.85;

    // Warm dark stereo impulse response for lush concert-hall reverb (1.25s tail)
    this.reverb = ctx.createConvolver();
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * 1.25);
    const ir = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.7);
        const white = (Math.random() * 2 - 1) * env;
        // One-pole lowpass softens harsh high shimmer in tail
        lp = lp * 0.62 + white * 0.38;
        data[i] = lp * 0.55;
      }
    }
    this.reverb.buffer = ir;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.42;

    this.padBus = ctx.createGain();
    this.padBus.gain.value = 1.0;
    this.padBus.connect(this.comp);

    this.reverb.connect(wetGain);
    wetGain.connect(this.comp);
    this.comp.connect(this.master);
    this.master.connect(ctx.destination);

    // 1.5s mono noise buffer for paper & metallic foil synthesis
    const nLen = Math.floor(rate * 1.5);
    this._noiseBuf = ctx.createBuffer(1, nLen, rate);
    const nd = this._noiseBuf.getChannelData(0);
    for (let i = 0; i < nLen; i++) nd[i] = Math.random() * 2 - 1;
  }

  _route(node, wet = 0, pan = 0, usePadBus = false) {
    const ctx = this.ctx;
    let out = node;
    if (pan !== 0 && typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      node.connect(p);
      out = p;
    }
    out.connect(usePadBus ? this.padBus : this.comp);
    if (wet > 0) {
      const wg = ctx.createGain();
      wg.gain.value = wet;
      out.connect(wg);
      wg.connect(this.reverb);
    }
  }

  _duckPad(t, dur = 0.25) {
    if (!this.padBus) return;
    const g = this.padBus.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0.45, t + 0.02);
    g.linearRampToValueAtTime(1.0, t + dur);
  }

  _hiss(t, dur, vol, { type = 'bandpass', f0 = 2200, f1 = f0, q = 1.2, attack = 0.008, wet = 0, pan = 0 } = {}) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this._noiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = type;
    flt.Q.value = q;
    flt.frequency.setValueAtTime(Math.max(40, f0), t);
    if (f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(attack, dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g);
    this._route(g, wet, pan);
    src.start(t, Math.random() * 0.8, dur + 0.05);
  }

  _thump(t, f0, f1, dur, vol) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(24, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    this._route(g, 0.04);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  // Real inharmonic FM crystalline bell (carrier + 2.76x modulator with decaying index + 5.4x shimmer)
  _fmBell(freq, t, dur, vol, wet = 0.65, pan = 0) {
    const ctx = this.ctx;
    const car = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const g = ctx.createGain();

    car.type = 'sine';
    car.frequency.setValueAtTime(freq, t);
    mod.type = 'sine';
    mod.frequency.setValueAtTime(freq * 2.76, t);

    // Mod index decays quickly from bright metallic strike to pure crystal ring
    modGain.gain.setValueAtTime(freq * 3.4, t);
    modGain.gain.exponentialRampToValueAtTime(0.5, t + Math.min(0.42, dur * 0.5));

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    mod.connect(modGain).connect(car.frequency);
    car.connect(g);
    this._route(g, wet, pan);

    car.start(t);
    mod.start(t);
    car.stop(t + dur + 0.05);
    mod.stop(t + dur + 0.05);

    // Subtle 5.4x crystalline overtone
    if (freq * 5.4 < 14000) {
      const ov = ctx.createOscillator();
      const og = ctx.createGain();
      ov.type = 'sine';
      ov.frequency.setValueAtTime(freq * 5.4, t);
      og.gain.setValueAtTime(0.0001, t);
      og.gain.linearRampToValueAtTime(vol * 0.14, t + 0.003);
      og.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.38);
      ov.connect(og);
      this._route(og, wet * 0.8, pan);
      ov.start(t);
      ov.stop(t + dur * 0.42);
    }
  }

  _pad(freqs, t, dur, vol, f0 = 420, f1 = 1750) {
    const ctx = this.ctx;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(f0, t);
    flt.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.45);
    flt.Q.value = 0.7;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.18, dur * 0.28));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    flt.connect(g);
    this._route(g, 0.72, 0, true);

    freqs.forEach((f) => {
      [-7, 7].forEach((cents) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        osc.detune.setValueAtTime(cents, t);
        osc.connect(flt);
        osc.start(t);
        osc.stop(t + dur + 0.06);
      });
    });
  }

  // ======================== PUBLIC GAME CUES ========================

  click() {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    this._fmBell(1480, t, 0.065, 0.045, 0.18);
    this._hiss(t, 0.025, 0.03, { type: 'highpass', f0: 4600 });
  }

  fav() {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    this._fmBell(587.33, t, 0.28, 0.075, 0.45, -0.2);
    this._fmBell(880.0, t + 0.085, 0.42, 0.085, 0.55, 0.2);
  }

  // Stereo-panned metallic foil crinkle grains as user drags across tear-strip
  tearTick(progress = 0.5) {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.004;
    const pan = -0.65 + progress * 1.3;
    this._duckPad(t, 0.12);
    // Paper tear micro-body
    this._hiss(t, 0.055, 0.075, { type: 'lowpass', f0: 850, f1: 320, pan });
    // Foil crackle cluster (3 staggered high-Q metallic grains)
    for (let i = 0; i < 3; i++) {
      this._hiss(t + i * 0.012, 0.028, 0.065, {
        type: 'bandpass',
        f0: 2500 + progress * 2600 + i * 650,
        q: 4.0,
        pan,
      });
    }
  }

  // Dry, tactile foil rip burst (does NOT spoil rarity!)
  rip() {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.006;
    this._duckPad(t, 0.22);
    // 1. Paper body tear
    this._hiss(t, 0.2, 0.16, { type: 'lowpass', f0: 920, f1: 280, attack: 0.012 });
    // 2. Metallic foil zip sweep across stereo field
    for (let i = 0; i < 5; i++) {
      const p = i / 4;
      this._hiss(t + i * 0.028, 0.045, 0.11, {
        type: 'bandpass',
        f0: 2400 + p * 3600,
        f1: 4200 + p * 2400,
        q: 3.4,
        pan: -0.55 + p * 1.1,
      });
    }
    // 3. Dry tactile pop thump
    this._thump(t + 0.09, 130, 52, 0.095, 0.22);
  }

  // Suspense swell while card-back hovers before flip
  swell(tier = 0) {
    const ctx = this._ensure();
    if (!ctx || tier < 2) return;
    const t = ctx.currentTime + 0.01;
    const dur = tier === 4 ? 1.05 : tier === 3 ? 0.72 : 0.45;
    this._hiss(t, dur, 0.06 + tier * 0.015, {
      type: 'bandpass', f0: 360, f1: 2400 + tier * 600, q: 0.9, attack: dur * 0.75, wet: 0.65,
    });
    const chord = tier === 4
      ? [146.83, 220, 293.66, 369.99, 440]
      : [220, 293.66, 369.99];
    this._pad(chord, t, dur + 0.35, 0.042 + tier * 0.008, 300, 1400);
    if (tier === 4) {
      // Rising crystalline heartbeat pulses
      for (let i = 0; i < 6; i++) {
        this._fmBell(440 * Math.pow(1.122, i), t + 0.15 + i * 0.13, 0.32, 0.03 + i * 0.006, 0.6, (i % 2 ? 0.3 : -0.3));
      }
    }
  }

  // Paper card flip whoosh
  flip() {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    this._hiss(t, 0.16, 0.1, { type: 'bandpass', f0: 480, f1: 2100, q: 0.9, attack: 0.05, wet: 0.18 });
    this._hiss(t + 0.14, 0.14, 0.075, { type: 'bandpass', f0: 2300, f1: 620, q: 1.0, attack: 0.03, wet: 0.15 });
  }

  // Rarity Reveal Impact — triggered ON the exact card-flip impact frame!
  reveal(tier = 0) {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;

    if (tier === 0) {
      // N: Clean warm detuned fifth (dry, crisp, no excess bloat)
      [[392.0, -6], [392.0, 6], [587.33, -5], [587.33, 5]].forEach(([f, det], idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t + (idx >= 2 ? 0.04 : 0));
        osc.detune.value = det;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.055, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
        osc.connect(g);
        this._route(g, 0.12);
        osc.start(t);
        osc.stop(t + 0.38);
      });
      return;
    }

    if (tier === 1) {
      // R: Crisp triad + warm lowpassed saw shimmer
      const notes = [440, 554.37, 659.25];
      notes.forEach((f, i) => {
        const st = t + i * 0.042;
        const osc = ctx.createOscillator();
        const saw = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = f;
        saw.type = 'sawtooth'; saw.frequency.value = f * 0.5;
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(900, st);
        flt.frequency.exponentialRampToValueAtTime(1950, st + 0.32);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.068, st + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.55);
        osc.connect(g);
        saw.connect(flt).connect(g);
        this._route(g, 0.35, -0.25 + i * 0.25);
        osc.start(st); saw.start(st);
        osc.stop(st + 0.6); saw.stop(st + 0.6);
      });
      return;
    }

    if (tier === 2) {
      // SR: Warm amethyst stereo pad + sparkling crystal harp arpeggio
      this._thump(t, 130, 56, 0.24, 0.22);
      this._pad([261.63, 329.63, 392.0, 493.88], t, 1.15, 0.065, 420, 1750);
      [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => {
        this._fmBell(f, t + i * 0.055, 0.65, 0.062, 0.55, -0.4 + i * 0.2);
      });
      return;
    }

    if (tier === 3) {
      // SSR: Punchy sub-bass impact + warm sub-octave square + majestic golden FM Bells!
      this._thump(t, 160, 36, 0.72, 0.45);
      // Warm sub-octave foundation
      const sub = ctx.createOscillator();
      const sflt = ctx.createBiquadFilter();
      const sg = ctx.createGain();
      sub.type = 'square'; sub.frequency.value = 146.83;
      sflt.type = 'lowpass'; sflt.frequency.value = 140;
      sg.gain.setValueAtTime(0.0001, t);
      sg.gain.linearRampToValueAtTime(0.11, t + 0.03);
      sg.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      sub.connect(sflt).connect(sg);
      this._route(sg, 0.15);
      sub.start(t); sub.stop(t + 1.15);

      this._pad([293.66, 369.99, 440.0, 587.33], t, 1.55, 0.075, 450, 2200);
      // Hero FM Bell strike + golden chime cascade
      this._fmBell(880.0, t, 1.35, 0.115, 0.72, 0);
      [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((f, i) => {
        this._fmBell(f, t + 0.06 + i * 0.068, 0.95, 0.065, 0.68, -0.45 + i * 0.22);
      });
      this._hiss(t, 0.42, 0.09, { type: 'highpass', f0: 2800, f1: 8600, attack: 0.02, wet: 0.65 });
      return;
    }

    // UR (tier === 4): Seismic impact + Double FM Crystalline Bells + Lydian Prismatic Fanfare + Reverb Bloom!
    this._thump(t, 175, 30, 1.25, 0.58);
    this._hiss(t, 0.52, 0.16, { type: 'lowpass', f0: 6800, f1: 220, attack: 0.01, wet: 0.55 });
    this._hiss(t + 0.02, 0.72, 0.11, { type: 'highpass', f0: 2400, f1: 9500, attack: 0.04, wet: 0.82 });

    this._pad([146.83, 220.0, 293.66, 369.99, 440.0, 587.33], t, 2.35, 0.088, 380, 2600);
    // Primary FM Bell + Fifth FM Bell 85ms later!
    this._fmBell(880.0, t, 1.8, 0.13, 0.8, -0.2);
    this._fmBell(1318.51, t + 0.085, 1.85, 0.12, 0.85, 0.2);

    // Shimmering Lydian prismatic sparkle cascade
    const run = [587.33, 739.99, 880.0, 1108.73, 1174.66, 1479.98, 1760.0, 2349.32];
    run.forEach((f, i) => {
      this._fmBell(f, t + 0.14 + i * 0.062, 1.1, 0.058, 0.78, -0.55 + (i / (run.length - 1)) * 1.1);
    });
  }

  chest() {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    this._thump(t, 165, 58, 0.25, 0.34);
    this._hiss(t, 0.22, 0.08, { type: 'bandpass', f0: 900, f1: 5200, q: 0.9, wet: 0.3 });
    this._pad([293.66, 440, 587.33], t + 0.05, 1.1, 0.065, 500, 2000);
    [587.33, 739.99, 880.0, 1174.66].forEach((f, i) => {
      this._fmBell(f, t + 0.05 + i * 0.08, 0.75, 0.085, 0.6, -0.3 + i * 0.2);
    });
  }

  trophy() {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    this._duckPad(t, 0.35);
    [659.25, 880.0, 1318.51].forEach((f, i) => {
      this._fmBell(f, t + i * 0.07, 0.55, 0.072, 0.55, -0.25 + i * 0.25);
    });
  }
}

export const sfx = new SoundEngine();
