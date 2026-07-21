export interface EngineColors {
  primary: string;
  secondary: string;
  hot: string;
  error: string;
}

type SparkKind = "dot" | "line" | "cross" | "ember";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: SparkKind;
  drag: number;
  gravity: number;
  spin: number;
  angle: number;
}

interface Ring {
  x: number;
  y: number;
  r: number;
  vr: number;
  life: number;
  maxLife: number;
  width: number;
  color: string;
}

interface FloatText {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  text: string;
  size: number;
  color: string;
}

interface Beam {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  width: number;
  color: string;
}

interface Orbit {
  x: number;
  y: number;
  angle: number;
  radius: number;
  vr: number;
  va: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const TAU = Math.PI * 2;

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Full-viewport additive-blended Canvas 2D particle engine.
 * All effects (bursts, shockwaves, orbits, floating text, ambient embers)
 * live in flat arrays and are pruned in-place each frame.
 */
export class FXEngine {
  intensity = 1;
  overdrive = false;
  colors: EngineColors = {
    primary: "#22d3ee",
    secondary: "#e879f9",
    hot: "#fde047",
    error: "#f43f5e",
  };

  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private sparks: Spark[] = [];
  private rings: Ring[] = [];
  private texts: FloatText[] = [];
  private orbits: Orbit[] = [];
  private beams: Beam[] = [];
  private raf = 0;
  private last = 0;
  private dpr = 1;
  private emberClock = 0;
  private onResize = () => this.resize();

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D context unavailable");
    this.ctx = ctx;
    this.resize();
    window.addEventListener("resize", this.onResize);
    this.raf = requestAnimationFrame(this.tick);
  }

  destroy(): void {
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.onResize);
    this.sparks = [];
    this.rings = [];
    this.texts = [];
    this.orbits = [];
    this.beams = [];
  }

  resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(window.innerWidth * this.dpr);
    this.canvas.height = Math.floor(window.innerHeight * this.dpr);
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
  }

  /** Correct-key hit: radial sparks + line streaks + a small cross flare. */
  hitBurst(x: number, y: number, combo: number): void {
    const k = this.intensity;
    if (k <= 0) return;
    const heat = Math.min(combo / 25, 1);
    const count = Math.round((10 + heat * 14) * k);
    const palette = [this.colors.primary, this.colors.secondary, this.colors.hot];

    for (let i = 0; i < count; i++) {
      const angle = rand(0, TAU);
      const speed = rand(60, 280 + heat * 220) * (0.6 + k * 0.4);
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(0, 60),
        life: 0,
        maxLife: rand(0.35, 0.75),
        size: rand(1, 2.6 + heat * 1.6),
        color: palette[i % palette.length],
        kind: i % 4 === 0 ? "line" : "dot",
        drag: 0.9,
        gravity: 320,
        spin: 0,
        angle: 0,
      });
    }

    this.sparks.push({
      x,
      y,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0.22,
      size: 10 + heat * 12,
      color: this.colors.hot,
      kind: "cross",
      drag: 1,
      gravity: 0,
      spin: rand(-4, 4),
      angle: rand(0, TAU),
    });

    this.shockwave(x, y, {
      radius: (40 + heat * 60) * k,
      width: 2 + heat * 2,
      color: this.colors.primary,
    });

    if (combo > 0 && combo % 10 === 0) {
      this.orbitBloom(x, y, 6 + Math.round(heat * 6));
    }
  }

  /** Wrong-key hit: heavy red debris falling with gravity plus a red ring. */
  errorBurst(x: number, y: number): void {
    const k = this.intensity;
    if (k <= 0) return;
    const count = Math.round(16 * k);
    for (let i = 0; i < count; i++) {
      const angle = rand(-Math.PI, 0);
      const speed = rand(80, 260);
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: rand(0.4, 0.9),
        size: rand(1.5, 3.5),
        color: this.colors.error,
        kind: i % 3 === 0 ? "line" : "dot",
        drag: 0.92,
        gravity: 520,
        spin: 0,
        angle: 0,
      });
    }
    this.shockwave(x, y, { radius: 70 * k, width: 3, color: this.colors.error });
  }

  shockwave(
    x: number,
    y: number,
    opts: { radius: number; width: number; color: string },
  ): void {
    if (this.intensity <= 0) return;
    this.rings.push({
      x,
      y,
      r: 4,
      vr: opts.radius / 0.3,
      life: 0,
      maxLife: 0.3,
      width: opts.width,
      color: opts.color,
    });
  }

  /** Dots spiraling outward — used at combo milestones. */
  orbitBloom(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      this.orbits.push({
        x,
        y,
        angle: (TAU / count) * i,
        radius: 8,
        vr: rand(90, 150),
        va: rand(3, 6) * (i % 2 === 0 ? 1 : -1),
        life: 0,
        maxLife: rand(0.5, 0.8),
        size: rand(1.5, 3),
        color: i % 2 === 0 ? this.colors.secondary : this.colors.hot,
      });
    }
  }

  /** RAID: laser streak from (x1,y1) to (x2,y2) with a muzzle/impact spark. */
  beam(x1: number, y1: number, x2: number, y2: number, color: string, width = 3): void {
    if (this.intensity <= 0) return;
    this.beams.push({
      x1,
      y1,
      x2,
      y2,
      life: 0,
      maxLife: 0.14,
      width,
      color,
    });
    const count = Math.round(4 * this.intensity);
    for (let i = 0; i < count; i++) {
      const angle = rand(0, TAU);
      const speed = rand(40, 160);
      this.sparks.push({
        x: x2,
        y: y2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: rand(0.15, 0.35),
        size: rand(1, 2.2),
        color,
        kind: "dot",
        drag: 0.9,
        gravity: 0,
        spin: 0,
        angle: 0,
      });
    }
  }

  /** RAID: big X-shaped slash flare at the impact point. */
  slash(x: number, y: number, color: string, size = 46): void {
    if (this.intensity <= 0) return;
    for (const tilt of [Math.PI / 4, -Math.PI / 4]) {
      this.sparks.push({
        x,
        y,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 0.26,
        size,
        color,
        kind: "cross",
        drag: 1,
        gravity: 0,
        spin: rand(-1.5, 1.5),
        angle: tilt,
      });
    }
    this.shockwave(x, y, { radius: size * 2, width: 3, color });
  }

  /** RAID: multi-ring, multi-color detonation (enemy ship kill, game over). */
  explosion(x: number, y: number, scale = 1): void {
    const k = Math.max(this.intensity, 0.25) * scale;
    const palette = [
      this.colors.primary,
      this.colors.secondary,
      this.colors.hot,
      "#ffffff",
    ];
    const count = Math.round(46 * k);
    for (let i = 0; i < count; i++) {
      const angle = rand(0, TAU);
      const speed = rand(80, 520) * k;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: rand(0.4, 1.1),
        size: rand(1.5, 4),
        color: palette[i % palette.length],
        kind: i % 3 === 0 ? "line" : "dot",
        drag: 0.92,
        gravity: 260,
        spin: 0,
        angle: 0,
      });
    }
    this.shockwave(x, y, { radius: 180 * k, width: 5, color: this.colors.hot });
    window.setTimeout(() => {
      this.shockwave(x, y, {
        radius: 260 * k,
        width: 3,
        color: this.colors.secondary,
      });
    }, 90);
    this.orbitBloom(x, y, Math.round(10 * k));
  }

  floatText(x: number, y: number, text: string, color: string, size = 28): void {
    this.texts.push({
      x,
      y,
      vy: -70,
      life: 0,
      maxLife: 0.9,
      text,
      size,
      color,
    });
  }

  /** Sentence-complete celebration: staggered fireworks across the area. */
  celebrate(cx: number, cy: number, w: number): void {
    const k = Math.max(this.intensity, 0.3);
    const bursts = Math.round(6 * k) + 3;
    for (let b = 0; b < bursts; b++) {
      const bx = cx + rand(-w / 2, w / 2);
      const by = cy + rand(-80, 60);
      const delay = b * 70;
      window.setTimeout(() => {
        this.hitBurst(bx, by, 25);
        this.shockwave(bx, by, {
          radius: rand(80, 160) * k,
          width: 2.5,
          color: b % 2 === 0 ? this.colors.secondary : this.colors.primary,
        });
      }, delay);
    }
  }

  private tick = (t: number): void => {
    this.raf = requestAnimationFrame(this.tick);
    const dt = Math.min((t - this.last) / 1000 || 0.016, 0.05);
    this.last = t;

    const { ctx } = this;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.globalCompositeOperation = "lighter";

    if (this.overdrive && this.intensity > 0) {
      this.emberClock += dt;
      if (this.emberClock > 0.06 / this.intensity) {
        this.emberClock = 0;
        this.sparks.push({
          x: rand(0, window.innerWidth),
          y: window.innerHeight + 10,
          vx: rand(-20, 20),
          vy: rand(-140, -60),
          life: 0,
          maxLife: rand(1.2, 2.4),
          size: rand(1, 2.5),
          color: Math.random() > 0.5 ? this.colors.primary : this.colors.secondary,
          kind: "ember",
          drag: 1,
          gravity: -10,
          spin: 0,
          angle: 0,
        });
      }
    }

    this.drawBeams(dt);
    this.drawSparks(dt);
    this.drawRings(dt);
    this.drawOrbits(dt);
    this.drawTexts(dt);
  };

  private drawBeams(dt: number): void {
    const { ctx } = this;
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      b.life += dt;
      if (b.life >= b.maxLife) {
        this.beams.splice(i, 1);
        continue;
      }
      const a = 1 - b.life / b.maxLife;
      ctx.globalAlpha = a;
      ctx.strokeStyle = b.color;
      ctx.lineCap = "round";
      ctx.lineWidth = b.width * a + 0.5;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      ctx.lineWidth = Math.max(b.width * a * 0.4, 0.3);
      ctx.strokeStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }

  private drawSparks(dt: number): void {
    const { ctx } = this;
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const p = this.sparks[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.sparks.splice(i, 1);
        continue;
      }
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.angle += p.spin * dt;

      const a = 1 - p.life / p.maxLife;
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;

      if (p.kind === "dot" || p.kind === "ember") {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * a + 0.4, 0, TAU);
        ctx.fill();
      } else if (p.kind === "line") {
        ctx.lineWidth = Math.max(p.size * a, 0.5);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
        ctx.stroke();
      } else {
        // cross flare
        const s = p.size * (1 + p.life * 6);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.lineWidth = 2 * a;
        ctx.beginPath();
        ctx.moveTo(-s, 0);
        ctx.lineTo(s, 0);
        ctx.moveTo(0, -s);
        ctx.lineTo(0, s);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }

  private drawRings(dt: number): void {
    const { ctx } = this;
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life += dt;
      if (r.life >= r.maxLife) {
        this.rings.splice(i, 1);
        continue;
      }
      r.r += r.vr * dt;
      const a = 1 - r.life / r.maxLife;
      ctx.globalAlpha = a * 0.9;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.width * a + 0.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  private drawOrbits(dt: number): void {
    const { ctx } = this;
    for (let i = this.orbits.length - 1; i >= 0; i--) {
      const o = this.orbits[i];
      o.life += dt;
      if (o.life >= o.maxLife) {
        this.orbits.splice(i, 1);
        continue;
      }
      o.radius += o.vr * dt;
      o.angle += o.va * dt;
      const a = 1 - o.life / o.maxLife;
      const px = o.x + Math.cos(o.angle) * o.radius;
      const py = o.y + Math.sin(o.angle) * o.radius;
      ctx.globalAlpha = a;
      ctx.fillStyle = o.color;
      ctx.beginPath();
      ctx.arc(px, py, o.size * a + 0.4, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  private drawTexts(dt: number): void {
    const { ctx } = this;
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const ft = this.texts[i];
      ft.life += dt;
      if (ft.life >= ft.maxLife) {
        this.texts.splice(i, 1);
        continue;
      }
      ft.y += ft.vy * dt;
      ft.vy *= 0.96;
      const progress = ft.life / ft.maxLife;
      const a = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;
      const scale = 1 + progress * 0.25;
      ctx.globalAlpha = Math.max(a, 0);
      ctx.fillStyle = ft.color;
      ctx.font = `800 ${ft.size * scale}px 'Arial Black', system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.shadowColor = ft.color;
      ctx.shadowBlur = 18;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }
}
