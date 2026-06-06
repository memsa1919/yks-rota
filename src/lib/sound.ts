// Ses yöneticisi (Web Audio API)
// - Ses efektleri: ton üretici
// - Ortam sesleri: prosedürel (rain, forest, cafe, waves, whitenoise, fire)

let _ctx: AudioContext | null = null;
let _masterGain: GainNode | null = null;
let _unlocked = false;
let _volume = 1.0;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (_ctx) return _ctx;
  const Ctx = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext | undefined;
  if (!Ctx) return null;
  try {
    _ctx = new Ctx();
    _masterGain = _ctx.createGain();
    _masterGain.gain.value = _volume;
    _masterGain.connect(_ctx.destination);
  } catch (e) {
    console.error("AudioContext oluşturulamadı:", e);
    return null;
  }
  return _ctx;
}

export function unlockAudio() {
  if (_unlocked) return;
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch((e) => console.warn("resume hatası:", e));
  }
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    g.gain.value = 0;
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.001);
    _unlocked = true;
  } catch (e) {
    console.warn("unlockAudio hatası:", e);
  }
}

export function setSoundVolume(v: number) {
  _volume = Math.max(0, Math.min(1, v));
  if (_masterGain) _masterGain.gain.value = _volume;
}

// ---------- SES EFEKTLERİ (kısa tonlar) ----------

function tone(opts: {
  freq: number;
  duration: number;
  type?: OscillatorType;
  delay?: number;
  level?: number;
  freqEnd?: number;
  attack?: number;
}) {
  const ctx = getCtx();
  if (!ctx || !_masterGain) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  const t0 = ctx.currentTime + (opts.delay || 0);
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = opts.type || "sine";
  osc.frequency.setValueAtTime(opts.freq, t0);
  if (opts.freqEnd != null) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(0.01, opts.freqEnd),
      t0 + opts.duration
    );
  }
  const level = (opts.level ?? 1) * _volume;
  const atk = opts.attack ?? 0.01;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(level, t0 + atk);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.duration);
  osc.connect(g);
  g.connect(_masterGain);
  osc.start(t0);
  osc.stop(t0 + opts.duration + 0.02);
}

function noiseBurst(opts: {
  duration: number;
  delay?: number;
  level?: number;
  type?: "white" | "pink";
  highpass?: number;
  lowpass?: number;
  bandpass?: number;
  Q?: number;
  attack?: number;
}) {
  const ctx = getCtx();
  if (!ctx || !_masterGain) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  const t0 = ctx.currentTime + (opts.delay || 0);
  const len = Math.max(1, Math.floor(ctx.sampleRate * opts.duration));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  if (opts.type === "pink") {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.5;
      b6 = w * 0.115926;
    }
  } else {
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const g = ctx.createGain();
  const level = (opts.level ?? 1) * _volume;
  const atk = opts.attack ?? 0.005;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(level, t0 + atk);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.duration);
  let last: AudioNode = src;
  if (opts.highpass) {
    const f = ctx.createBiquadFilter();
    f.type = "highpass";
    f.frequency.value = opts.highpass;
    last.connect(f);
    last = f;
  }
  if (opts.lowpass) {
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = opts.lowpass;
    last.connect(f);
    last = f;
  }
  if (opts.bandpass) {
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = opts.bandpass;
    f.Q.value = opts.Q ?? 1;
    last.connect(f);
    last = f;
  }
  last.connect(g);
  g.connect(_masterGain);
  src.start(t0);
}

export const Sound = {
  click() { tone({ freq: 880, duration: 0.06, type: "square", level: 0.4 }); },
  success() {
    tone({ freq: 523.25, duration: 0.12, type: "sine", delay: 0,    level: 0.5 });
    tone({ freq: 659.25, duration: 0.12, type: "sine", delay: 0.1,  level: 0.5 });
    tone({ freq: 783.99, duration: 0.22, type: "sine", delay: 0.2,  level: 0.5 });
  },
  achievement() {
    tone({ freq: 523.25,  duration: 0.1, type: "triangle", delay: 0,    level: 0.6 });
    tone({ freq: 659.25,  duration: 0.1, type: "triangle", delay: 0.08, level: 0.6 });
    tone({ freq: 783.99,  duration: 0.1, type: "triangle", delay: 0.16, level: 0.6 });
    tone({ freq: 1046.5,  duration: 0.3, type: "triangle", delay: 0.24, level: 0.6 });
  },
  finish() {
    tone({ freq: 660, duration: 0.3, type: "sine", delay: 0,   level: 0.6 });
    tone({ freq: 660, duration: 0.3, type: "sine", delay: 0.4, level: 0.6 });
    tone({ freq: 880, duration: 0.5, type: "sine", delay: 0.8, level: 0.6 });
  },
  tick() { tone({ freq: 1200, duration: 0.03, type: "square", level: 0.3 }); },
  break() {
    tone({ freq: 440, duration: 0.2, type: "sine", delay: 0,    level: 0.5 });
    tone({ freq: 330, duration: 0.3, type: "sine", delay: 0.15, level: 0.5 });
  },
  error() {
    tone({ freq: 220, duration: 0.15, type: "sawtooth", delay: 0,    level: 0.5 });
    tone({ freq: 180, duration: 0.2,  type: "sawtooth", delay: 0.12, level: 0.5 });
  },
};

// ---------- ORTAM SESLERİ (prosedürel, sürekli) ----------

export type AmbientId = "rain" | "forest" | "cafe" | "waves" | "whitenoise" | "fire";

let _ambientNodes: { stop: () => void } | null = null;

// --- Doğru brown noise (DC klempli) ---
function makeBrownBuffer(ctx: AudioContext) {
  const length = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const w = Math.random() * 2 - 1;
    last = (last + 0.02 * w);
    if (last > 1) last = 1;
    if (last < -1) last = -1;
    data[i] = last;
  }
  return buffer;
}

function makePinkBuffer(ctx: AudioContext) {
  const length = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.5;
    b6 = w * 0.115926;
  }
  return buffer;
}

function makeWhiteBuffer(ctx: AudioContext) {
  const length = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function loopedSource(ctx: AudioContext, buffer: AudioBuffer) {
  const s = ctx.createBufferSource();
  s.buffer = buffer;
  s.loop = true;
  s.start();
  return s;
}

// --------- AMBİENT BAŞLAT ----------

function startAmbient(id: AmbientId, volume: number): { stop: () => void } {
  const ctx = getCtx();
  if (!ctx || !_masterGain) {
    console.warn("startAmbient: ctx yok");
    return { stop: () => {} };
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});

  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.5);
  master.connect(_masterGain);

  const cleanupFns: Array<() => void> = [];
  let stopped = false;

  const sched = (fn: () => void, ms: number) => {
    if (stopped) return;
    const id = window.setTimeout(() => {
      if (stopped) return;
      try { fn(); } catch (e) { console.warn("ambient timer hatası:", e); }
    }, ms);
    cleanupFns.push(() => window.clearTimeout(id));
  };

  // Her ses seviyesi ambient master ile çarpılır
  const v = (lvl: number) => lvl; // 0..1

  // ----- RAIN -----
  if (id === "rain") {
    const src = loopedSource(ctx, makeWhiteBuffer(ctx));
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1500;
    const g = ctx.createGain();
    g.gain.value = v(0.55);
    src.connect(lp); lp.connect(g); g.connect(master);
    cleanupFns.push(() => { try { src.stop(); } catch {} });
  }

  // ----- FOREST -----
  if (id === "forest") {
    // 1) Rüzgar tabanı: brown + lowpass + LFO
    const wind = loopedSource(ctx, makeBrownBuffer(ctx));
    const windLp = ctx.createBiquadFilter();
    windLp.type = "lowpass";
    windLp.frequency.value = 400;
    const windG = ctx.createGain();
    windG.gain.value = v(0.6);
    wind.connect(windLp); windLp.connect(windG); windG.connect(master);
    const windLfo = ctx.createOscillator();
    const windLfoG = ctx.createGain();
    windLfo.frequency.value = 0.13;
    windLfoG.gain.value = 0.35;
    windLfo.connect(windLfoG); windLfoG.connect(windG.gain);
    windLfo.start();
    cleanupFns.push(() => { try { wind.stop(); } catch {} });
    cleanupFns.push(() => { try { windLfo.stop(); } catch {} });

    // 2) Yaprak hışırtısı: white + bandpass 4kHz
    const rustle = loopedSource(ctx, makeWhiteBuffer(ctx));
    const rustleBp = ctx.createBiquadFilter();
    rustleBp.type = "bandpass";
    rustleBp.frequency.value = 4500;
    rustleBp.Q.value = 1.2;
    const rustleG = ctx.createGain();
    rustleG.gain.value = v(0.18);
    rustle.connect(rustleBp); rustleBp.connect(rustleG); rustleG.connect(master);
    cleanupFns.push(() => { try { rustle.stop(); } catch {} });

    // 3) Kuş warble: sine + frekans kayması
    const birdWarble = () => {
      if (stopped) return;
      tone({
        freq: 2400 + Math.random() * 1600,
        freqEnd: (2400 + Math.random() * 1600) * (0.5 + Math.random() * 0.6),
        duration: 0.25 + Math.random() * 0.15,
        type: "sine",
        level: 0.35,
      });
      sched(birdWarble, 1500 + Math.random() * 3500);
    };

    // 4) Kuş chirp: kısa yüksek triangle
    const birdChirp = () => {
      if (stopped) return;
      tone({
        freq: 3000 + Math.random() * 1500,
        duration: 0.08 + Math.random() * 0.05,
        type: "triangle",
        level: 0.25,
      });
      sched(birdChirp, 2500 + Math.random() * 4500);
    };

    // 5) Cırcır böceği: pulsed high freq
    const cricket = () => {
      if (stopped) return;
      noiseBurst({
        duration: 0.04,
        level: 0.4,
        bandpass: 4500,
        Q: 5,
      });
      sched(() => {
        if (stopped) return;
        noiseBurst({ duration: 0.04, level: 0.4, bandpass: 4500, Q: 5 });
      }, 90);
      sched(() => {
        if (stopped) return;
        noiseBurst({ duration: 0.04, level: 0.4, bandpass: 4500, Q: 5 });
      }, 180);
      sched(cricket, 1500 + Math.random() * 2500);
    };

    sched(birdWarble, 500);
    sched(birdChirp, 2200);
    sched(cricket, 3500);
  }

  // ----- CAFE -----
  if (id === "cafe") {
    // 1) Konuşma mırıltısı: brown + bandpass 350Hz
    const murmur = loopedSource(ctx, makeBrownBuffer(ctx));
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 400;
    bp.Q.value = 0.5;
    const mG = ctx.createGain();
    mG.gain.value = v(0.7);
    murmur.connect(bp); bp.connect(mG); mG.connect(master);
    cleanupFns.push(() => { try { murmur.stop(); } catch {} });

    // 2) Yüksek frekans: pink + lowpass 1.8kHz
    const high = loopedSource(ctx, makePinkBuffer(ctx));
    const hLp = ctx.createBiquadFilter();
    hLp.type = "lowpass";
    hLp.frequency.value = 1800;
    const hG = ctx.createGain();
    hG.gain.value = v(0.3);
    high.connect(hLp); hLp.connect(hG); hG.connect(master);
    cleanupFns.push(() => { try { high.stop(); } catch {} });

    // 3) Bardak clink: 3 harmonik
    const clink = () => {
      if (stopped) return;
      const base = 1200 + Math.random() * 1800;
      tone({ freq: base,        duration: 0.55, type: "sine",     level: 0.4 });
      tone({ freq: base * 2.7,  duration: 0.45, type: "triangle", level: 0.18 });
      tone({ freq: base * 4.2,  duration: 0.35, type: "triangle", level: 0.08 });
      sched(clink, 2500 + Math.random() * 6000);
    };

    // 4) Kaşık
    const spoon = () => {
      if (stopped) return;
      tone({ freq: 2400 + Math.random() * 1200, duration: 0.18, type: "triangle", level: 0.25 });
      sched(spoon, 8000 + Math.random() * 12000);
    };

    // 5) Espresso makinesi: uzun hiss burst
    const espresso = () => {
      if (stopped) return;
      noiseBurst({ duration: 0.8, type: "white", level: 0.35, bandpass: 3500, Q: 1.5, attack: 0.05 });
      sched(espresso, 18000 + Math.random() * 20000);
    };

    // 6) Uzak tabak
    const clatter = () => {
      if (stopped) return;
      tone({ freq: 800 + Math.random() * 400, duration: 0.07, type: "square", level: 0.1 });
      sched(clatter, 5000 + Math.random() * 8000);
    };

    sched(clink, 1500);
    sched(spoon, 5000);
    sched(espresso, 8000);
    sched(clatter, 4000);
  }

  // ----- WAVES -----
  if (id === "waves") {
    // 1) Base: brown + lowpass 800Hz, iki LFO ile modüle
    const base = loopedSource(ctx, makeBrownBuffer(ctx));
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 800;
    const baseG = ctx.createGain();
    baseG.gain.value = v(0.8);
    base.connect(lp); lp.connect(baseG); baseG.connect(master);
    cleanupFns.push(() => { try { base.stop(); } catch {} });

    // iki LFO (farklı hızlarda)
    const lfo1 = ctx.createOscillator();
    const lfo1G = ctx.createGain();
    lfo1.frequency.value = 0.11;
    lfo1G.gain.value = 0.5;
    lfo1.connect(lfo1G); lfo1G.connect(baseG.gain);
    lfo1.start();
    cleanupFns.push(() => { try { lfo1.stop(); } catch {} });

    const lfo2 = ctx.createOscillator();
    const lfo2G = ctx.createGain();
    lfo2.frequency.value = 0.18;
    lfo2G.gain.value = 0.25;
    lfo2.connect(lfo2G); lfo2G.connect(baseG.gain);
    lfo2.start();
    cleanupFns.push(() => { try { lfo2.stop(); } catch {} });

    // 2) Foam sizzle: white + highpass 2.5kHz, LFO ile peak senkron
    const foam = loopedSource(ctx, makeWhiteBuffer(ctx));
    const foamHp = ctx.createBiquadFilter();
    foamHp.type = "highpass";
    foamHp.frequency.value = 2500;
    const foamG = ctx.createGain();
    foamG.gain.value = v(0.25);
    foam.connect(foamHp); foamHp.connect(foamG); foamG.connect(master);
    cleanupFns.push(() => { try { foam.stop(); } catch {} });

    const foamLfo = ctx.createOscillator();
    const foamLfoG = ctx.createGain();
    foamLfo.frequency.value = 0.11;
    foamLfoG.gain.value = 0.15;
    foamLfo.connect(foamLfoG); foamLfoG.connect(foamG.gain);
    foamLfo.start();
    cleanupFns.push(() => { try { foamLfo.stop(); } catch {} });

    // 3) Wave crash: periyodik noise burst
    const crash = () => {
      if (stopped) return;
      noiseBurst({ duration: 1.5, type: "white", level: 0.45, lowpass: 1200, attack: 0.02 });
      sched(crash, 5000 + Math.random() * 5000);
    };
    sched(crash, 3000);
  }

  // ----- WHITENOISE -----
  if (id === "whitenoise") {
    const src = loopedSource(ctx, makeWhiteBuffer(ctx));
    const g = ctx.createGain();
    g.gain.value = v(0.4);
    src.connect(g); g.connect(master);
    cleanupFns.push(() => { try { src.stop(); } catch {} });
  }

  // ----- FIRE -----
  if (id === "fire") {
    // 1) Odun çıtırdaması tabanı: brown + lowpass 400Hz
    const rumble = loopedSource(ctx, makeBrownBuffer(ctx));
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 400;
    const rG = ctx.createGain();
    rG.gain.value = v(0.7);
    rumble.connect(lp); lp.connect(rG); rG.connect(master);
    cleanupFns.push(() => { try { rumble.stop(); } catch {} });

    // 2) Alev hışırtısı: pink + bandpass 1kHz
    const hiss = loopedSource(ctx, makePinkBuffer(ctx));
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1000;
    bp.Q.value = 0.8;
    const hG = ctx.createGain();
    hG.gain.value = v(0.35);
    hiss.connect(bp); bp.connect(hG); hG.connect(master);
    cleanupFns.push(() => { try { hiss.stop(); } catch {} });

    // 3) Crackle: kısa noise burst (sık)
    const crackle = () => {
      if (stopped) return;
      noiseBurst({
        duration: 0.04 + Math.random() * 0.08,
        type: "white",
        level: 0.4 + Math.random() * 0.2,
        highpass: 1500,
        attack: 0.002,
      });
      sched(crackle, 100 + Math.random() * 700);
    };

    // 4) Wood pop: thump + noise burst
    const pop = () => {
      if (stopped) return;
      tone({ freq: 120, freqEnd: 40, duration: 0.2, type: "sine", level: 0.5, attack: 0.005 });
      noiseBurst({ duration: 0.2, type: "white", level: 0.4, highpass: 800, attack: 0.005 });
      sched(pop, 4000 + Math.random() * 6000);
    };

    // 5) Whistling: bandpass + LFO
    const whistle = () => {
      if (stopped) return;
      const dur = 1 + Math.random();
      const t0 = ctx.currentTime;
      const noiseBuf = makeWhiteBuffer(ctx);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      const baseF = 1800 + Math.random() * 1000;
      bp.frequency.value = baseF;
      bp.Q.value = 8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.25, t0 + 0.1);
      g.gain.setValueAtTime(0.25, t0 + dur - 0.1);
      g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      lfo.frequency.value = 3 + Math.random() * 2;
      lfoG.gain.value = baseF * 0.15;
      lfo.connect(lfoG); lfoG.connect(bp.frequency);
      src.connect(bp); bp.connect(g); g.connect(master);
      lfo.start();
      src.start();
      lfo.stop(t0 + dur);
      src.stop(t0 + dur);
      sched(whistle, 5000 + Math.random() * 8000);
    };

    // 6) Wood settle: uzun düşük rumble
    const settle = () => {
      if (stopped) return;
      tone({ freq: 60, freqEnd: 30, duration: 1.5, type: "triangle", level: 0.45, attack: 0.05 });
      sched(settle, 8000 + Math.random() * 10000);
    };

    // 7) Sparks: yüksek frekans sweep
    const spark = () => {
      if (stopped) return;
      tone({
        freq: 3500 + Math.random() * 1500,
        freqEnd: 1500,
        duration: 0.15,
        type: "sawtooth",
        level: 0.18,
      });
      sched(spark, 600 + Math.random() * 2500);
    };

    sched(crackle, 200);
    sched(pop, 3000);
    sched(whistle, 6000);
    sched(settle, 10000);
    sched(spark, 1500);
  }

  return {
    stop() {
      stopped = true;
      try {
        const t = ctx.currentTime;
        master.gain.cancelScheduledValues(t);
        master.gain.setValueAtTime(master.gain.value, t);
        master.gain.linearRampToValueAtTime(0, t + 0.3);
      } catch {}
      cleanupFns.forEach((fn) => { try { fn(); } catch {} });
      window.setTimeout(() => { try { master.disconnect(); } catch {} }, 400);
    },
  };
}

export function playAmbient(id: AmbientId | null, volume = 0.5) {
  if (_ambientNodes) {
    _ambientNodes.stop();
    _ambientNodes = null;
  }
  if (!id) return;
  unlockAudio();
  _ambientNodes = startAmbient(id, volume);
}

export function stopAmbient() {
  playAmbient(null);
}
