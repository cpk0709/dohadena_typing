/**
 * Web Audio synth for keystroke feedback. No external audio files —
 * every sound is generated from oscillators + noise at trigger time.
 * The AudioContext is created lazily on first user gesture (browser policy).
 *
 * Sound design notes (keep these properties when tuning):
 * - The keystroke is a layered "pluck + tick": a short sine pluck with a
 *   subtle upward chirp (water-droplet body), a quiet glassy overtone, and
 *   a band-passed noise tick (the tactile "relay click"). No raw beeps.
 * - Pitch cycles through a pentatonic scale instead of rising linearly with
 *   combo — every sequence stays musical, so long sessions never grate.
 * - Everything runs through a gentle compressor for a consistent, soft level.
 */
export class SoundEngine {
  enabled = true;

  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;

  /** C major pentatonic (C5 D5 E5 G5 A5) — any cycle order sounds consonant. */
  private static readonly PENTA = [523.25, 587.33, 659.25, 783.99, 880.0];

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.6;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 12;
      comp.ratio.value = 4;
      comp.attack.value = 0.002;
      comp.release.value = 0.12;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Keystroke: pentatonic pluck + glassy overtone + relay tick.
   * Overdrive (combo 25+) lifts the whole scale a perfect fifth.
   */
  hit(combo: number): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const scale = SoundEngine.PENTA;
    const lift = combo >= 25 ? 1.5 : 1;
    // ±0.4% random detune keeps repeats organic, like a real mechanism.
    const detune = 1 + (Math.random() - 0.5) * 0.008;
    const note = scale[combo % scale.length] * lift * detune;

    this.pluck(t, note, 0.2, 0.13, 0.03);
    this.pluck(t, note * 3, 0.035, 0.05, 0);
    this.tick(t, 4200, 0.07, 0.022);
  }

  /** Miss: muted low "donk" — clear but soft, never alarming. */
  miss(): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(82, t + 0.11);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.3, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.18);

    this.noiseBurst(t, 0.07, 280, 0.1);
  }

  /** Sentence complete: soft bell arpeggio (C E G C) with sparkle partials. */
  complete(): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const start = t + i * 0.08;
      this.pluck(start, freq, 0.16, 0.38, 0.02);
      this.pluck(start, freq * 2, 0.04, 0.2, 0);
    });
    this.tick(t, 5200, 0.05, 0.02);
  }

  /** RAID: soft zap per keystroke — filtered chirp + tick, easy on the ears. */
  laser(combo: number): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const base = 1000 + Math.min(combo, 30) * 18;

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 0.3, t + 0.08);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 3200;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.11, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.1);

    this.tick(t, 3800, 0.05, 0.018);
  }

  /** RAID: word-complete impact — sub-bass thump plus noise crack. */
  impact(crit: boolean): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(crit ? 220 : 160, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.22);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(crit ? 0.5 : 0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.28);
    this.noiseBurst(t, 0.12, 1600, crit ? 0.25 : 0.16);
    if (crit) {
      this.pluck(t + 0.02, 1046.5, 0.08, 0.2, 0.02);
    }
  }

  /** RAID: enemy ship destroyed — long noise boom + falling sub. */
  explosion(): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    this.noiseBurst(t, 0.6, 700, 0.4);
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(30, t + 0.55);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.62);
  }

  /** RAID: player takes damage. */
  hurt(): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(50, t + 0.25);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, t);
    filter.frequency.exponentialRampToValueAtTime(150, t + 0.25);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.3);
    this.noiseBurst(t, 0.15, 500, 0.2);
  }

  /** RAID: new wave fanfare — quick rising sweep. */
  wave(): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.exponentialRampToValueAtTime(1200, t + 0.3);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.25, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.4);
  }

  /** RAID: game over — slow descending minor line. */
  gameOver(): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const notes = [392, 311.1, 261.6, 196];
    notes.forEach((freq, i) => {
      const start = t + i * 0.22;
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, start);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1200;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.2, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.master!);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  }

  /**
   * Sine pluck with a subtle upward chirp — the "water droplet" body.
   * chirp = fraction the pitch starts below the target (0 disables).
   */
  private pluck(
    t: number,
    freq: number,
    vol: number,
    decay: number,
    chirp: number,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    if (chirp > 0) {
      osc.frequency.setValueAtTime(freq * (1 - chirp), t);
      osc.frequency.exponentialRampToValueAtTime(freq, t + 0.02);
    } else {
      osc.frequency.setValueAtTime(freq, t);
    }
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, t + decay);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + decay + 0.03);
  }

  /**
   * Band-passed noise micro-transient — the tactile "relay click" layer
   * that makes a soft tone feel like a physical mechanism.
   */
  private tick(t: number, freq: number, vol: number, dur: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const len = Math.max(Math.floor(ctx.sampleRate * dur), 1);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = 1.4;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(t);
  }

  /** Reusable filtered-noise burst (impacts, explosions). */
  private noiseBurst(
    t: number,
    dur: number,
    cutoff: number,
    vol: number,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(t);
  }
}
