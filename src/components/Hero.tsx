import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { hero } from '../data/content';
import { FloralCorner, Bloom, Sprig } from './Florals';
import ButterflyField from './ButterflyField';
import Starfield from './Starfield';
import { ScrollCue } from './Icons';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.5 });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="noise relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-midnight pb-44 pt-24 sm:pb-24 sm:pt-28"
    >
      {/* backdrop */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(130%_90%_at_72%_18%,#34174a_0%,#1e0c2e_42%,#0d0616_78%)]" />
      <Starfield density={0.0001} />
      <div className="pointer-events-none absolute -left-[12%] top-[-10%] -z-10 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(203,185,236,0.16),transparent_62%)] blur-3xl" />
      <div className="pointer-events-none absolute -right-[10%] bottom-[-14%] -z-10 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(246,201,213,0.18),transparent_62%)] blur-3xl" />

      <FloralCorner className="pointer-events-none absolute -left-16 bottom-[-6%] -z-10 hidden h-[26rem] w-[26rem] text-champagne/15 opacity-45 sm:block sm:h-[34rem] sm:w-[34rem]" />
      <FloralCorner flip className="pointer-events-none absolute -right-20 top-[8%] -z-10 hidden h-[24rem] w-[24rem] text-blush/20 opacity-50 sm:block sm:h-[30rem] sm:w-[30rem]" />

      <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
        {/* copy */}
        <motion.div
          style={reduced ? undefined : { y: textY }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 1, ease }}
            className="mb-7 flex items-center justify-center gap-4 lg:justify-start"
          >
            <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-champagne/70 sm:block sm:w-10" />
            <p className="eyebrow text-[9px] tracking-[0.28em] text-champagne/85 sm:text-[11px] sm:tracking-[0.42em]">{hero.eyebrow}</p>
            <span className="hidden h-px w-6 bg-gradient-to-l from-transparent to-champagne/70 sm:block sm:w-10 lg:hidden" />
          </motion.div>

          <h1 className="display text-balance text-[clamp(2.6rem,6.6vw,5.1rem)]">
            <motion.span
              className="block pearl-text"
              initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
              animate={started ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ delay: 0.35, duration: 1.5, ease }}
            >
              Some Beauty
            </motion.span>
            <motion.span
              className="block italic gold-text animate-shimmer"
              initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
              animate={started ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ delay: 0.55, duration: 1.5, ease }}
            >
              Needs No
            </motion.span>
            <motion.span
              className="block pearl-text"
              initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
              animate={started ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ delay: 0.75, duration: 1.5, ease }}
            >
              Introduction.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.05, duration: 1.2, ease }}
            className="mx-auto mt-8 max-w-md text-pretty font-body text-sm font-light leading-relaxed text-pearl/65 sm:text-base lg:mx-0"
          >
            {hero.support}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={started ? { opacity: 1 } : {}}
            transition={{ delay: 1.3, duration: 1.2 }}
            className="mt-8 flex items-center justify-center gap-4 text-champagne/60 lg:justify-start"
          >
            <Sprig className="h-4 w-16" />
            <span className="font-script text-2xl text-blush/80">for you</span>
            <Sprig className="h-4 w-16 rotate-180" />
          </motion.div>
        </motion.div>

        {/* portrait */}
        <motion.div
          style={reduced ? undefined : { y }}
          className="relative order-1 mx-auto w-full max-w-[21rem] sm:max-w-[26rem] lg:order-2 lg:max-w-[30rem]"
        >
          <div className="relative p-3 sm:p-8">
            <div className="relative">
            {/* aura */}
            <div className="portrait-aura pointer-events-none absolute -inset-10 -z-10 rounded-[50%] bg-[radial-gradient(circle,rgba(246,201,213,0.26),rgba(203,185,236,0.10)_45%,transparent_70%)] blur-2xl" />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[50%] opacity-60"
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(240,220,180,0.32) 55deg, transparent 120deg, rgba(246,201,213,0.30) 210deg, transparent 300deg)',
                filter: 'blur(24px)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 -z-10 rounded-[7rem_7rem_30px_30px] border border-champagne/20 sm:-inset-2.5 sm:rounded-[8.6rem_8.6rem_32px_32px] lg:rounded-[10rem_10rem_34px_34px]"
            />
            <Bloom className="pointer-events-none absolute -left-12 -top-10 z-20 h-28 w-28 text-champagne/45 sm:h-32 sm:w-32" opacity={0.5} />
            <Bloom className="pointer-events-none absolute -bottom-8 -right-10 z-20 h-24 w-24 text-blush/45 sm:h-28 sm:w-28" opacity={0.45} delay={2000} />

            <motion.figure
              initial={{ opacity: 0, scale: 0.94, filter: 'blur(16px)' }}
              animate={started ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
              transition={{ delay: 0.5, duration: 1.7, ease }}
              className="hero-portrait relative overflow-hidden rounded-[6.5rem_6.5rem_24px_24px] border border-white/15 bg-plum/60 sm:rounded-[8rem_8rem_26px_26px] lg:rounded-[9.5rem_9.5rem_28px_28px] shadow-[0_50px_120px_-50px_rgba(0,0,0,0.95)]"
            >
              <div className="absolute inset-0 z-10 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10),inset_0_60px_90px_-60px_rgba(240,220,180,0.55)]" />
              <img
                src={hero.image}
                alt="Her portrait — warm light, a soft smile, a pink bow in her hair"
                width={900}
                height={1200}
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-[50%_38%]"
                style={{ backgroundColor: '#2a1440' }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160a22]/70 via-transparent to-transparent" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-6 pb-6">
                <div>
                  <p className="eyebrow text-[9px] text-champagne/80">Portrait No. 01</p>
                  <p className="mt-1 font-display text-lg italic text-pearl/85">the girl in the frame</p>
                </div>
                <span className="font-script text-2xl text-blush/70">Her</span>
              </figcaption>
            </motion.figure>
            </div>

            <ButterflyField
              count={7}
              sizeRange={[9, 17]}
              focusPull={0.26}
              focus="auto"
              avoidCenter={0.46}
              speed={0.85}
              delay={started ? 1400 : 99999}
              className="z-20"
            />
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        style={reduced ? undefined : { opacity: fade }}
        className="absolute inset-x-0 bottom-40 z-20 flex flex-col items-center gap-2 sm:bottom-28"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-pearl/35">scroll gently</span>
        <ScrollCue className="h-9 w-5 text-pearl/45" />
      </motion.div>
    </section>
  );
}
