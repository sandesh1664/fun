import { useEffect, useRef } from 'react';
import { useMusic } from '../lib/music';

interface VisualizerProps {
  bars?: number;
  className?: string;
  /** compact mode draws a single smooth glowing line */
  variant?: 'bars' | 'wave';
}

export default function Visualizer({ bars = 28, className = '', variant = 'bars' }: VisualizerProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const { engine, playing } = useMusic();
  const playingRef = useRef(playing);
  playingRef.current = playing;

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
    const smooth = new Array(bars).fill(0);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      t += 0.02;
      ctx.clearRect(0, 0, w, h);
      const bands = engine.bands(bars);

      for (let i = 0; i < bars; i++) {
        const idle = 0.18 + Math.sin(t * 2.1 + i * 0.5) * 0.07 + Math.sin(t * 1.1 + i * 1.3) * 0.04;
        const target = playingRef.current ? Math.max(bands[i], idle) : reduced ? 0.05 : 0.045 + Math.sin(t * 1.4 + i * 0.55) * 0.03;
        smooth[i] += (target - smooth[i]) * 0.16;
      }

      if (variant === 'wave') {
        ctx.beginPath();
        for (let i = 0; i < bars; i++) {
          const x = (i / (bars - 1)) * w;
          const y = h / 2 - Math.sin(i * 0.8 + t * 1.6) * (smooth[i] * h * 0.85 + 2);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, 'rgba(246,201,213,0.15)');
        grad.addColorStop(0.5, 'rgba(255,240,220,0.9)');
        grad.addColorStop(1, 'rgba(203,185,236,0.25)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.shadowBlur = 14;
        ctx.shadowColor = 'rgba(246,201,213,0.55)';
        ctx.stroke();
        return;
      }

      const gap = w / bars;
      const bw = Math.max(2, gap * 0.5);
      for (let i = 0; i < bars; i++) {
        const v = smooth[i];
        const bh = Math.max(3, Math.pow(v, 0.8) * h * 0.95);
        const x = i * gap + gap / 2 - bw / 2;
        const y = h - bh;
        const grad = ctx.createLinearGradient(0, h, 0, y);
        grad.addColorStop(0, 'rgba(240,220,180,0.35)');
        grad.addColorStop(0.55, 'rgba(246,201,213,0.85)');
        grad.addColorStop(1, 'rgba(255,250,245,0.98)');
        ctx.fillStyle = grad;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(246,201,213,0.45)';
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x, y, bw, bh, bw / 2);
        } else {
          ctx.rect(x, y, bw, bh);
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [engine, bars, variant]);

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full ${className}`} />;
}
