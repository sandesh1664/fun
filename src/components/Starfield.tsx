import { useEffect, useRef } from 'react';

interface StarfieldProps {
  density?: number;
  className?: string;
  shooting?: boolean;
  hue?: 'violet' | 'gold';
}

/** Slow-breathing starfield with occasional shooting stars. */
export default function Starfield({ density = 0.00016, className = '', shooting = true, hue = 'violet' }: StarfieldProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;

    type Star = { x: number; y: number; r: number; base: number; tw: number; drift: number; col: string };
    let stars: Star[] = [];

    const palette =
      hue === 'gold'
        ? ['255,238,205', '255,224,214', '255,246,230', '236,214,255']
        : ['255,255,255', '214,206,255', '255,214,232', '240,230,255'];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(340, Math.max(60, Math.round(w * h * density)));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.25 + 0.25,
        base: Math.random() * 0.55 + 0.2,
        tw: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.06 + 0.01,
        col: palette[Math.floor(Math.random() * palette.length)],
      }));
    };
    build();

    const onResize = () => build();
    window.addEventListener('resize', onResize);

    const io = new IntersectionObserver((e) => (visible = e[0]?.isIntersecting ?? true), { threshold: 0 });
    io.observe(canvas);

    let shootingStar: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextShoot = performance.now() + 6000;

    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.06);
      last = now;
      if (!visible) return;

      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.tw += dt * (0.4 + s.drift);
        const a = s.base + Math.sin(s.tw) * 0.32;
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5);
        g.addColorStop(0, `rgba(${s.col},${Math.max(0, a)})`);
        g.addColorStop(0.4, `rgba(${s.col},${Math.max(0, a) * 0.28})`);
        g.addColorStop(1, `rgba(${s.col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (shooting && !reduced) {
        if (!shootingStar && now > nextShoot) {
          shootingStar = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.5, vx: 260 + Math.random() * 200, vy: 90 + Math.random() * 60, life: 0 };
        }
        if (shootingStar) {
          shootingStar.life += dt;
          shootingStar.x += shootingStar.vx * dt;
          shootingStar.y += shootingStar.vy * dt;
          const k = Math.max(0, 1 - shootingStar.life / 1.5);
          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            shootingStar.x - shootingStar.vx * 0.16,
            shootingStar.y - shootingStar.vy * 0.16
          );
          grad.addColorStop(0, `rgba(255,246,235,${k})`);
          grad.addColorStop(1, 'rgba(255,246,235,0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(shootingStar.x - shootingStar.vx * 0.16, shootingStar.y - shootingStar.vy * 0.16);
          ctx.stroke();
          if (shootingStar.life > 1.6) {
            shootingStar = null;
            nextShoot = now + 7000 + Math.random() * 9000;
          }
        }
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      io.disconnect();
    };
  }, [density, shooting, hue]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
