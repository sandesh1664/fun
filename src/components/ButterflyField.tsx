import { useEffect, useRef } from 'react';
import { Butterfly, PALETTES, ParticleField, rand, type ButterflyPalette } from '../lib/butterfly';
import { live } from '../lib/audio';

export interface ButterflyFieldProps {
  /** number of butterflies; automatically scaled down on small screens */
  count?: number;
  sizeRange?: [number, number];
  /** 0 → free wandering, 1 → strong pull to focus */
  focusPull?: number;
  /** focus point in local canvas px; defaults to heading area */
  focus?: { x: number; y: number } | 'auto';
  speed?: number;
  interactive?: boolean;
  trails?: boolean;
  className?: string;
  palettes?: ButterflyPalette[];
  onButterflyClick?: (point: { x: number; y: number }) => void;
  opacity?: number;
  /** delay in ms before butterflies fade in */
  delay?: number;
  /** keep butterflies out of a central circle (radius as a fraction of the smaller side) */
  avoidCenter?: number;
  /** explicit circles (in canvas px) butterflies should avoid */
  avoidZones?: { x: number; y: number; r: number }[];
}

export default function ButterflyField({
  count = 7,
  sizeRange = [10, 20],
  focusPull = 0,
  focus = 'auto',
  speed = 1,
  interactive = false,
  trails = true,
  className = '',
  palettes = PALETTES,
  onButterflyClick,
  opacity = 1,
  delay = 300,
  avoidCenter,
  avoidZones,
}: ButterflyFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const clickRef = useRef(onButterflyClick);
  clickRef.current = onButterflyClick;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mobile = window.innerWidth < 720;
    const total = reduced ? Math.max(2, Math.round(count * 0.35)) : Math.round(count * (mobile ? 0.62 : 1));

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, active: false };
    const butterflies: Butterfly[] = [];
    const particles = new ParticleField();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sizeScale = Math.min(1, Math.max(0.62, w / 900));
    const zonesNow = () =>
      avoidZones?.length
        ? avoidZones
        : avoidCenter
          ? [{ x: w / 2, y: h * 0.46, r: Math.min(w, h) * avoidCenter }]
          : [];
    const insideZone = (x: number, y: number) =>
      zonesNow().some((z) => (x - z.x) ** 2 + (y - z.y) ** 2 < (z.r * 0.92) ** 2);

    const spawn = () => {
      const fx = focus === 'auto' ? w * 0.5 : focus.x;
      const fy = focus === 'auto' ? h * 0.45 : focus.y;
      while (butterflies.length < total) {
        let px = rand(0.1, 0.9) * w;
        let py = rand(0.15, 0.85) * h;
        for (let tries = 0; tries < 24 && insideZone(px, py); tries++) {
          px = rand(0.06, 0.94) * w;
          py = rand(0.08, 0.92) * h;
        }
        butterflies.push(
          new Butterfly({
            x: px,
            y: py,
            size: rand(sizeRange[0], sizeRange[1]) * sizeScale,
            palette: palettes[Math.floor(Math.random() * palettes.length)],
            bounds: { w, h },
            speed,
            focusPull,
            focus: focusPull > 0 ? { x: fx, y: fy } : undefined,
            trail: trails,
          })
        );
      }
      while (butterflies.length > total) butterflies.pop();
    };
    spawn();

    const onResize = () => {
      resize();
      spawn();
    };
    window.addEventListener('resize', onResize);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) visible = false;
      else visible = true;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.x > 0 && pointer.y > 0 && pointer.x < rect.width && pointer.y < rect.height;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onLeave, { passive: true });

    let start = performance.now() + delay;
    let last = performance.now();
    let clock = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dtRaw = (now - last) / 1000;
      last = now;
      if (!visible || now < start) return;
      const dt = Math.min(dtRaw, 0.05);
      // butterflies breathe a little faster with the music
      clock += dt * (1 + live.level * 0.9);

      const zones = avoidZones?.length
        ? avoidZones
        : avoidCenter
          ? [{ x: w / 2, y: h * 0.46, r: Math.min(w, h) * avoidCenter }]
          : undefined;
      if (zones) {
        for (const b of butterflies) b.avoid = zones;
      }

      ctx.clearRect(0, 0, w, h);
      for (const b of butterflies) {
        b.update(clock, dt, pointer);
        b.draw(ctx);
        if (b.trail && Math.random() > 0.72) {
          particles.items.push({
            x: b.x + rand(-3, 3),
            y: b.y + rand(-3, 3),
            vx: rand(-4, 4),
            vy: rand(-2, 6),
            life: 0,
            maxLife: 0.8 + Math.random(),
            size: 0.6 + Math.random() * 1.2,
            hue: '255,225,240',
            kind: 'dot',
            spin: 0,
            spinV: 0,
          });
        }
      }
      particles.update(dt);
      particles.draw(ctx);

      // keep particle count sane
      if (particles.items.length > 260) particles.items.splice(0, particles.items.length - 260);
    };
    raf = requestAnimationFrame(frame);

    const onClick = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      for (let i = butterflies.length - 1; i >= 0; i--) {
        if (butterflies[i].hitTest(x, y)) {
          particles.burst(butterflies[i].x, butterflies[i].y, 34);
          particles.petalBurst(butterflies[i].x, butterflies[i].y, 8);
          // scatter the butterfly and let the field respawn it
          butterflies.splice(i, 1);
          setTimeout(spawn, 900);
          clickRef.current?.({ x, y });
          break;
        }
      }
    };
    canvas.addEventListener('pointerdown', onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointerdown', onClick);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, sizeRange[0], sizeRange[1], focusPull, speed, interactive, trails, delay, avoidCenter, avoidZones]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${interactive ? '' : 'pointer-events-none'} ${className}`}
      style={{ opacity, touchAction: 'manipulation', cursor: interactive ? 'crosshair' : undefined }}
    />
  );
}
