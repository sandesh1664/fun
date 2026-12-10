import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Starfield from './Starfield';
import ButterflyField from './ButterflyField';
import { Bloom } from './Florals';
import { Sparkle } from './Icons';

type Phase = 'idle' | 'bloom' | 'wash';

interface OpeningProps {
  onBegin: () => void;
  onRevealed: () => void;
}

export default function Opening({ onBegin, onRevealed }: OpeningProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [gone, setGone] = useState(false);
  const reduced = useReducedMotion();
  const prevOverflow = useRef('');

  // lock the page while the opening is on screen…
  useEffect(() => {
    prevOverflow.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow.current;
    };
  }, []);

  // …and hand scrolling back as soon as the veil lifts
  useEffect(() => {
    if (gone) document.body.style.overflow = prevOverflow.current || '';
  }, [gone]);

  const begin = useCallback(() => {
    if (phase !== 'idle') return;
    onBegin();
    setPhase('bloom');
    const t1 = window.setTimeout(() => setPhase('wash'), reduced ? 300 : 1150);
    const t2 = window.setTimeout(() => onRevealed(), reduced ? 500 : 1700);
    const t3 = window.setTimeout(() => setGone(true), reduced ? 900 : 3550);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [phase, onBegin, onRevealed, reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (phase === 'idle') begin();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [begin, phase]);

  const title = 'Somewhere in this beautiful world…';
  const words = title.split(' ');

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="opening"
          className="fixed inset-0 z-[90] overflow-hidden bg-midnight"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'wash' ? 0 : 1 }}
          transition={{
            duration: phase === 'wash' ? 1.5 : 0.6,
            delay: phase === 'wash' ? 0.95 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ pointerEvents: phase === 'idle' ? 'auto' : 'none' }}
          aria-hidden={phase !== 'idle'}
        >
          {/* deep space gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_10%,#241040_0%,#150a23_45%,#08040f_100%)]" />
          <Starfield density={0.00022} />
          <ButterflyField
            count={phase === 'idle' ? 6 : 18}
            sizeRange={[13, 26]}
            speed={0.7}
            delay={600}
            focusPull={phase === 'idle' ? 0.05 : 0}
            avoidCenter={phase === 'idle' ? 0.35 : undefined}
          />

          {/* soft aurora glows */}
          <div className="pointer-events-none absolute -left-32 top-1/4 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(168,120,220,0.20),transparent_65%)] blur-2xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(246,201,213,0.16),transparent_65%)] blur-2xl" />

          <motion.div
            className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
            animate={{ opacity: phase === 'idle' ? 1 : 0, y: phase === 'idle' ? 0 : -18, filter: phase === 'idle' ? 'blur(0px)' : 'blur(6px)' }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.4 }}
              className="eyebrow mb-8 text-champagne/70"
            >
              For her, with everything
            </motion.p>

            <p className="display max-w-4xl text-balance text-[clamp(2.1rem,5.4vw,4.4rem)] text-pearl">
              <span className="block overflow-hidden">
                {words.map((w, i) => (
                  <motion.span
                    key={i}
                    className="mr-[0.24em] inline-block italic"
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.8 + i * 0.13, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
            </p>

            <motion.p
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 1.9, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl font-display text-xl font-light text-blush/90 sm:text-2xl"
            >
              Someone deserves a little extra magic.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 flex flex-col items-center gap-5"
            >
              <button onClick={begin} className="btn-magic group" aria-label="Open your little universe">
                <span className="relative z-10">Open your little universe</span>
                <Sparkle className="relative z-10 h-3.5 w-3.5 text-plum/80 transition-transform duration-700 group-hover:rotate-90" />
              </button>
              <p className="max-w-[19rem] text-[9px] font-normal uppercase leading-relaxed tracking-[0.18em] text-pearl/40 sm:max-w-xs sm:text-[10px] sm:tracking-[0.22em]">
                Sound on · the music begins when you open
              </p>
            </motion.div>
          </motion.div>

          {/* flowers bloom on click */}
          <AnimatePresence>
            {phase !== 'idle' && (
              <motion.div
                key="blooms"
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
              >
                {[
                  { l: '8%', t: '12%', s: 230, d: 0 },
                  { l: '78%', t: '8%', s: 180, d: 0.12 },
                  { l: '4%', t: '70%', s: 200, d: 0.2 },
                  { l: '82%', t: '66%', s: 260, d: 0.06 },
                  { l: '44%', t: '-6%', s: 160, d: 0.3 },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-champagne/40"
                    style={{ left: f.l, top: f.t, width: f.s, height: f.s }}
                    initial={{ scale: 0.2, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ delay: f.d, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Bloom className="h-full w-full" stroke="#f7e6c4" opacity={0.5} delay={i * 400} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* light bloom + pastel wash */}
          <AnimatePresence>
            {phase !== 'idle' && (
              <>
                <motion.div
                  key="flash"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff6ea_0%,#f6c9d5_35%,rgba(203,185,236,0)_72%)]"
                  initial={{ scale: 0, opacity: 0.95 }}
                  animate={{ scale: 240, opacity: 0 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  key="wash"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_50%,#fdf7f4_0%,#f9dfe6_38%,#e6d5f5_72%,#cbb9ec_100%)]"
                  initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.9 }}
                  animate={{ clipPath: 'circle(150% at 50% 50%)' }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </>
            )}
          </AnimatePresence>

          {/* vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_45%,rgba(4,2,10,0.7)_100%)]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
