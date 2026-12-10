import { useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { GalleryItem } from '../data/content';
import { ArrowLeft, ArrowRight, Close } from './Icons';

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}

export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const item = open ? items[index] : null;

  const next = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  const prev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, next, prev]);

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-[#06030b]/[0.985] backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} — full screen photograph`}
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <p className="font-body text-[9px] uppercase tracking-[0.4em] text-champagne/70">
              {item.label} · {String((index ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </p>
            <button
              onClick={onClose}
              autoFocus
              aria-label="Close full screen photograph"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-pearl/80 transition hover:border-champagne/60 hover:text-pearl"
            >
              <Close className="h-4 w-4" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-3 pb-3 sm:px-14">
            <AnimatePresence mode="wait">
              <motion.figure
                key={item.src}
                className="relative max-h-full"
                initial={{ opacity: 0, scale: 0.965, filter: 'blur(14px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.015, filter: 'blur(10px)' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) next();
                  else if (info.offset.x > 70) prev();
                }}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="max-h-[74svh] w-auto rounded-xl border border-white/10 object-contain shadow-[0_50px_140px_-50px_rgba(0,0,0,1)] sm:max-h-[76svh]"
                  draggable={false}
                />
                <figcaption className="mt-5 max-w-lg text-center">
                  <h3 className="font-display text-2xl font-light text-pearl sm:text-3xl">{item.title}</h3>
                  <p className="mt-2 text-pretty font-body text-xs font-light leading-relaxed text-pearl/55">
                    {item.caption}
                  </p>
                  <p className="mt-3 font-body text-[9px] uppercase tracking-[0.3em] text-champagne/50">{item.meta}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              onClick={prev}
              aria-label="Previous photograph"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/20 text-pearl/70 backdrop-blur transition hover:border-champagne/60 hover:text-pearl sm:left-4 sm:h-12 sm:w-12"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next photograph"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/20 text-pearl/70 backdrop-blur transition hover:border-champagne/60 hover:text-pearl sm:right-4 sm:h-12 sm:w-12"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 px-6 pb-6">
            {items.map((it, i) => (
              <button
                key={it.src}
                onClick={() => onNavigate(i)}
                aria-label={`View ${it.title}`}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  i === index ? 'w-10 bg-champagne/90' : 'w-4 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
