import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { finale } from '../data/content';
import Reveal from './Reveal';
import Starfield from './Starfield';
import ButterflyField from './ButterflyField';
import { Butterfly, PALETTES, ParticleField, rand } from '../lib/butterfly';
import { Bloom, FloralCorner, Sprig } from './Florals';
import { Sparkle } from './Icons';

const ease = [0.22, 1, 0.36, 1] as const;

/** A few hundred tiny butterflies released at once, drifting toward the light. */
function WishSwarm({ active }: { active: boolean }) {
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

    const flocks: Butterfly[] = [];
    const particles = new ParticleField();
    const target = reduced ? 60 : window.innerWidth < 720 ? 120 : 260;
    const focus = { x: w / 2, y: h * 0.56 };

    let clock = 0;
    let last = performance.now();
    let spawned = 0;
    let acc = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;

      // gradual release
      acc += dt;
      const perSecond = target / 3.2;
      while (spawned < target && acc > 1 / perSecond) {
        acc -= 1 / perSecond;
        const edge = Math.random();
        const x = edge < 0.5 ? rand(-30, w * 0.25) : rand(w * 0.75, w + 30);
        const y = rand(h * 0.1, h * 0.95);
        flocks.push(
          new Butterfly({
            x,
            y,
            size: rand(3.4, 9),
            palette: PALETTES[Math.floor(Math.random() * PALETTES.length)],
            bounds: { w, h },
            speed: 1.15,
            focusPull: 0.34,
            focus,
            trail: false,
          })
        );
        particles.burst(x, y, 2, '255,232,196');
        spawned++;
      }

      if (flocks.length > target) flocks.splice(0, flocks.length - target);

      ctx.clearRect(0, 0, w, h);
      for (const b of flocks) {
        b.update(clock, dt, { x: focus.x, y: focus.y, active: false });
        b.draw(ctx);
      }
      particles.update(dt);
      particles.draw(ctx);
      if (particles.items.length > 420) particles.items.splice(0, particles.items.length - 420);
    };

    if (active) raf = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, w, h);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export default function Finale() {
  const [wished, setWished] = useState(false);
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const makeWish = () => {
    setWished(true);
    window.setTimeout(() => {
      cardRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }, 1600);
  };

  return (
    <footer id="finale" className="noise relative isolate overflow-hidden bg-[#08040f] pb-44 pt-28 sm:pb-36 sm:pt-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(115%_85%_at_50%_85%,#2e1244_0%,#150a22_45%,#06030c_100%)]" />
      <Starfield density={0.0002} shooting />
      <div className="pointer-events-none absolute left-1/2 top-[58%] -z-10 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,201,213,0.18),rgba(203,185,236,0.07)_45%,transparent_70%)] blur-3xl" />

      {/* flowers slowly appearing */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 2.4 }}
      >
        <Bloom className="absolute left-[2%] top-[8%] h-16 w-16 text-champagne/25 sm:left-[6%] sm:top-[12%] sm:h-32 sm:w-32" opacity={0.5} />
        <Bloom className="absolute right-[3%] top-[16%] h-14 w-14 text-blush/25 sm:right-[8%] sm:top-[20%] sm:h-28 sm:w-28" opacity={0.45} delay={1400} />
        <Bloom className="absolute left-[8%] bottom-[14%] h-12 w-12 text-lavender/25 sm:left-[14%] sm:bottom-[18%] sm:h-24 sm:w-24" opacity={0.4} delay={2200} />
        <FloralCorner className="absolute -left-24 bottom-0 hidden h-[26rem] w-[26rem] text-champagne/15 sm:block" />
        <FloralCorner flip className="absolute -right-24 bottom-0 hidden h-[26rem] w-[26rem] text-blush/15 sm:block" />
      </motion.div>

      {!wished && <ButterflyField count={8} sizeRange={[10, 20]} focusPull={0.55} speed={0.75} />}
      <WishSwarm active={wished} />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="font-display text-[clamp(1.1rem,2.4vw,1.45rem)] font-light italic leading-relaxed text-pearl/70">
            {finale.lines[0]}
            <br />
            {finale.lines[1]}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 h-px w-16 bg-gradient-to-r from-transparent via-champagne/70 to-transparent" />
        </Reveal>

        <Reveal delay={0.16}>
          <h2 className="display mt-12 whitespace-pre-line text-balance text-[clamp(2rem,5.4vw,4.2rem)] uppercase tracking-[0.02em]">
            <span className="pearl-text">Never stop being beautiful,</span>
            <br />
            <span className="italic gold-text animate-shimmer">inside and out.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.24} className="mt-12">
          <button
            onClick={makeWish}
            disabled={wished}
            className={`btn-magic group ${wished ? 'pointer-events-none opacity-45' : ''}`}
            aria-label="Make a little wish"
          >
            <span className="relative z-10">{wished ? 'Wish made' : 'Make a little wish'}</span>
            <Sparkle className="relative z-10 h-3.5 w-3.5 text-plum/80 transition-transform duration-700 group-hover:rotate-90" />
          </button>
        </Reveal>

        <AnimatePresence>
          {wished && (
            <motion.div
              ref={cardRef}
              initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.6, delay: 0.9, ease }}
              className="relative mx-auto mt-12 max-w-xl"
            >
              <div className="glass rounded-[26px] px-6 py-8 sm:px-10 sm:py-10">
                <Sparkle className="mx-auto h-5 w-5 text-champagne" />
                <p className="mt-5 text-pretty font-display text-[clamp(1.15rem,2.6vw,1.5rem)] font-light italic leading-relaxed text-pearl/90">
                  {finale.wishMessage}
                </p>
                <div className="mt-7 flex items-center justify-center gap-4">
                  <Sprig className="h-4 w-16 text-champagne/50" />
                  <span className="font-script text-2xl text-blush/80">always, for you</span>
                  <Sprig className="h-4 w-16 rotate-180 text-champagne/50" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal delay={0.3} className="mt-24">
          <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-10">
            <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.34em] text-pearl/50">
              <span>Her</span>
              <span className="h-1 w-1 rounded-full bg-champagne/50" />
              <span>a little world of magic</span>
            </div>
            <p className="max-w-sm text-pretty font-body text-[10px] leading-relaxed tracking-wide text-pearl/40">
              Built by hand, with butterflies, flowers and a great deal of care. Every photograph is hers.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
              className="mt-2 font-body text-[9px] uppercase tracking-[0.3em] text-champagne/70 transition hover:text-champagne"
            >
              back to the beginning ↑
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
