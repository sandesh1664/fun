import { motion, useReducedMotion } from 'framer-motion';
import { nurse } from '../data/content';
import Reveal from './Reveal';
import { Bloom, Sprig } from './Florals';
import { PulseHeart, Stethoscope, HandHeart, MedicalCross } from './MedicalIcons';

export default function Nurse() {
  const reduced = useReducedMotion();

  return (
    <section id="nurse" className="relative overflow-hidden bg-midnight py-24 sm:py-32">
      {/* room glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,201,213,0.13),rgba(203,185,236,0.05)_45%,transparent_70%)] blur-2xl" />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/25 bg-[linear-gradient(150deg,#fdf7f4_0%,#fbeef1_38%,#f6e7f4_72%,#efe6fa_100%)] shadow-[0_60px_140px_-60px_rgba(0,0,0,0.9)] sm:rounded-[44px]">
          {/* soft interior light */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),transparent_66%)]" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(240,220,180,0.35),transparent_66%)]" />

          {/* heartbeat line across the panel */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-[34%] h-24 w-full -translate-y-1/2 opacity-30 sm:opacity-40 lg:top-1/2"
          >
            <motion.path
              d="M0 62h188l14-26 16 52 18-38 14 12h132l20-34 18 68 20-52 16 18h150l16-22 18 44 16-30 14 8h210l16-26 18 52 16-38 14 12h144"
              fill="none"
              stroke="#e9a8bb"
              strokeWidth="1.6"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              initial={{ strokeDashoffset: 1 }}
              whileInView={{ strokeDashoffset: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduced ? 0.3 : 3.4, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative grid grid-cols-1 gap-10 px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16 lg:px-16 lg:py-20">
            {/* portrait */}
            <Reveal y={28} className="relative mx-auto w-full max-w-[24rem] lg:max-w-none">
              <div className="pointer-events-none absolute -left-6 -top-8 h-24 w-24 text-rosegold/60">
                <Bloom className="h-full w-full" stroke="#d99aae" opacity={0.55} />
              </div>
              <div className="pointer-events-none absolute -bottom-6 -right-4 h-20 w-20 text-lavender/70">
                <Bloom className="h-full w-full" stroke="#c3a9d8" opacity={0.5} delay={1200} />
              </div>

              <div className="relative overflow-hidden rounded-[7rem_7rem_24px_24px] sm:rounded-[8.5rem_8.5rem_26px_26px] border border-white/70 bg-white/60 p-2 shadow-[0_40px_80px_-40px_rgba(90,40,70,0.45)]">
                <div className="overflow-hidden rounded-[6.6rem_6.6rem_20px_20px] sm:rounded-[8.1rem_8.1rem_22px_22px]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/nurse-portrait.jpg`}
                    alt="Her portrait, softly lit — a warm, kind smile"
                    width={1000}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-[50%_28%] transition-transform duration-[2s] ease-silk hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-2 rounded-[6.4rem_6.4rem_18px_18px] sm:rounded-[7.9rem_7.9rem_20px_20px] shadow-[inset_0_0_60px_rgba(255,255,255,0.55)]" />
              </div>

              <motion.div
                animate={reduced ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-3 top-10 flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-3.5 py-2 shadow-[0_10px_30px_-12px_rgba(90,40,70,0.35)] backdrop-blur sm:-right-6"
              >
                <PulseHeart className="h-4 w-4 text-[#d4708c]" />
                <span className="font-body text-[9px] font-medium uppercase tracking-[0.22em] text-[#7d4a63]">
                  caring heart
                </span>
              </motion.div>

              <motion.div
                animate={reduced ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                className="absolute -left-4 bottom-16 flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/85 shadow-[0_10px_30px_-12px_rgba(90,40,70,0.35)] backdrop-blur"
              >
                <Stethoscope className="h-5 w-5 text-[#9a7bb0]" />
              </motion.div>
            </Reveal>

            {/* copy */}
            <div className="relative">
              <Reveal delay={0.05}>
                <div className="flex items-center gap-4">
                  <span className="h-px w-8 bg-[#c98aa0]" />
                  <p className="font-body text-[9px] font-semibold uppercase tracking-[0.3em] text-[#b06f86] sm:text-[10px] sm:tracking-[0.4em]">
                    {nurse.eyebrow}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <h2 className="mt-6 text-balance font-display text-[clamp(2rem,4.6vw,3.5rem)] font-light leading-[1.05] text-[#3d1f33]">
                  {nurse.title}
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-7 text-pretty font-body text-[0.95rem] font-light leading-[1.85] text-[#5d3f51]/85 sm:text-base">
                  <p>{nurse.lines[0]}</p>
                  <blockquote className="relative mt-6 border-l border-[#c98aa0]/45 pl-5 font-display text-[1.22rem] font-light italic leading-[1.55] text-[#4b2540] sm:text-[1.4rem]">
                    “{nurse.lines[1].replace('’', '’')}”
                  </blockquote>
                </div>
              </Reveal>

              <Reveal delay={0.28}>
                <div className="mt-8 flex items-center gap-3">
                  <Sprig className="h-4 w-14 text-[#c98aa0]/70" />
                  <p className="font-script text-[1.6rem] leading-none text-[#a8617a]">with so much respect</p>
                </div>
              </Reveal>

              <Reveal delay={0.34}>
                <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { icon: <HandHeart className="h-4 w-4" />, label: 'Gentle hands' },
                    { icon: <PulseHeart className="h-4 w-4" />, label: 'Steady heart' },
                    { icon: <MedicalCross className="h-4 w-4" />, label: 'Quiet strength' },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/65 px-3.5 py-3 shadow-[0_14px_30px_-24px_rgba(90,40,70,0.6)]"
                    >
                      <span className="text-[#b06f86]">{c.icon}</span>
                      <span className="font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#6c475c]">
                        {c.label}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          <div className="relative border-t border-[#d8b7c4]/40 px-6 py-6 text-center sm:px-12">
            <p className="font-body text-[10px] uppercase tracking-[0.32em] text-[#a87c90]">{nurse.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
