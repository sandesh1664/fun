import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ButterflyField from './ButterflyField';
import Starfield from './Starfield';
import Reveal from './Reveal';
import { Bloom, FloralCorner, Sprig } from './Florals';
import { compliments } from '../data/content';
import { Sparkle } from './Icons';

interface Bubble {
  id: number;
  text: string;
  x: number;
  y: number;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function ButterflyGarden() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [found, setFound] = useState(0);
  const indexRef = useRef(Math.floor(Math.random() * compliments.length));
  const idRef = useRef(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const medallionRef = useRef<HTMLDivElement | null>(null);
  const [zone, setZone] = useState<{ x: number; y: number; r: number }[] | undefined>(undefined);
  const reduced = useReducedMotion();

  useEffect(() => {
    const measure = () => {
      const section = sectionRef.current?.getBoundingClientRect();
      const medallion = medallionRef.current?.getBoundingClientRect();
      if (!section || !medallion || !medallion.width) return;
      setZone([
        {
          x: medallion.left - section.left + medallion.width / 2,
          y: medallion.top - section.top + medallion.height / 2,
          r: (medallion.width / 2) * 0.95,
        },
      ]);
    };
    measure();
    window.addEventListener('resize', measure);
    const t = window.setTimeout(measure, 900);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(t);
    };
  }, []);

  const handleClick = useCallback(({ x, y }: { x: number; y: number }) => {
    indexRef.current = (indexRef.current + 1 + Math.floor(Math.random() * 4)) % compliments.length;
    const id = ++idRef.current;
    const rect = sectionRef.current?.getBoundingClientRect();
    const w = rect?.width ?? 1200;
    const h = rect?.height ?? 800;
    const bx = Math.min(Math.max(x, 130), w - 130);
    const by = Math.min(Math.max(y - 30, 110), h - 120);
    setBubbles((b) => [...b.slice(-3), { id, text: compliments[indexRef.current], x: bx, y: by }]);
    setFound((f) => f + 1);
    window.setTimeout(() => setBubbles((b) => b.filter((item) => item.id !== id)), 6200);
  }, []);

  useEffect(() => {
    if (found === 1) {
      // first discovery is announced politely for screen readers
      const el = document.getElementById('compliment-status');
      if (el) el.textContent = 'A butterfly shared a compliment.';
    }
  }, [found]);

  return (
    <section
      id="butterflies"
      ref={sectionRef}
      className="noise relative isolate overflow-hidden bg-[#100719] pb-32 pt-24 sm:pb-40 sm:pt-32"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_0%,#2c1240_0%,#170b25_48%,#0b0513_100%)]" />
      <Starfield density={0.00013} shooting={false} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[54rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,201,213,0.16),rgba(203,185,236,0.06)_45%,transparent_68%)] blur-2xl" />

      <FloralCorner className="pointer-events-none absolute -bottom-24 -left-24 -z-10 hidden h-[30rem] w-[30rem] text-champagne/15 sm:block" />
      <FloralCorner flip className="pointer-events-none absolute -right-24 top-10 -z-10 hidden h-[28rem] w-[28rem] text-blush/12 sm:block" />

      <ButterflyField
        count={11}
        sizeRange={[11, 26]}
        interactive
        speed={0.9}
        focusPull={0.07}
        avoidZones={zone}
        onButterflyClick={handleClick}
        className="z-20"
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-6">
        <Reveal className="text-center">
          <p className="eyebrow text-champagne/75">The butterfly garden</p>
          <h2 className="display mt-5 text-balance text-[clamp(2.1rem,5vw,3.9rem)] pearl-text">
            A little magic, <span className="italic gold-text">just for you.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-pretty font-body text-sm font-light leading-relaxed text-pearl/55">
            Every butterfly here is carrying something only you should hear. Tap one, and let it tell you.
          </p>
        </Reveal>

        {/* medallion */}
        <Reveal delay={0.1} y={40} className="relative mx-auto mt-14 flex max-w-[30rem] justify-center">
          <div ref={medallionRef} className="relative aspect-square w-full max-w-[22rem] sm:max-w-[26rem]">
            {/* rotating circular text */}
            <motion.svg
              viewBox="0 0 300 300"
              className="absolute inset-0 h-full w-full text-champagne/55"
              aria-hidden="true"
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
            >
              <defs>
                <path id="ring" d="M150,150 m-140,0 a140,140 0 1,1 280,0 a140,140 0 1,1 -280,0" />
              </defs>
              <text className="fill-current font-body text-[8.4px] uppercase" style={{ letterSpacing: '0.34em' }}>
                <textPath href="#ring" startOffset="0%">
                  tap a butterfly · keep a compliment · tap a butterfly · keep a compliment ·
                </textPath>
              </text>
            </motion.svg>

            <div className="absolute inset-[15%] overflow-hidden rounded-full border border-white/20 bg-plum/50 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]">
              <img
                src={`${import.meta.env.BASE_URL}images/gallery-4.jpg`}
                alt="Her portrait in the butterfly garden"
                width={1150}
                height={1150}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_30%] opacity-95"
              />
              <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_50%_50%,transparent_40%,rgba(20,8,30,0.75)_100%)]" />
              <div className="absolute inset-0 shadow-[inset_0_0_70px_rgba(246,201,213,0.25)]" />
            </div>

            <Bloom className="pointer-events-none absolute -left-4 top-6 h-16 w-16 text-champagne/50" opacity={0.5} />
            <Bloom className="pointer-events-none absolute -right-2 bottom-10 h-20 w-20 text-blush/45" opacity={0.45} delay={900} />

            <div className="absolute inset-x-0 -bottom-16 flex flex-col items-center gap-2 sm:-bottom-10">
              <div className="glass flex items-center gap-2 rounded-full px-4 py-2">
                <Sparkle className="h-3 w-3 text-champagne" />
                <span className="font-body text-[9px] uppercase tracking-[0.28em] text-pearl/75">
                  {found === 0 ? 'tap a butterfly' : `${found} ${found === 1 ? 'compliment' : 'compliments'} found`}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <Sprig className="h-5 w-24 text-champagne/45" />
        </Reveal>
      </div>

      {/* floating compliments */}
      <div className="pointer-events-none absolute inset-0 z-30">
        <AnimatePresence>
          {bubbles.map((b) => (
            <motion.div
              key={b.id}
              className="absolute w-[15rem] -translate-x-1/2 sm:w-[17rem]"
              style={{ left: b.x, top: b.y }}
              initial={{ opacity: 0, y: 20, scale: 0.85, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -26, scale: 0.96, filter: 'blur(6px)' }}
              transition={{ duration: 0.8, ease }}
            >
              <div className="relative rounded-2xl border border-champagne/35 bg-[linear-gradient(150deg,rgba(255,241,246,0.96),rgba(238,224,250,0.92))] px-5 py-4 text-center shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                <Sparkle className="mx-auto mb-2 h-3.5 w-3.5 text-[#c68ba3]" />
                <p className="font-display text-[1.05rem] italic leading-snug text-[#43223a]">{b.text}</p>
                <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-champagne/35 bg-[#f9e9f0]" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <p id="compliment-status" className="sr-only" aria-live="polite" />

      <div className="relative z-10 mx-auto mt-10 flex max-w-[1180px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-[9px] uppercase tracking-[0.3em] text-pearl/25">
        <span className="hidden sm:inline">move your cursor</span>
        <span className="hidden h-1 w-1 rounded-full bg-pearl/30 sm:inline" />
        <span className="hidden sm:inline">they will follow the light</span>
        <span className="sm:hidden">touch a butterfly</span>
        <span className="h-1 w-1 rounded-full bg-pearl/30" />
        <span className="h-1 w-1 rounded-full bg-pearl/30" />
        <span>every tap is a small wish</span>
      </div>
    </section>
  );
}
