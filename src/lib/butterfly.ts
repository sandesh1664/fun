/**
 * A small, dependency-free butterfly engine for canvas 2D.
 * Hand-drawn bezier wings, natural flapping, wander paths,
 * soft glowing trails and pointer awareness.
 */

export type RGB = [number, number, number];

export interface ButterflyPalette {
  wing: [string, string];
  accent: string;
  glow: string;
}

export const PALETTES: ButterflyPalette[] = [
  { wing: ['#ffd9e6', '#e7b6f2'], accent: '#fff3c4', glow: 'rgba(255, 205, 230,' },
  { wing: ['#e7d2ff', '#b9a6ff'], accent: '#ffe6f5', glow: 'rgba(206, 186, 255,' },
  { wing: ['#ffe7c9', '#f4b7b0'], accent: '#fff6e0', glow: 'rgba(255, 224, 199,' },
  { wing: ['#f9d6ff', '#c9b6ff'], accent: '#fdf0ff', glow: 'rgba(240, 200, 255,' },
  { wing: ['#fff0f4', '#f3c3d5'], accent: '#ffe9b8', glow: 'rgba(255, 240, 246,' },
];

export interface ButterflyOptions {
  x: number;
  y: number;
  size: number;
  palette: ButterflyPalette;
  bounds: { w: number; h: number };
  speed?: number;
  /** 0 = pure wandering, 1 = strongly attracted to the focus point */
  focusPull?: number;
  focus?: { x: number; y: number };
  seed?: number;
  trail?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: string;
  kind: 'dot' | 'spark' | 'petal';
  spin: number;
  spinV: number;
}

const TAU = Math.PI * 2;

export class Butterfly {
  x: number;
  y: number;
  size: number;
  palette: ButterflyPalette;
  bounds: { w: number; h: number };
  angle = 0;
  speed: number;
  focusPull: number;
  focus?: { x: number; y: number };
  flap = Math.random() * TAU;
  flapSpeed = 0.16 + Math.random() * 0.12;
  phase: number;
  seed: number;
  trail: boolean;
  vx = 0;
  vy = 0;
  depth: number;
  alive = true;
  alpha = 0;
  fadeIn = true;
  avoid: { x: number; y: number; r: number }[] = [];

  constructor(o: ButterflyOptions) {
    this.x = o.x;
    this.y = o.y;
    this.size = o.size;
    this.palette = o.palette;
    this.bounds = o.bounds;
    this.speed = (o.speed ?? 1) * (0.32 + Math.random() * 0.4);
    this.focusPull = o.focusPull ?? 0;
    this.focus = o.focus;
    this.seed = o.seed ?? Math.random() * 1000;
    this.phase = Math.random() * TAU;
    this.trail = o.trail ?? true;
    this.depth = 0.55 + Math.random() * 0.75;
    this.angle = Math.random() * TAU;
  }

  update(t: number, dt: number, pointer: { x: number; y: number; active: boolean }) {
    const { w, h } = this.bounds;
    this.alpha = this.fadeIn ? Math.min(1, this.alpha + dt * 0.7) : Math.max(0, this.alpha - dt * 0.7);

    // wandering field built from layered sines — cheap, organic
    const s = this.seed;
    const nx = Math.sin(t * 0.21 + s) * 0.7 + Math.sin(t * 0.11 + s * 1.7) * 0.45;
    const ny = Math.cos(t * 0.17 + s * 0.6) * 0.55 + Math.cos(t * 0.09 + s * 2.1) * 0.35;

    let ax = nx * this.speed * 16;
    let ay = ny * this.speed * 13;

    if (this.focus && this.focusPull > 0) {
      const dx = this.focus.x - this.x;
      const dy = this.focus.y - this.y;
      const d = Math.hypot(dx, dy) || 1;
      const orbit = d > 10 ? 1 : -1;
      ax += (dx / d) * this.focusPull * 22 * orbit;
      ay += (dy / d) * this.focusPull * 22 * orbit;
      // tangential swirl so they circle instead of collapsing
      ax += (-dy / d) * this.focusPull * 26;
      ay += (dx / d) * this.focusPull * 26;
    }

    // keep-out zones (e.g. a portrait's face)
    for (const z of this.avoid) {
      const dx = this.x - z.x;
      const dy = this.y - z.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < z.r) {
        const f = (1 - d / z.r) * 150;
        ax += (dx / d) * f;
        ay += (dy / d) * f;
      }
    }

    // pointer: gentle repulsion, subtle
    if (pointer.active) {
      const dx = this.x - pointer.x;
      const dy = this.y - pointer.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 20000) {
        const d = Math.sqrt(d2) || 1;
        const f = (1 - d / 141) * 60;
        ax += (dx / d) * f;
        ay += (dy / d) * f;
      }
    }

    this.vx += (ax - this.vx) * Math.min(1, dt * 3.2);
    this.vy += (ay - this.vy) * Math.min(1, dt * 3.2);

    // soft bounds steering
    const pad = 40;
    if (this.x < pad) this.vx += (pad - this.x) * 0.9;
    if (this.x > w - pad) this.vx -= (this.x - (w - pad)) * 0.9;
    if (this.y < pad) this.vy += (pad - this.y) * 0.9;
    if (this.y > h - pad) this.vy -= (this.y - (h - pad)) * 0.9;

    this.x += this.vx * dt * this.depth;
    this.y += this.vy * dt * this.depth;

    const target = Math.atan2(this.vy, this.vx);
    this.angle += Math.atan2(Math.sin(target - this.angle), Math.cos(target - this.angle)) * Math.min(1, dt * 2.2);

    this.flap += dt * this.flapSpeed * (7 + Math.abs(this.vy) * 0.02);
    this.phase = t;
  }

  hitTest(px: number, py: number) {
    const r = this.size * 1.55;
    return (px - this.x) ** 2 + (py - this.y) ** 2 < r * r;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const s = this.size;
    const flap = 0.24 + Math.abs(Math.cos(this.flap)) * 0.76;
    const [c1, c2] = this.palette.wing;
    ctx.save();
    ctx.globalAlpha = this.alpha * 0.95;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle + Math.PI / 2);

    // soft aura
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 1.8);
    g.addColorStop(0, this.palette.glow + '0.2)');
    g.addColorStop(0.55, this.palette.glow + '0.05)');
    g.addColorStop(1, this.palette.glow + '0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, s * 1.8, 0, TAU);
    ctx.fill();
    ctx.restore();

    const wingGrad = (x2: number, y2: number) => {
      const lg = ctx.createLinearGradient(0, 0, x2, y2);
      lg.addColorStop(0, c2 + 'f7');
      lg.addColorStop(0.42, c1 + 'ee');
      lg.addColorStop(1, c1 + 'c4');
      return lg;
    };

    for (const dir of [1, -1]) {
      ctx.save();
      ctx.scale(dir * flap, 1);

      // ---- hindwing (behind)
      ctx.beginPath();
      ctx.moveTo(s * 0.05, s * 0.04);
      ctx.bezierCurveTo(s * 0.5, s * 0.14, s * 1.02, s * 0.5, s * 0.9, s * 0.9);
      ctx.bezierCurveTo(s * 0.82, s * 1.16, s * 0.58, s * 1.04, s * 0.44, s * 0.9);
      ctx.bezierCurveTo(s * 0.24, s * 0.7, s * 0.05, s * 0.34, s * 0.05, s * 0.04);
      ctx.fillStyle = wingGrad(s * 0.9, s * 0.9);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = Math.max(0.35, s * 0.018);
      ctx.stroke();

      // ---- forewing (front, leading edge sweeps up and out to a soft point)
      ctx.beginPath();
      ctx.moveTo(s * 0.05, -s * 0.1);
      ctx.bezierCurveTo(s * 0.3, -s * 0.78, s * 0.94, -s * 1.2, s * 1.5, -s * 1.02);
      ctx.bezierCurveTo(s * 1.4, -s * 0.52, s * 0.98, -s * 0.02, s * 0.56, s * 0.12);
      ctx.bezierCurveTo(s * 0.3, s * 0.2, s * 0.1, s * 0.1, s * 0.05, -s * 0.1);
      ctx.fillStyle = wingGrad(s * 1.5, -s * 0.95);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.32)';
      ctx.lineWidth = Math.max(0.35, s * 0.018);
      ctx.stroke();

      if (s > 8) {
        // veins
        ctx.strokeStyle = 'rgba(90,40,80,0.18)';
        ctx.lineWidth = Math.max(0.3, s * 0.016);
        ctx.beginPath();
        ctx.moveTo(s * 0.08, -s * 0.06);
        ctx.quadraticCurveTo(s * 0.62, -s * 0.6, s * 1.22, -s * 0.82);
        ctx.moveTo(s * 0.08, s * 0.02);
        ctx.quadraticCurveTo(s * 0.7, -s * 0.18, s * 1.02, s * 0.02);
        ctx.moveTo(s * 0.08, s * 0.1);
        ctx.quadraticCurveTo(s * 0.5, s * 0.45, s * 0.84, s * 0.9);
        ctx.stroke();

        // accents
        ctx.fillStyle = this.palette.accent + 'd0';
        ctx.beginPath();
        ctx.ellipse(s * 0.98, -s * 0.62, s * 0.11, s * 0.075, -0.45, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(s * 0.46, s * 0.6, s * 0.055, s * 0.04, 0.5, 0, TAU);
        ctx.fill();
        // wingtip shimmer
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = Math.max(0.3, s * 0.02);
        ctx.beginPath();
        ctx.arc(s * 1.12, -s * 0.78, s * 0.14, -2.2, -0.6);
        ctx.stroke();
      }
      ctx.restore();
    }

    // ---- body
    const bodyGrad = ctx.createLinearGradient(0, -s * 0.45, 0, s * 0.62);
    bodyGrad.addColorStop(0, 'rgba(66,32,64,0.92)');
    bodyGrad.addColorStop(1, 'rgba(38,18,44,0.92)');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0, s * 0.1, s * 0.085, s * 0.46, 0, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -s * 0.33, s * 0.1, 0, TAU);
    ctx.fill();

    // antennae
    ctx.strokeStyle = 'rgba(48,24,52,0.75)';
    ctx.lineWidth = Math.max(0.4, s * 0.022);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.36);
    ctx.quadraticCurveTo(-s * 0.18, -s * 0.72, -s * 0.34, -s * 0.82);
    ctx.moveTo(0, -s * 0.36);
    ctx.quadraticCurveTo(s * 0.18, -s * 0.72, s * 0.34, -s * 0.82);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,245,230,0.8)';
    if (s > 8) {
      ctx.beginPath();
      ctx.arc(-s * 0.34, -s * 0.82, Math.max(0.6, s * 0.03), 0, TAU);
      ctx.arc(s * 0.34, -s * 0.82, Math.max(0.6, s * 0.03), 0, TAU);
      ctx.fill();
    }

    ctx.restore();
  }
}

export class ParticleField {
  items: Particle[] = [];

  burst(x: number, y: number, count = 26, hue = '255,214,235') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const sp = 24 + Math.random() * 130;
      this.items.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 12,
        life: 0,
        maxLife: 0.9 + Math.random() * 1.5,
        size: 0.8 + Math.random() * 2.6,
        hue,
        kind: Math.random() > 0.55 ? 'spark' : 'dot',
        spin: Math.random() * TAU,
        spinV: (Math.random() - 0.5) * 4,
      });
    }
  }

  petalBurst(x: number, y: number, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const sp = 18 + Math.random() * 60;
      this.items.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0,
        maxLife: 2 + Math.random() * 1.6,
        size: 2 + Math.random() * 3.5,
        hue: '246,201,213',
        kind: 'petal',
        spin: Math.random() * TAU,
        spinV: (Math.random() - 0.5) * 3,
      });
    }
  }

  update(dt: number) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const p = this.items[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.items.splice(i, 1);
        continue;
      }
      p.vy += 14 * dt;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.spin += p.spinV * dt;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.items) {
      const k = 1 - p.life / p.maxLife;
      if (p.kind === 'petal') {
        ctx.globalAlpha = k * 0.7;
        ctx.fillStyle = `rgba(${p.hue},1)`;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.globalAlpha = k;
        const r = p.size * (p.kind === 'spark' ? 1.6 : 1);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        g.addColorStop(0, `rgba(${p.hue},0.95)`);
        g.addColorStop(0.45, `rgba(${p.hue},0.35)`);
        g.addColorStop(1, `rgba(${p.hue},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 3, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}

export const rand = (a: number, b: number) => a + Math.random() * (b - a);
