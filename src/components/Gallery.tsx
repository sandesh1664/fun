import { useState } from 'react';
import { motion } from 'framer-motion';
import { gallery, type GalleryItem } from '../data/content';
import Reveal from './Reveal';
import Lightbox from './Lightbox';
import { Bloom, Sprig } from './Florals';

const aspect: Record<GalleryItem['ratio'], string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[16/10]',
  square: 'aspect-square',
};

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative overflow-hidden bg-[#0b0512] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_18%_0%,rgba(64,28,86,0.55),transparent_60%),radial-gradient(100%_70%_at_90%_100%,rgba(246,201,213,0.10),transparent_60%)]" />
      <Bloom className="pointer-events-none absolute -left-24 top-24 h-[26rem] w-[26rem] text-lavender/15" opacity={0.4} />
      <Bloom className="pointer-events-none absolute -right-28 bottom-10 h-[24rem] w-[24rem] text-blush/15" opacity={0.35} delay={1500} />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        <Reveal className="flex flex-col items-center text-center">
          <p className="eyebrow text-champagne/70">The editorial gallery</p>
          <h2 className="display mt-5 text-balance text-[clamp(2.1rem,5vw,4rem)] pearl-text">
            Portraits of a <span className="italic gold-text">quiet kind</span> of magic.
          </h2>
          <p className="mt-5 max-w-lg text-pretty font-body text-sm font-light leading-relaxed text-pearl/55">
            Five studies of the same beautiful soul — same light in her eyes, a hundred different ways to fall quiet.
          </p>
          <Sprig className="mt-8 h-5 w-24 text-champagne/45" />
        </Reveal>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3">
          {gallery.map((item, i) => (
            <motion.button
              key={item.src}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 46, filter: 'blur(14px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-plum/40 text-left shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)] sm:mb-6 sm:rounded-3xl"
              aria-label={`Open ${item.title} full screen`}
            >
              <div className={`relative w-full overflow-hidden ${aspect[item.ratio]}`}>
                <img
                  src={item.src}
                  alt={item.caption}
                  width={1080}
                  height={1350}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_35%] transition-[transform,filter] duration-[1400ms] ease-silk group-hover:scale-[1.055]"
                />
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${item.grade} mix-blend-soft-light opacity-45`} />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,2,10,0.97)_0%,rgba(6,2,10,0.72)_22%,rgba(6,2,10,0.12)_46%,transparent_68%)]" />
                <div className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-champagne/40 transition-opacity duration-700 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div className="translate-y-1 transition-transform duration-700 ease-silk group-hover:translate-y-0">
                    <p className="font-body text-[9px] uppercase tracking-[0.32em] text-champagne/90">{item.label}</p>
                    <h3 className="mt-1.5 font-display text-xl font-light text-pearl sm:text-2xl">{item.title}</h3>
                    <p className="mt-1 max-w-[22rem] text-pretty font-body text-[11px] font-light leading-relaxed text-pearl/70 opacity-100 transition-opacity delay-100 duration-700 sm:opacity-0 sm:group-hover:opacity-100">
                      {item.caption}
                    </p>
                  </div>
                  <span className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-pearl/70 transition-all duration-500 group-hover:border-champagne/60 group-hover:bg-white/10 group-hover:text-pearl">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                      <path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="font-body text-[9px] uppercase tracking-[0.34em] text-pearl/30">
            click any portrait to enter full screen · swipe or arrow keys to move
          </p>
        </Reveal>
      </div>

      <Lightbox items={gallery} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </section>
  );
}
