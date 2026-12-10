import { motion, useReducedMotion } from 'framer-motion';
import { poem } from '../data/content';
import ButterflyField from './ButterflyField';
import Petals from './Petals';
import { Bloom, FloralCorner, Sprig } from './Florals';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Poem() {
  const reduced = useReducedMotion();

  return (
    <section id="poem" className="noise relative isolate overflow-hidden bg-[#160a22] pb-40 pt-28 sm:py-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_10%,#3a1b46_0%,#1c0d2a_50%,#0c0514_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,220,180,0.12),transparent_65%)] blur-2xl" />

      <FloralCorner className="pointer-events-none absolute -left-28 top-0 -z-10 hidden h-[30rem] w-[30rem] text-champagne/20 opacity-70 sm:block" />
      <FloralCorner flip className="pointer-events-none absolute -right-28 bottom-0 -z-10 hidden h-[30rem] w-[30rem] text-blush/15 opacity-70 sm:block" />
      <Bloom className="pointer-events-none absolute right-[8%] top-[16%] -z-10 h-24 w-24 text-champagne/25" opacity={0.5} />
      <Bloom className="pointer-events-none absolute left-[10%] bottom-[14%] -z-10 h-20 w-20 text-blush/25" opacity={0.45} delay={1800} />

      <ButterflyField count={6} sizeRange={[9, 17]} speed={0.6} opacity={0.9} />
      <Petals count={12} tone="champagne" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.7em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.42em' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.6, ease }}
          className="font-body text-[10px] font-medium uppercase text-champagne/75 sm:text-[11px]"
        >
          A little poem for you
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2, ease }}
          className="mx-auto mt-7 h-px w-24 origin-center bg-gradient-to-r from-transparent via-champagne/70 to-transparent"
        />

        <div className="mt-12 space-y-4 sm:mt-14 sm:space-y-5">
          {poem.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: reduced ? 0 : 26, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.15, delay: reduced ? 0 : 0.05, ease }}
              className={`font-display text-[clamp(1.18rem,2.6vw,1.85rem)] font-light leading-[1.6] ${
                i % 2 === 0 ? 'text-pearl/90' : 'italic text-blush/85'
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <Sprig className="h-5 w-24 text-champagne/45" />
          <p className="font-script text-3xl text-champagne/85">for the girl who deserves the whole sky</p>
        </motion.div>
      </div>
    </section>
  );
}
