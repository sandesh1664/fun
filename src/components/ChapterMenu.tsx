import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { nav } from '../data/content';
import { Close, TinyButterflyIcon } from './MenuIcons';

interface Props {
  visible: boolean;
}

/** Compact chapter menu for phones and tablets. */
export default function ChapterMenu({ visible }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const reduced = useReducedMotion();

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1, delay: 0.8 }}
      className={`fixed right-4 top-4 z-[65] flex flex-col items-end lg:hidden ${visible ? '' : 'pointer-events-none'}`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chapter menu' : 'Open chapter menu'}
        aria-expanded={open}
        className="glass flex h-11 w-11 items-center justify-center rounded-full text-champagne/80"
      >
        {open ? <Close className="h-4 w-4" /> : <TinyButterflyIcon className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="scrim"
              aria-label="Close chapter menu"
              className="fixed inset-0 -z-10 cursor-default bg-[#06030b]/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              key="panel"
              aria-label="Chapters"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="glass mt-3 w-56 rounded-3xl bg-[#170a23]/90 p-3"
            >
              {nav.map((n, i) => (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition ${
                    active === n.id ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`font-display text-base ${
                      active === n.id ? 'text-champagne' : 'text-pearl/75'
                    }`}
                  >
                    {n.label}
                  </span>
                  <span className="font-body text-[8px] tracking-[0.24em] text-pearl/30">
                    0{i + 1}
                  </span>
                </button>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
