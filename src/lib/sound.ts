// Basit ses efektleri yöneticisi (Web Audio API)
// Modern tarayıcılarda AudioContext kullanıcı etkileşiminden sonra resume() gerektirir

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
  startOffset = 0,
  level = 1.0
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
    const target = Math.max(0.0001, _volume * level);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(target, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.start(t);
    osc.stop(t + duration);
  } catch {}
}

export const Sound = {
  click() {
    playTone(880, 0.06, "square", 0, 0.4);
  },
  success() {
    playTone(523.25, 0.12, "sine", 0, 0.5);
    playTone(659.25, 0.12, "sine", 0.1, 0.5);
    playTone(783.99, 0.22, "sine", 0.2, 0.5);
  },
  achievement() {
    playTone(523.25, 0.1, "triangle", 0, 0.6);
    playTone(659.25, 0.1, "triangle", 0.08, 0.6);
    playTone(783.99, 0.1, "triangle", 0.16, 0.6);
    playTone(1046.5, 0.3, "triangle", 0.24, 0.6);
  },
  finish() {
    playTone(660, 0.3, "sine", 0, 0.6);
    playTone(660, 0.3, "sine", 0.4, 0.6);
    playTone(880, 0.5, "sine", 0.8, 0.6);
  },
  tick() {
    playTone(1200, 0.03, "square", 0, 0.3);
  },
  break() {
    playTone(440, 0.2, "sine", 0, 0.5);
    playTone(330, 0.3, "sine", 0.15, 0.5);
  },
  error() {
    playTone(220, 0.15, "sawtooth", 0, 0.5);
    playTone(180, 0.2, "sawtooth", 0.12, 0.5);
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
  let stopped = false;

  const scheduleNext = (fn: () => void, delay: number) => {
    if (stopped) return;
    const id = window.setTimeout(() => {
      if (stopped) return;
      try { fn(); } catch {}
    }, delay);
    cleanupFns.push(() => window.clearTimeout(id));
  };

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
      // Rüzgar tabanı: pink noise + lowpass + yavaş LFO
      const wind = startNoiseSource(ctx, "pink");
      const windLp = ctx.createBiquadFilter();
      windLp.type = "lowpass";
      windLp.frequency.value = 500;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.5;
      wind.connect(windLp);
      windLp.connect(windGain);
      windGain.connect(ambientGain);
      const windLfo = ctx.createOscillator();
      const windLfoG = ctx.createGain();
      windLfo.frequency.value = 0.12;
      windLfoG.gain.value = 0.25;
      windLfo.connect(windLfoG);
      windLfoG.connect(windGain.gain);
      windLfo.start();
      cleanupFns.push(() => { try { wind.stop(); } catch {} });
      cleanupFns.push(() => { try { windLfo.stop(); } catch {} });

      // Yaprak hışırtısı: white noise + bandpass yüksek frekans
      const rustle = startNoiseSource(ctx, "white");
      const rustleBp = ctx.createBiquadFilter();
      rustleBp.type = "bandpass";
      rustleBp.frequency.value = 4000;
      rustleBp.Q.value = 1.2;
      const rustleG = ctx.createGain();
      rustleG.gain.value = 0.06;
      rustle.connect(rustleBp);
      rustleBp.connect(rustleG);
      rustleG.connect(ambientGain);
      cleanupFns.push(() => { try { rustle.stop(); } catch {} });

      // Kuş warble (frekans kayma): sine + exponentialRamp
      const birdWarble = () => {
        if (stopped) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        const f0 = 2200 + Math.random() * 1800;
        osc.frequency.setValueAtTime(f0, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(f0 * (0.5 + Math.random() * 0.6), ctx.currentTime + 0.25);
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.2, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        osc.start(t);
        osc.stop(t + 0.32);
        scheduleNext(birdWarble, 800 + Math.random() * 3000);
      };

      // Kuş chirp (kısa, tek nota)
      const birdChirp = () => {
        if (stopped) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = 3000 + Math.random() * 1500;
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.18, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
        osc.start(t);
        osc.stop(t + 0.12);
        scheduleNext(birdChirp, 2000 + Math.random() * 5000);
      };

      // Cırcır böceği (yüksek frekans periyodik darbe)
      const cricket = () => {
        if (stopped) return;
        const burst = ctx.createBufferSource();
        const buf = ctx.createBuffer(1, ctx.sampleRate * 0.04, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.3));
        }
        burst.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 4500;
        bp.Q.value = 4;
        const g = ctx.createGain();
        g.gain.value = 0.12;
        burst.connect(bp);
        bp.connect(g);
        g.connect(ambientGain);
        burst.start();
        // 3 darbe peş peşe
        scheduleNext(() => {
          if (stopped) return;
          const b2 = ctx.createBufferSource();
          b2.buffer = buf;
          b2.connect(bp);
          b2.start();
        }, 90);
        scheduleNext(() => {
          if (stopped) return;
          const b3 = ctx.createBufferSource();
          b3.buffer = buf;
          b3.connect(bp);
          b3.start();
        }, 180);
        scheduleNext(cricket, 1500 + Math.random() * 2500);
      };

      scheduleNext(birdWarble, 600);
      scheduleNext(birdChirp, 2200);
      scheduleNext(cricket, 4000);
    } else if (id === "cafe") {
      // Konuşma mırıltısı: brown noise + bandpass 200-900Hz
      const murmur1 = startNoiseSource(ctx, "brown");
      const bp1 = ctx.createBiquadFilter();
      bp1.type = "bandpass";
      bp1.frequency.value = 350;
      bp1.Q.value = 0.5;
      const g1 = ctx.createGain();
      g1.gain.value = 0.4;
      murmur1.connect(bp1);
      bp1.connect(g1);
      g1.connect(ambientGain);
      cleanupFns.push(() => { try { murmur1.stop(); } catch {} });

      // Yüksek ses katmanı: pink noise + lowpass
      const murmur2 = startNoiseSource(ctx, "pink");
      const lp2 = ctx.createBiquadFilter();
      lp2.type = "lowpass";
      lp2.frequency.value = 1800;
      const g2 = ctx.createGain();
      g2.gain.value = 0.18;
      murmur2.connect(lp2);
      lp2.connect(g2);
      g2.connect(ambientGain);
      cleanupFns.push(() => { try { murmur2.stop(); } catch {} });

      // Bardak/tabak: çoklu harmonik + uzun decay
      const clink = () => {
        if (stopped) return;
        const baseFreq = 1200 + Math.random() * 1800;
        const harmonics = [1, 2.7, 4.2];
        const amps = [0.4, 0.18, 0.08];
        const t = ctx.currentTime;
        const masterG = ctx.createGain();
        masterG.gain.setValueAtTime(0, t);
        masterG.gain.linearRampToValueAtTime(0.35, t + 0.005);
        masterG.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
        masterG.connect(ambientGain);
        const oscs: OscillatorNode[] = [];
        harmonics.forEach((h, i) => {
          const osc = ctx.createOscillator();
          osc.type = i === 0 ? "sine" : "triangle";
          osc.frequency.value = baseFreq * h + (Math.random() - 0.5) * 50;
          const og = ctx.createGain();
          og.gain.value = amps[i];
          osc.connect(og);
          og.connect(masterG);
          osc.start(t);
          osc.stop(t + 0.7);
          oscs.push(osc);
        });
        scheduleNext(clink, 3000 + Math.random() * 7000);
      };

      // Kaşık: kısa triangle, metalik
      const spoon = () => {
        if (stopped) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = 2400 + Math.random() * 1200;
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.15, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        osc.start(t);
        osc.stop(t + 0.22);
        scheduleNext(spoon, 8000 + Math.random() * 15000);
      };

      // Espresso makinesi: white noise burst + bandpass, orta uzunlukta
      const espresso = () => {
        if (stopped) return;
        const burst = ctx.createBufferSource();
        const buf = ctx.createBuffer(1, ctx.sampleRate * 0.8, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          // Hissing: orta yüksek frekans ağırlıklı
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.7));
        }
        burst.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 3500;
        bp.Q.value = 1.5;
        const g = ctx.createGain();
        g.gain.value = 0.2;
        burst.connect(bp);
        bp.connect(g);
        g.connect(ambientGain);
        burst.start();
        scheduleNext(espresso, 18000 + Math.random() * 20000);
      };

      // Arka plan tabak takırtısı (uzak, düşük)
      const distantClatter = () => {
        if (stopped) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "square";
        osc.frequency.value = 800 + Math.random() * 400;
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.06, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
        osc.start(t);
        osc.stop(t + 0.09);
        scheduleNext(distantClatter, 5000 + Math.random() * 8000);
      };

      scheduleNext(clink, 1500);
      scheduleNext(spoon, 5000);
      scheduleNext(espresso, 8000);
      scheduleNext(distantClatter, 4000);
    } else if (id === "waves") {
      // Brown noise taban + lowpass
      const src = startNoiseSource(ctx, "brown");
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 800;
      const waveGain = ctx.createGain();
      waveGain.gain.value = 0;
      src.connect(lp);
      lp.connect(waveGain);
      waveGain.connect(ambientGain);
      cleanupFns.push(() => { try { src.stop(); } catch {} });

      // İki yavaş LFO (farklı hızlarda dalgalar için doğal varyasyon)
      const lfo1 = ctx.createOscillator();
      const lfo1G = ctx.createGain();
      lfo1.frequency.value = 0.11;
      lfo1G.gain.value = 0.6;
      lfo1.connect(lfo1G);
      lfo1G.connect(waveGain.gain);
      lfo1.start();
      cleanupFns.push(() => { try { lfo1.stop(); } catch {} });

      const lfo2 = ctx.createOscillator();
      const lfo2G = ctx.createGain();
      lfo2.frequency.value = 0.17;
      lfo2G.gain.value = 0.3;
      lfo2.connect(lfo2G);
      lfo2G.connect(waveGain.gain);
      lfo2.start();
      cleanupFns.push(() => { try { lfo2.stop(); } catch {} });

      // Foam sizzle (yüksek frekans köpük): sadece dalga peak'lerinde
      const foam = startNoiseSource(ctx, "white");
      const foamHp = ctx.createBiquadFilter();
      foamHp.type = "highpass";
      foamHp.frequency.value = 2500;
      const foamG = ctx.createGain();
      foamG.gain.value = 0;
      foam.connect(foamHp);
      foamHp.connect(foamG);
      foamG.connect(ambientGain);
      cleanupFns.push(() => { try { foam.stop(); } catch {} });

      // Foam LFO (dalga peak'leri ile senkronize)
      const foamLfo = ctx.createOscillator();
      const foamLfoG = ctx.createGain();
      foamLfo.frequency.value = 0.11;
      foamLfoG.gain.value = 0.08;
      const foamOffset = ctx.createConstantSource();
      foamOffset.offset.value = 0.05;
      foamOffset.connect(foamG.gain);
      foamOffset.start();
      foamLfo.connect(foamLfoG);
      foamLfoG.connect(foamG.gain);
      foamLfo.start();
      cleanupFns.push(() => { try { foamLfo.stop(); } catch {} });
      cleanupFns.push(() => { try { foamOffset.stop(); } catch {} });

      // Wave crash: ara sıra yüksek gürültü burst
      const crash = () => {
        if (stopped) return;
        const burst = ctx.createBufferSource();
        const buf = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          // Dalga çarpması: başta yüksek, sonra azalan
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.5);
        }
        burst.buffer = buf;
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 1200;
        const g = ctx.createGain();
        g.gain.value = 0.25;
        burst.connect(lp);
        lp.connect(g);
        g.connect(ambientGain);
        burst.start();
        scheduleNext(crash, 5000 + Math.random() * 5000);
      };
      scheduleNext(crash, 3000);
    } else if (id === "whitenoise") {
      const src = startNoiseSource(ctx, "white");
      const g = ctx.createGain();
      g.gain.value = 0.4;
      src.connect(g);
      g.connect(ambientGain);
      cleanupFns.push(() => { try { src.stop(); } catch {} });
    } else if (id === "fire") {
      // Odun çıtırdaması (sürekli taban): brown noise + lowpass
      const rumble = startNoiseSource(ctx, "brown");
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 350;
      const rumbleG = ctx.createGain();
      rumbleG.gain.value = 0.5;
      rumble.connect(lp);
      lp.connect(rumbleG);
      rumbleG.connect(ambientGain);
      cleanupFns.push(() => { try { rumble.stop(); } catch {} });

      // Alev hışırtısı: pink noise + bandpass 600-1500
      const hiss = startNoiseSource(ctx, "pink");
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1000;
      bp.Q.value = 0.8;
      const hissG = ctx.createGain();
      hissG.gain.value = 0.25;
      hiss.connect(bp);
      bp.connect(hissG);
      hissG.connect(ambientGain);
      cleanupFns.push(() => { try { hiss.stop(); } catch {} });

      // Loud crackle: white noise burst (kısa, ani)
      const crackle = () => {
        if (stopped) return;
        const burst = ctx.createBufferSource();
        const len = Math.floor(ctx.sampleRate * (0.04 + Math.random() * 0.08));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.3));
        }
        burst.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 1500;
        const g = ctx.createGain();
        g.gain.value = 0.3 + Math.random() * 0.2;
        burst.connect(hp);
        hp.connect(g);
        g.connect(ambientGain);
        burst.start();
        scheduleNext(crackle, 100 + Math.random() * 700);
      };

      // Wood pop (patlama): düşük frekans thump + noise burst
      const pop = () => {
        if (stopped) return;
        const t = ctx.currentTime;
        // thump
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(120, t);
        osc.frequency.exponentialRampToValueAtTime(40, t + 0.15);
        const og = ctx.createGain();
        og.gain.setValueAtTime(0, t);
        og.gain.linearRampToValueAtTime(0.4, t + 0.005);
        og.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        osc.connect(og);
        og.connect(ambientGain);
        osc.start(t);
        osc.stop(t + 0.22);
        // noise burst eşlik
        const burst = ctx.createBufferSource();
        const len = Math.floor(ctx.sampleRate * 0.2);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.25));
        }
        burst.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 800;
        const g = ctx.createGain();
        g.gain.value = 0.3;
        burst.connect(hp);
        hp.connect(g);
        g.connect(ambientGain);
        burst.start(t);
        scheduleNext(pop, 4000 + Math.random() * 6000);
      };

      // Whistling (hava akımı): bandpass + LFO
      const whistle = () => {
        if (stopped) return;
        const burst = ctx.createBufferSource();
        const len = Math.floor(ctx.sampleRate * (1 + Math.random()));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          d[i] = (Math.random() * 2 - 1);
        }
        burst.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        const baseF = 1800 + Math.random() * 1000;
        bp.frequency.value = baseF;
        bp.Q.value = 8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, ctx.currentTime);
        g.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.1);
        g.gain.setValueAtTime(0.15, ctx.currentTime + len / ctx.sampleRate - 0.1);
        g.gain.linearRampToValueAtTime(0, ctx.currentTime + len / ctx.sampleRate);
        // LFO ile frekans modülasyonu
        const lfo = ctx.createOscillator();
        const lfoG = ctx.createGain();
        lfo.frequency.value = 3 + Math.random() * 2;
        lfoG.gain.value = baseF * 0.15;
        lfo.connect(lfoG);
        lfoG.connect(bp.frequency);
        burst.connect(bp);
        bp.connect(g);
        g.connect(ambientGain);
        lfo.start();
        burst.start();
        burst.stop(ctx.currentTime + len / ctx.sampleRate);
        lfo.stop(ctx.currentTime + len / ctx.sampleRate);
        scheduleNext(whistle, 5000 + Math.random() * 8000);
      };

      // Wood settle (uzun düşük rumble, seyrek)
      const settle = () => {
        if (stopped) return;
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(60, t);
        osc.frequency.exponentialRampToValueAtTime(30, t + 1.2);
        const og = ctx.createGain();
        og.gain.setValueAtTime(0, t);
        og.gain.linearRampToValueAtTime(0.35, t + 0.05);
        og.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
        osc.connect(og);
        og.connect(ambientGain);
        osc.start(t);
        osc.stop(t + 1.6);
        scheduleNext(settle, 8000 + Math.random() * 10000);
      };

      // Sparks (yüksek frekanslı kısa patlamalar)
      const spark = () => {
        if (stopped) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(3500 + Math.random() * 1500, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.15);
        osc.connect(g);
        g.connect(ambientGain);
        const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.1, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        osc.start(t);
        osc.stop(t + 0.2);
        scheduleNext(spark, 600 + Math.random() * 2500);
      };

      scheduleNext(crackle, 200);
      scheduleNext(pop, 3000);
      scheduleNext(whistle, 6000);
      scheduleNext(settle, 10000);
      scheduleNext(spark, 1500);
    }
  };

  build();

  return {
    stop() {
      stopped = true;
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
