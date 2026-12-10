/**
 * Music engine.
 *
 * 1. If an authorized recording is placed in /public/audio/apsara-jaisi-ho.mp3
 *    (or .m4a / .wav), that exact file is played — no substitute.
 * 2. Otherwise the player runs an original, generated ambient score so the
 *    experience is never silent and never plays the wrong song.
 *
 * Both paths feed the same AnalyserNode, so the visualiser works either way.
 */

export type MusicMode = 'recording' | 'ambient';
export type EngineStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface MusicState {
  playing: boolean;
  mode: MusicMode;
  status: EngineStatus;
  current: number;
  duration: number;
  volume: number;
  level: number;
}

const CANDIDATES = ['/audio/apsara-jaisi-ho.mp3', '/audio/apsara-jaisi-ho.m4a', '/audio/apsara-jaisi-ho.wav', '/audio/song.mp3'];

const ease = (t: number) => t * t * (3 - 2 * t);

/** Shared live music level (0…1) that other visuals can read each frame. */
export const live = { level: 0, playing: false };

export class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private el: HTMLAudioElement | null = null;
  private spectrum: Uint8Array<ArrayBuffer> | null = null;
  private timer: number | null = null;
  private listeners = new Set<(s: MusicState) => void>();
  private raf = 0;
  private initPromise: Promise<void> | null = null;

  mode: MusicMode = 'ambient';
  status: EngineStatus = 'idle';
  playing = false;
  volume = 0.72;
  level = 0;

  // generated-score scheduling
  private nextChord = 0;
  private nextBell = 0;
  private chordIndex = 0;
  private ambientBus: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private startedAt = 0;
  private pausedElapsed = 0;

  async init() {
    if (this.ctx) return;
    if (this.initPromise) return this.initPromise;
    this.initPromise = this.doInit();
    return this.initPromise;
  }

  private async doInit() {
    this.status = 'loading';
    this.emit();
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.82;
    analyser.connect(master);

    this.master = master;
    this.analyser = analyser;
    this.spectrum = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));

    // reverb-ish space via feedback delay
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.42;
    const fb = ctx.createGain();
    fb.gain.value = 0.33;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 2400;
    delay.connect(damp);
    damp.connect(fb);
    fb.connect(delay);
    delay.connect(analyser);
    this.delayNode = delay;

    const ambientBus = ctx.createGain();
    ambientBus.gain.value = 0.0;
    ambientBus.connect(analyser);
    this.ambientBus = ambientBus;

    // Try the authorized recording first
    const found = await this.findRecording();
    if (found) {
      this.mode = 'recording';
      await this.setupElement(found);
    }
    this.status = 'ready';
    this.emit();
  }

  private async findRecording() {
    for (const url of CANDIDATES) {
      try {
        const res = await fetch(url, { method: 'HEAD' });
        if (res.ok) {
          const type = res.headers.get('content-type') || '';
          if (type.includes('text/html')) continue;
          return url;
        }
      } catch {
        /* try next */
      }
    }
    return null;
  }

  private async setupElement(url: string) {
    const ctx = this.ctx!;
    const el = new Audio();
    el.src = url;
    el.preload = 'metadata';
    el.crossOrigin = 'anonymous';
    el.loop = true;
    await new Promise<void>((resolve) => {
      const done = () => resolve();
      el.addEventListener('loadedmetadata', done, { once: true });
      el.addEventListener('error', done, { once: true });
      setTimeout(done, 2500);
    });
    el.volume = 1;
    const src = ctx.createMediaElementSource(el);
    src.connect(this.analyser!);
    this.el = el;
    el.addEventListener('timeupdate', () => this.emit());
    this.emit();
  }

  subscribe(fn: (s: MusicState) => void) {
    this.listeners.add(fn);
    fn(this.snapshot());
    return () => this.listeners.delete(fn);
  }

  snapshot(): MusicState {
    return {
      playing: this.playing,
      mode: this.mode,
      status: this.status,
      current: this.el?.currentTime ?? (this.playing ? (performance.now() - this.startedAt) / 1000 + this.pausedElapsed : this.pausedElapsed),
      duration: this.el && Number.isFinite(this.el.duration) ? this.el.duration : 0,
      volume: this.volume,
      level: this.level,
    };
  }

  private emit() {
    const s = this.snapshot();
    this.listeners.forEach((l) => l(s));
  }

  async play() {
    await this.init();
    const ctx = this.ctx!;
    if (ctx.state === 'suspended') await ctx.resume();
    this.playing = true;

    if (this.mode === 'recording' && this.el) {
      try {
        await this.el.play();
      } catch {
        this.playing = false;
      }
    } else {
      this.startAmbient();
    }
    this.master!.gain.cancelScheduledValues(ctx.currentTime);
    this.master!.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.6);
    this.ambientBus?.gain.setTargetAtTime(0.5, ctx.currentTime, 1.2);
    this.startMeter();
    this.emit();
  }

  pause() {
    this.playing = false;
    const ctx = this.ctx;
    if (this.el) this.el.pause();
    if (ctx && this.master) this.master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.35);
    this.pausedElapsed = this.snapshot().current;
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    cancelAnimationFrame(this.raf);
    this.level = 0;
    live.level = 0;
    live.playing = false;
    this.emit();
  }

  toggle() {
    return this.playing ? (this.pause(), Promise.resolve()) : this.play();
  }

  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.el) this.el.volume = this.volume;
    if (this.ctx && this.master && this.playing) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.12);
    }
    this.emit();
  }

  seek(ratio: number) {
    if (this.el && Number.isFinite(this.el.duration)) {
      this.el.currentTime = Math.max(0, Math.min(1, ratio)) * this.el.duration;
      this.emit();
    }
  }

  /** 32 smoothed frequency bands for the equaliser */
  bands(size = 32): number[] {
    if (!this.analyser || !this.spectrum) return new Array(size).fill(0);
    this.analyser.getByteFrequencyData(this.spectrum);
    const out: number[] = [];
    const usable = Math.floor(this.spectrum.length * 0.72);
    const step = usable / size;
    for (let i = 0; i < size; i++) {
      let sum = 0;
      const from = Math.floor(i * step);
      const to = Math.max(from + 1, Math.floor((i + 1) * step));
      for (let j = from; j < to; j++) sum += this.spectrum[j];
      const v = sum / (to - from) / 255;
      out.push(this.playing ? Math.pow(v, 0.85) : 0);
    }
    return out;
  }

  private startMeter() {
    const tick = () => {
      if (!this.playing) return;
      const b = this.bands(24);
      const avg = b.reduce((a, c) => a + c, 0) / b.length;
      this.level = this.level * 0.82 + avg * 0.18;
      live.level = this.level;
      live.playing = this.playing;
      this.raf = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------- generated score
  private startAmbient() {
    if (!this.ctx || this.timer !== null) return;
    const ctx = this.ctx;
    this.startedAt = performance.now();
    this.nextChord = ctx.currentTime + 0.1;
    this.nextBell = ctx.currentTime + 0.8;
    this.timer = window.setInterval(() => this.schedule(), 180);
    this.schedule();
  }

  private schedule() {
    const ctx = this.ctx;
    if (!ctx || !this.ambientBus) return;
    const ahead = ctx.currentTime + 0.6;

    const chords = [
      [146.83, 220.0, 277.18, 369.99], // Dmaj9-ish
      [123.47, 185.0, 246.94, 293.66], // Bm7
      [98.0, 146.83, 196.0, 246.94], // Gmaj7
      [110.0, 164.81, 220.0, 277.18], // A
    ];
    const scale = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1318.51];

    while (this.nextChord < ahead) {
      const chord = chords[this.chordIndex % chords.length];
      this.chordIndex++;
      chord.forEach((f, i) => this.pad(f * (i === 3 ? 1 : 1), this.nextChord, 8.6, 0.085 / (i + 1)));
      this.pad(chord[0] / 2, this.nextChord, 9.4, 0.1);
      this.nextChord += 8;
    }

    while (this.nextBell < ahead) {
      const f = scale[Math.floor(Math.random() * scale.length)];
      this.bell(f, this.nextBell, 0.055 + Math.random() * 0.04);
      if (Math.random() > 0.55) this.bell(f * 1.5, this.nextBell + 0.24, 0.028);
      this.nextBell += 1.5 + Math.random() * 1.8;
    }
  }

  private pad(freq: number, when: number, dur: number, gain: number) {
    const ctx = this.ctx!;
    const bus = this.ambientBus!;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    osc.detune.value = (Math.random() - 0.5) * 8;

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = freq;
    osc2.detune.value = 6;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900 + Math.random() * 500;
    filter.Q.value = 0.6;

    const g = ctx.createGain();
    g.gain.value = 0;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(gain, when + dur * 0.42);
    g.gain.linearRampToValueAtTime(0.0001, when + dur);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(g);
    g.connect(bus);
    if (this.delayNode) {
      const send = ctx.createGain();
      send.gain.value = 0.35;
      g.connect(send);
      send.connect(this.delayNode);
    }
    osc.start(when);
    osc2.start(when);
    osc.stop(when + dur + 0.1);
    osc2.stop(when + dur + 0.1);
  }

  private bell(freq: number, when: number, gain: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(gain, when + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 2.6);
    const pan = ctx.createStereoPanner();
    pan.pan.value = Math.random() * 1.2 - 0.6;
    osc.connect(g);
    g.connect(pan);
    pan.connect(this.ambientBus!);
    if (this.delayNode) {
      const send = ctx.createGain();
      send.gain.value = 0.45;
      g.connect(send);
      send.connect(this.delayNode);
    }
    osc.start(when);
    osc.stop(when + 2.8);
  }
}

let engine: MusicEngine | null = null;
export const getEngine = () => {
  if (!engine) engine = new MusicEngine();
  return engine;
};
export const smoothEase = ease;
