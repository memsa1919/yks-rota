// Basit ses efektleri yöneticisi (Web Audio API)
// Modern tarayıcılarda AudioContext kullanıcı etkileşiminden sonra resume() gerektirir

let _ctx: AudioContext | null = null;
let _masterGain: GainNode | null = null;
let _unlocked = false;
let _volume = 0.2;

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
  } catch {
    return null;
  }
  return _ctx;
}

export function unlockAudio() {
  if (_unlocked) return;
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  // iOS / bazı tarayıcılar için silent oscillator trick
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    g.gain.value = 0;
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.001);
    _unlocked = true;
  } catch {}
}

export function setSoundVolume(v: number) {
  _volume = Math.max(0, Math.min(1, v));
  if (_masterGain) _masterGain.gain.value = _volume;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  startOffset = 0
) {
  const ctx = getCtx();
  if (!ctx || !_masterGain) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(g);
    g.connect(_masterGain);
    const t = ctx.currentTime + startOffset;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(_volume, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.start(t);
    osc.stop(t + duration);
  } catch {}
}

export const Sound = {
  click() {
    playTone(880, 0.06, "square");
  },
  success() {
    // C5 - E5 - G5 (kısa zafer)
    playTone(523.25, 0.12, "sine", 0);
    playTone(659.25, 0.12, "sine", 0.1);
    playTone(783.99, 0.22, "sine", 0.2);
  },
  achievement() {
    // Farklı ton: yükselen arpej
    playTone(523.25, 0.1, "triangle", 0);
    playTone(659.25, 0.1, "triangle", 0.08);
    playTone(783.99, 0.1, "triangle", 0.16);
    playTone(1046.5, 0.3, "triangle", 0.24);
  },
  finish() {
    // Pomodoro bitti: 3 uzun bip
    playTone(660, 0.3, "sine", 0);
    playTone(660, 0.3, "sine", 0.4);
    playTone(880, 0.5, "sine", 0.8);
  },
  tick() {
    playTone(1200, 0.03, "square");
  },
  break() {
    playTone(440, 0.2, "sine");
    playTone(330, 0.3, "sine", 0.15);
  },
  error() {
    playTone(220, 0.15, "sawtooth");
    playTone(180, 0.2, "sawtooth", 0.12);
  },
};

// --- Ambient ses üretici (Web Audio API, prosedürel) ---
// Dosya gerektirmez, offline çalışır, küçük boyut

export type AmbientId = "rain" | "forest" | "cafe" | "waves" | "whitenoise" | "fire";

let _ambientNodes: { stop: () => void } | null = null;

function makeNoiseBuffer(ctx: AudioContext, type: "white" | "pink" | "brown") {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * 4;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  if (type === "white") {
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  } else if (type === "pink") {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
      b6 = w * 0.115926;
    }
  } else {
    let last = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      data[i] = (last + 0.02 * w) / 1.02;
      last = data[i] * 3.5;
    }
  }
  return buffer;
}

function startNoiseSource(ctx: AudioContext, type: "white" | "pink" | "brown") {
  const buffer = makeNoiseBuffer(ctx, type);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.start();
  return source;
}

function startAmbient(id: AmbientId, volume: number): { stop: () => void } {
  const ctx = getCtx();
  if (!ctx || !_masterGain) return { stop: () => {} };
  if (ctx.state === "suspended") ctx.resume().catch(() => {});

  const ambientGain = ctx.createGain();
  ambientGain.gain.value = 0;
  ambientGain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.6);
  ambientGain.connect(_masterGain);

  const cleanupFns: Array<() => void> = [];

  const build = () => {
    if (id === "rain") {
      const src = startNoiseSource(ctx, "white");
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1200;
      lp.Q.value = 0.7;
      src.connect(lp);
      lp.connect(ambientGain);
      cleanupFns.push(() => { try { src.stop(); } catch {} });
    } else if (id === "forest") {
      const src = startNoiseSource(ctx, "pink");
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 900;
      src.connect(lp);
      lp.connect(ambientGain);
      // kuş cıvıltıları
      const bird = () => {
        if (ctx.state === "closed") return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 1800 + Math.random() * 2000;
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.15, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        osc.start(t);
        osc.stop(t + 0.2);
        const next = 1500 + Math.random() * 4000;
        const id2 = window.setTimeout(bird, next);
        cleanupFns.push(() => window.clearTimeout(id2));
      };
      const id2 = window.setTimeout(bird, 1000);
      cleanupFns.push(() => window.clearTimeout(id2));
      cleanupFns.push(() => { try { src.stop(); } catch {} });
    } else if (id === "cafe") {
      const src = startNoiseSource(ctx, "brown");
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 500;
      bp.Q.value = 0.6;
      src.connect(bp);
      bp.connect(ambientGain);
      // tabak/bardak sesleri
      const clink = () => {
        if (ctx.state === "closed") return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = 1800 + Math.random() * 1200;
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.18, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
        osc.start(t);
        osc.stop(t + 0.16);
        const next = 4000 + Math.random() * 8000;
        const id2 = window.setTimeout(clink, next);
        cleanupFns.push(() => window.clearTimeout(id2));
      };
      const id2 = window.setTimeout(clink, 3000);
      cleanupFns.push(() => window.clearTimeout(id2));
      cleanupFns.push(() => { try { src.stop(); } catch {} });
    } else if (id === "waves") {
      const src = startNoiseSource(ctx, "brown");
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 600;
      // dalga efekti: gain LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.18;
      lfoGain.gain.value = volume * 0.4;
      lfo.connect(lfoGain);
      lfoGain.connect(ambientGain.gain);
      src.connect(lp);
      lp.connect(ambientGain);
      lfo.start();
      cleanupFns.push(() => { try { src.stop(); } catch {} });
      cleanupFns.push(() => { try { lfo.stop(); } catch {} });
    } else if (id === "whitenoise") {
      const src = startNoiseSource(ctx, "white");
      const g = ctx.createGain();
      g.gain.value = 0.4;
      src.connect(g);
      g.connect(ambientGain);
      cleanupFns.push(() => { try { src.stop(); } catch {} });
    } else if (id === "fire") {
      const src = startNoiseSource(ctx, "pink");
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 700;
      src.connect(lp);
      lp.connect(ambientGain);
      // çıtırdama
      const crackle = () => {
        if (ctx.state === "closed") return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "square";
        osc.frequency.value = 800 + Math.random() * 2500;
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.12, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
        osc.start(t);
        osc.stop(t + 0.09);
        const next = 300 + Math.random() * 1500;
        const id2 = window.setTimeout(crackle, next);
        cleanupFns.push(() => window.clearTimeout(id2));
      };
      const id2 = window.setTimeout(crackle, 800);
      cleanupFns.push(() => window.clearTimeout(id2));
      cleanupFns.push(() => { try { src.stop(); } catch {} });
    }
  };

  build();

  return {
    stop() {
      try {
        const t = ctx.currentTime;
        ambientGain.gain.cancelScheduledValues(t);
        ambientGain.gain.setValueAtTime(ambientGain.gain.value, t);
        ambientGain.gain.linearRampToValueAtTime(0, t + 0.3);
      } catch {}
      cleanupFns.forEach((fn) => {
        try { fn(); } catch {}
      });
      window.setTimeout(() => {
        try { ambientGain.disconnect(); } catch {}
      }, 400);
    },
  };
}

export function playAmbient(id: AmbientId | null, volume = 0.3) {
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
