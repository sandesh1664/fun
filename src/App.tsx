import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { MusicProvider, useMusic } from './lib/music';
import Opening from './components/Opening';
import Hero from './components/Hero';
import Nurse from './components/Nurse';
import ButterflyGarden from './components/ButterflyGarden';
import Gallery from './components/Gallery';
import MemoryFilm from './components/MemoryFilm';
import Poem from './components/Poem';
import Finale from './components/Finale';
import MusicDock from './components/MusicDock';
import ChapterMenu from './components/ChapterMenu';
import MusicAtmosphere from './components/MusicAtmosphere';
import { nav } from './data/content';
import { TinyButterfly } from './components/Florals';

function ChapterNav({ visible }: { visible: boolean }) {
  const [active, setActive] = useState('hero');
  const reduced = useReducedMotion();

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [visible]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <motion.nav
      aria-label="Chapter navigation"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 20 }}
      transition={{ duration: 1.1, delay: 0.8 }}
      className="fixed right-6 top-1/2 z-[55] hidden -translate-y-1/2 flex-col items-end gap-5 lg:flex"
    >
      {nav.map((n) => (
        <button
          key={n.id}
          onClick={() => go(n.id)}
          className="group flex items-center gap-3"
          aria-label={`Go to ${n.label}`}
          aria-current={active === n.id ? 'true' : undefined}
        >
          <span
            className={`font-body text-[8px] uppercase tracking-[0.3em] transition-all duration-500 ${
              active === n.id ? 'text-champagne/90 opacity-0 group-hover:opacity-100' : 'text-pearl/50 opacity-0 group-hover:opacity-100'
            }`}
          >
            {n.label}
          </span>
          <span
            className={`block rounded-full transition-all duration-500 ${
              active === n.id
                ? 'h-[7px] w-[7px] bg-champagne shadow-[0_0_12px_rgba(240,220,180,0.9)]'
                : 'h-[5px] w-[5px] bg-pearl/30 group-hover:bg-pearl/60'
            }`}
          />
        </button>
      ))}
    </motion.nav>
  );
}

function Experience() {
  const [entered, setEntered] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const { play } = useMusic();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const handleBegin = useCallback(() => {
    void play();
    setEntered(true);
  }, [play]);

  const handleRevealed = useCallback(() => setRevealed(true), []);

  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-pearl focus:px-5 focus:py-2 focus:font-body focus:text-xs focus:text-plum"
      >
        Skip to the story
      </a>

      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[linear-gradient(90deg,#f0dcb4,#f6c9d5,#cbb9ec)]"
        style={{ scaleX: progress, opacity: revealed ? 0.85 : 0 }}
      />

      <main className={revealed ? '' : 'pointer-events-none'}>
        <Hero started={entered || revealed} />
        <Nurse />
        <ButterflyGarden />
        <Gallery />
        <MemoryFilm />
        <Poem />
        <Finale />
      </main>

      <ChapterNav visible={revealed} />
      <ChapterMenu visible={revealed} />
      <MusicAtmosphere />
      <MusicDock visible={revealed} />

      <Opening onBegin={handleBegin} onRevealed={handleRevealed} />

      {/* signature mark */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 1.6 }}
        className="pointer-events-none fixed left-6 top-6 z-[55] hidden items-center gap-2.5 text-champagne/70 lg:flex"
      >
        <TinyButterfly className="h-4 w-5" />
        <span className="font-display text-sm tracking-[0.42em] text-pearl/70">HER</span>
      </motion.div>
    </>
  );
}

export default function App() {
  return (
    <MusicProvider>
      <Experience />
    </MusicProvider>
  );
}
