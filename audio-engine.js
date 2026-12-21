// Shared dark atmospheric Web Audio engine for Room Zero (/ and /salas/)
// No synthetic arcade beeps — procedural convolution reverb, haunted draft wind,
// bowed low harmonic drone, occasional distant creaks/thuds, and per-room physical foley.

const PREF_KEY = 'camara-oculta:audio';

const ROOM_TONES = {
  anubis: 46.25,    // Deep F#1 tomb drone
  sanatorio: 41.2,  // Low E1 ward drone
  orbita: 51.91,    // Cold G#1 orbital hum
  refugio: 38.89,   // Heavy D#1 shelter rumble
  nitrato: 43.65,   // Warm F1 Berlin vault hum
  presion: 36.71,   // Abyssal D1 trench sub-drone
  kintsugi: 55.0,   // Resonant A1 temple hum
  requiem: 49.0,    // Monumental G1 cathedral organ bed
};

class CameraOcultaAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.dry = null;
    this.reverb = null;
    this.droneA = null;
    this.droneB = null;
    this.droneC = null;
    this.windFilter = null;
    this.whiteBuf = null;
    this.pinkBuf = null;
    this.brownBuf = null;
    this.enabled = typeof window !== 'undefined' ? this.wantsAutoResume() : true;
    this.initialized = false;
    this.currentRoomId = 'anubis';
    this.eerieTimer = null;
    this.suspendTimer = null;
    this.listeners = new Set();
    this.unlockBound = null;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.enabled);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) fn(this.enabled);
  }

  wantsAutoResume() {
    try {
      return window.localStorage.getItem(PREF_KEY) !== 'off';
    } catch {
      return true;
    }
  }

  savePref(on) {
    try {
      window.localStorage.setItem(PREF_KEY, on ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
  }

  init() {
    if (this.initialized) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;

    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Dark cathedral / concrete hall reverb impulse
    const convolver = ctx.createConvolver();
    convolver.buffer = this.makeImpulse(ctx, 2.6, 2.8);

    const dry = ctx.createGain();
    dry.gain.value = 0.78;
    dry.connect(master);

    const wet = ctx.createGain();
    wet.gain.value = 0.52;
    convolver.connect(wet);
    wet.connect(master);

    this.whiteBuf = this.makeWhite(ctx, 2.5);
    this.pinkBuf = this.makePink(ctx, 3.5);
    this.brownBuf = this.makeBrown(ctx, 4.0);

    // 1. Haunted draft / distant subterranean wind bed
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.brownBuf;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 160;
    windFilter.Q.value = 1.4;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.22;

    const windLfo = ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.value = 0.09;
    const windLfoDepth = ctx.createGain();
    windLfoDepth.gain.value = 68;
    windLfo.connect(windLfoDepth);
    windLfoDepth.connect(windFilter.frequency);
    windLfo.start();

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(convolver);
    windGain.connect(dry);
    windSrc.start();

    // 2. Tense bowed-glass / low cello harmonic drone (root + eerie detuned fifth + whispery minor 2nd)
    const baseHz = ROOM_TONES[this.currentRoomId] || 46.25;
    const droneBus = ctx.createGain();
    droneBus.gain.value = 0.14;
    const droneLp = ctx.createBiquadFilter();
    droneLp.type = 'lowpass';
    droneLp.frequency.value = 190;
    droneLp.Q.value = 1.8;
    droneBus.connect(droneLp);
    droneLp.connect(convolver);
    droneLp.connect(dry);

    const droneA = ctx.createOscillator();
    droneA.type = 'sawtooth';
    droneA.frequency.value = baseHz;
    const gA = ctx.createGain();
    gA.gain.value = 0.42;
    droneA.connect(gA);
    gA.connect(droneBus);

    const droneB = ctx.createOscillator();
    droneB.type = 'triangle';
    droneB.frequency.value = baseHz * 1.498; // slightly flattened ominous fifth
    const gB = ctx.createGain();
    gB.gain.value = 0.34;
    droneB.connect(gB);
    gB.connect(droneBus);

    const droneC = ctx.createOscillator();
    droneC.type = 'sine';
    droneC.frequency.value = baseHz * 2.118; // faint dissonant upper tension
    const gC = ctx.createGain();
    gC.gain.value = 0.085;
    droneC.connect(gC);
    gC.connect(droneBus);

    // Slow trembling amplitude breath
    const breathLfo = ctx.createOscillator();
    breathLfo.type = 'sine';
    breathLfo.frequency.value = 0.14;
    const breathDepth = ctx.createGain();
    breathDepth.gain.value = 0.035;
    breathLfo.connect(breathDepth);
    breathDepth.connect(droneBus.gain);
    breathLfo.start();

    droneA.start();
    droneB.start();
    droneC.start();

    this.ctx = ctx;
    this.master = master;
    this.dry = dry;
    this.reverb = convolver;
    this.droneA = droneA;
    this.droneB = droneB;
    this.droneC = droneC;
    this.windFilter = windFilter;
    this.initialized = true;
    return true;
  }

  makeWhite(ctx, sec) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  makePink(ctx, sec) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.065;
      b6 = w * 0.115926;
    }
    return buf;
  }

  makeBrown(ctx, sec) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      d[i] = (last + 0.02 * w) / 1.02;
      last = d[i];
      d[i] *= 2.4;
    }
    return buf;
  }

  makeImpulse(ctx, sec, decay) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * 0.44;
      }
    }
    return buf;
  }

  startEerieLoop() {
    this.stopEerieLoop();
    const schedule = () => {
      const waitMs = 6800 + Math.random() * 5200;
      this.eerieTimer = window.setTimeout(() => {
        if (this.enabled && this.ctx && this.ctx.state === 'running') {
          this.triggerDistantAtmosphere();
        }
        if (this.enabled) schedule();
      }, waitMs);
    };
    schedule();
  }

  stopEerieLoop() {
    if (this.eerieTimer) {
      window.clearTimeout(this.eerieTimer);
      this.eerieTimer = null;
    }
  }

  triggerDistantAtmosphere() {
    const r = Math.random();
    if (r < 0.42) {
      // Distant subterranean heartbeat thud
      this.thump(52, 26, 0.55, 0.14, 0);
      this.thump(46, 24, 0.62, 0.11, 0.34);
    } else if (r < 0.78) {
      // Cold metallic creak far down the corridor
      this.noiseBurst({ buffer: 'pink', freq: 580, endFreq: 210, q: 4.5, duration: 0.9, attack: 0.18, volume: 0.08, reverb: true });
    } else {
      // Faint wind gust rushing past keyhole
      this.noiseBurst({ buffer: 'brown', freq: 340, endFreq: 140, q: 2.2, duration: 1.8, attack: 0.5, volume: 0.11, reverb: true });
    }
  }

  ensureActive(roomId) {
    if (this.suspendTimer) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    if (!this.enabled) return false;
    if (roomId) this.currentRoomId = roomId;
    if (!this.init()) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().then(() => {
        if (this.enabled && this.ctx && this.ctx.state === 'running') {
          this.master.gain.setTargetAtTime(0.75, this.ctx.currentTime, 0.45);
          this.unbindUnlock();
        }
      }).catch(() => {});
    } else if (this.ctx.state === 'running') {
      this.unbindUnlock();
    }
    this.master.gain.setTargetAtTime(0.75, this.ctx.currentTime, 0.65);
    this.setRoom(this.currentRoomId);
    if (!this.eerieTimer) this.startEerieLoop();
    return true;
  }

  enable(roomId) {
    this.enabled = true;
    this.savePref(true);
    const ok = this.ensureActive(roomId);
    this.emit();
    return ok;
  }

  disable() {
    this.enabled = false;
    this.savePref(false);
    this.stopEerieLoop();
    this.unbindUnlock();
    if (this.suspendTimer) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.18);
      this.suspendTimer = window.setTimeout(() => {
        this.suspendTimer = null;
        if (!this.enabled && this.ctx && this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => {});
        }
      }, 350);
    }
    this.emit();
    return false;
  }

  bindUnlock() {
    if (typeof window === 'undefined' || this.unlockBound || !this.enabled) return;
    const unlock = (e) => {
      if (!this.enabled) {
        this.unbindUnlock();
        return;
      }
      // Allow explicit mute clicks / M key on the very first interaction without fighting toggle()
      if (e?.target?.closest?.('#audioToggleBtn')) return;
      if (e?.type === 'keydown' && !e.metaKey && !e.ctrlKey && !e.altKey && e.key?.toLowerCase() === 'm') return;
      this.ensureActive(this.currentRoomId);
      if (this.ctx && this.ctx.state === 'running') {
        this.unbindUnlock();
      }
    };
    this.unlockBound = unlock;
    window.addEventListener('pointerdown', unlock, { passive: true, capture: true });
    window.addEventListener('touchstart', unlock, { passive: true, capture: true });
    window.addEventListener('keydown', unlock, { passive: true, capture: true });
    window.addEventListener('click', unlock, { passive: true, capture: true });
  }

  unbindUnlock() {
    if (typeof window === 'undefined' || !this.unlockBound) return;
    const unlock = this.unlockBound;
    this.unlockBound = null;
    window.removeEventListener('pointerdown', unlock, { capture: true });
    window.removeEventListener('touchstart', unlock, { capture: true });
    window.removeEventListener('keydown', unlock, { capture: true });
    window.removeEventListener('click', unlock, { capture: true });
  }

  toggle(roomId) {
    return this.enabled ? this.disable() : this.enable(roomId);
  }

  setRoom(roomId) {
    this.currentRoomId = roomId;
    if (!this.ctx || !this.droneA || !this.droneB || !this.droneC) return;
    const hz = ROOM_TONES[roomId] || 46.25;
    const now = this.ctx.currentTime;
    this.droneA.frequency.setTargetAtTime(hz, now, 0.75);
    this.droneB.frequency.setTargetAtTime(hz * 1.498, now, 0.75);
    this.droneC.frequency.setTargetAtTime(hz * 2.118, now, 0.75);
  }

  noiseBurst({ buffer = 'pink', freq = 600, endFreq, type = 'bandpass', q = 1.6, duration = 0.2, attack = 0.008, volume = 0.1, reverb = true, delay = 0 }) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || !this.dry) return;
    const buf = buffer === 'white' ? this.whiteBuf : buffer === 'brown' ? this.brownBuf : this.pinkBuf;
    if (!buf) return;
    const start = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const offset = Math.random() * Math.max(0.2, buf.duration - duration - 0.1);
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, start);
    if (endFreq) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
    }
    filter.Q.value = q;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.dry);
    if (reverb && this.reverb) gain.connect(this.reverb);
    src.start(start, offset, duration + 0.06);
  }

  thump(freq, endFreq, duration, volume, delay = 0) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || !this.dry) return;
    const start = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(this.dry);
    if (this.reverb) gain.connect(this.reverb);
    osc.start(start);
    osc.stop(start + duration + 0.04);
  }

  // Distinct physical tactile foley per room when switching/selecting
  playRoomSelect(roomId) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    this.setRoom(roomId);
    if (roomId === 'anubis') {
      // Heavy sandstone block slide + deep chamber thud
      this.noiseBurst({ buffer: 'brown', freq: 240, endFreq: 110, type: 'lowpass', duration: 0.24, attack: 0.02, volume: 0.16 });
      this.thump(92, 42, 0.24, 0.11, 0.01);
    } else if (roomId === 'sanatorio') {
      // Crisp 1950s bakelite relay clunk + faint steel ring
      this.noiseBurst({ buffer: 'white', freq: 1900, endFreq: 820, q: 2.8, duration: 0.028, attack: 0.003, volume: 0.1 });
      this.thump(158, 66, 0.11, 0.09, 0.015);
    } else if (roomId === 'orbita') {
      // Pressurized aluminum latch click + tiny shortwave breath
      this.noiseBurst({ buffer: 'white', freq: 2600, endFreq: 1400, q: 2.2, duration: 0.032, attack: 0.004, volume: 0.08 });
      this.noiseBurst({ buffer: 'pink', freq: 1500, endFreq: 900, q: 1.5, duration: 0.14, attack: 0.015, volume: 0.045, delay: 0.02 });
    } else if (roomId === 'refugio') {
      // Damp wooden plank creak + heavy dull latch thud
      this.noiseBurst({ buffer: 'pink', freq: 440, endFreq: 190, q: 2.6, duration: 0.18, attack: 0.018, volume: 0.12 });
      this.thump(112, 48, 0.16, 0.1, 0.03);
    } else if (roomId === 'nitrato') {
      // Crisp 35mm camera shutter + warm film filter slide
      this.noiseBurst({ buffer: 'white', freq: 2400, endFreq: 950, q: 3.0, duration: 0.025, attack: 0.002, volume: 0.1 });
      this.noiseBurst({ buffer: 'pink', freq: 1150, endFreq: 640, q: 1.8, duration: 0.12, attack: 0.01, volume: 0.055, delay: 0.035 });
    } else if (roomId === 'presion') {
      // Deep abyssal hull groan + subtle distant sonar breath
      this.thump(78, 34, 0.34, 0.12, 0.01);
      this.noiseBurst({ buffer: 'brown', freq: 340, endFreq: 120, q: 2.4, duration: 0.28, attack: 0.03, volume: 0.09, delay: 0.04 });
    } else if (roomId === 'kintsugi') {
      // Soft ceramic tap + wooden shoji slide whisper
      this.noiseBurst({ buffer: 'white', freq: 3100, endFreq: 1800, q: 4.0, duration: 0.018, attack: 0.002, volume: 0.07 });
      this.noiseBurst({ buffer: 'pink', freq: 620, endFreq: 410, q: 1.6, duration: 0.18, attack: 0.02, volume: 0.055, delay: 0.025 });
    } else if (roomId === 'requiem') {
      // Heavy bronze sluice clunk + cathedral water wash
      this.thump(98, 46, 0.26, 0.12, 0.01);
      this.noiseBurst({ buffer: 'brown', freq: 520, endFreq: 210, q: 1.5, duration: 0.28, attack: 0.025, volume: 0.09, delay: 0.02 });
    }
  }

  // Heavy archival leather/parchment slide for opening dossiers or command palette
  playOpen() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    this.noiseBurst({ buffer: 'pink', freq: 860, endFreq: 1650, q: 1.3, duration: 0.12, attack: 0.016, volume: 0.075 });
    this.thump(120, 62, 0.09, 0.055, 0);
  }

  // Soft muted latch release for closing modals
  playClose() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    this.noiseBurst({ buffer: 'pink', freq: 1100, endFreq: 520, q: 1.4, duration: 0.08, attack: 0.008, volume: 0.05 });
  }

  // Ominous vault lock disengage + sub-bass boom when entering a room
  playLaunch() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    this.noiseBurst({ buffer: 'white', freq: 1850, endFreq: 680, q: 2.5, duration: 0.06, attack: 0.004, volume: 0.12 });
    this.noiseBurst({ buffer: 'brown', freq: 210, endFreq: 68, type: 'lowpass', duration: 0.85, attack: 0.04, volume: 0.22, delay: 0.03 });
    this.thump(68, 26, 0.9, 0.24, 0.03);
  }
}

export const audioEngine = new CameraOcultaAudio();

// Sound is ON by default across / and /salas/ unless the user explicitly mutes it.
// Attempt immediate start and fall back seamlessly to the first user gesture if the browser suspends AudioContext.
if (typeof window !== 'undefined') {
  if (audioEngine.enabled) {
    audioEngine.ensureActive(audioEngine.currentRoomId);
    audioEngine.bindUnlock();
  }
  const syncPref = () => {
    const wants = audioEngine.wantsAutoResume();
    if (wants && !audioEngine.enabled) {
      audioEngine.enabled = true;
      audioEngine.ensureActive(audioEngine.currentRoomId);
      audioEngine.bindUnlock();
      audioEngine.emit();
    } else if (!wants && audioEngine.enabled) {
      audioEngine.enabled = false;
      audioEngine.stopEerieLoop();
      audioEngine.unbindUnlock();
      if (audioEngine.suspendTimer) {
        window.clearTimeout(audioEngine.suspendTimer);
        audioEngine.suspendTimer = null;
      }
      if (audioEngine.ctx && audioEngine.master) {
        audioEngine.master.gain.setTargetAtTime(0, audioEngine.ctx.currentTime, 0.12);
        audioEngine.suspendTimer = window.setTimeout(() => {
          audioEngine.suspendTimer = null;
          if (!audioEngine.enabled && audioEngine.ctx && audioEngine.ctx.state === 'running') {
            audioEngine.ctx.suspend().catch(() => {});
          }
        }, 350);
      }
      audioEngine.emit();
    }
  };
  window.addEventListener('pageshow', syncPref);
  window.addEventListener('storage', (e) => {
    if (e.key === PREF_KEY) syncPref();
  });
}
