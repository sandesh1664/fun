import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMusic } from '../lib/music';
import { live } from '../lib/audio';
import ButterflyField from './ButterflyField';
import Petals from './Petals';

/** Golden motes that drift upward, breathing with the music. */
function Motes() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    type Mote = { x: number; y: number; r: number; vy: number; vx: number; a: number; tw: number };
    let motes: Mote[] = [];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = reduced ? 20 : Math.min(90, Math.round((w * h) / 26000));
      motes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 2.2,
        vy: -(4 + Math.random() * 12),
        vx: (Math.random() - 0.5) * 6,
        a: 0.15 + Math.random() * 0.55,
        tw: Math.random() * Math.PI * 2,
      }));
    };
    build();
    const onResize = () => build();
    window.addEventListener('resize', onResize);

    let last = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const energy = live.level;
      for (const m of motes) {
        m.tw += dt * 1.4;
        m.y += m.vy * dt * (1 + energy * 2.2);
        m.x += m.vx * dt;
        if (m.y < -12) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        if (m.x < -12) m.x = w + 10;
        if (m.x > w + 12) m.x = -10;
        const alpha = m.a * (0.55 + Math.sin(m.tw) * 0.35 + energy * 0.5);
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 5);
        g.addColorStop(0, `rgba(255,240,205,${Math.min(1, alpha)})`);
        g.addColorStop(0.35, `rgba(246,201,213,${Math.min(1, alpha) * 0.45})`);
        g.addColorStop(1, 'rgba(246,201,213,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export default function MusicAtmosphere() {
  const { playing } = useMusic();

  useEffect(() => {
    document.body.classList.toggle('music-on', playing);
    return () => document.body.classList.remove('music-on');
  }, [playing]);

  return (
    <AnimatePresence>
      {playing && (
        <motion.div
          key="atmosphere"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_100%,rgba(240,220,180,0.10),transparent_60%),radial-gradient(70%_60%_at_20%_10%,rgba(246,201,213,0.07),transparent_65%)]" />
          <Motes />
          <ButterflyField count={3} sizeRange={[9, 16]} speed={0.6} opacity={0.6} trails avoidCenter={0.44} />
          <Petals count={8} tone="champagne" className="opacity-60" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
