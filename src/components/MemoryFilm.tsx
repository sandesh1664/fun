import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from './Reveal';
import { Sprig } from './Florals';
import ButterflyField from './ButterflyField';
import Petals from './Petals';
import { Play } from './Icons';

const SOURCES = ['/video/her.mp4', '/video/her.webm', '/video/her.mov'];

/**
 * Only renders when a real clip has been dropped into /public/video.
 * No stock footage, no empty placeholder — the original video or nothing.
 */
export default function MemoryFilm() {
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const candidate of SOURCES) {
        try {
          const res = await fetch(candidate, { method: 'HEAD' });
          if (res.ok && !(res.headers.get('content-type') || '').includes('text/html')) {
            if (!cancelled) setSrc(candidate);
            return;
          }
        } catch {
          /* keep looking */
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!src) return null;

  const start = () => {
    const el = videoRef.current;
    if (!el) return;
    void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  return (
    <section id="film" className="relative overflow-hidden bg-[#0d0616] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_0%,rgba(64,28,86,0.5),transparent_65%)]" />
      <Petals count={7} tone="blush" />

      <div className="relative mx-auto max-w-[1080px] px-6">
        <Reveal className="text-center">
          <p className="eyebrow text-champagne/70">A moving portrait</p>
          <h2 className="display mt-5 text-balance text-[clamp(2rem,4.6vw,3.4rem)] pearl-text">
            A little film, <span className="italic gold-text">kept forever.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} y={40} className="mt-12">
          <div className="group relative overflow-hidden rounded-[24px] border border-champagne/20 bg-plum/40 p-2 shadow-[0_60px_140px_-60px_rgba(0,0,0,0.95)] sm:rounded-[32px] sm:p-3">
            <div className="relative overflow-hidden rounded-[18px] sm:rounded-[24px]">
              <video
                ref={videoRef}
                src={src}
                poster={`${import.meta.env.BASE_URL}images/gallery-2.jpg`}
                playsInline
                preload="metadata"
                controls={playing}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                className="aspect-video w-full bg-black object-cover"
              >
                Your browser does not support embedded video.
              </video>

              {!playing && (
                <button
                  onClick={start}
                  aria-label="Play the video"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[linear-gradient(180deg,rgba(10,4,16,0.25),rgba(10,4,16,0.55))] transition-colors duration-700 hover:bg-[rgba(10,4,16,0.35)]"
                >
                  <motion.span
                    className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/10 text-pearl backdrop-blur-md sm:h-20 sm:w-20"
                    whileHover={reduced ? undefined : { scale: 1.06 }}
                    animate={reduced ? undefined : { boxShadow: ['0 0 0 0 rgba(246,201,213,0.35)', '0 0 0 22px rgba(246,201,213,0)'] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                  >
                    <Play className="ml-1 h-5 w-5" />
                  </motion.span>
                  <span className="font-body text-[9px] uppercase tracking-[0.34em] text-pearl/70">play the moment</span>
                </button>
              )}

              <ButterflyField count={4} sizeRange={[9, 16]} opacity={0.7} className="pointer-events-none" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-8 flex flex-col items-center gap-3">
          <Sprig className="h-4 w-16 text-champagne/40" />
          <p className="text-center font-body text-[9px] uppercase tracking-[0.3em] text-pearl/35">
            original footage · her own light, unedited
          </p>
        </Reveal>
      </div>
    </section>
  );
}
