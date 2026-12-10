import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMusic } from '../lib/music';
import Visualizer from './Visualizer';
import { Pause, Play, Volume } from './Icons';

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
};

export default function MusicDock({ visible }: { visible: boolean }) {
  const { playing, toggle, mode, current, duration, volume, setVolume, seek } = useMusic();
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const isRecording = mode === 'recording';
  const title = isRecording ? 'Apsara Jaisi Ho' : 'Her Little Universe';
  const subtitle = isRecording ? 'the song you chose' : 'an original score, written for her';
  const progress = duration > 0 ? Math.min(1, current / duration) : 0;

  const seekFromEvent = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el || !duration) return;
      const r = el.getBoundingClientRect();
      seek(Math.min(1, Math.max(0, (clientX - r.left) / r.width)));
    },
    [duration, seek]
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:px-6"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-auto w-full max-w-[23rem] sm:max-w-[24rem]">
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="panel"
                  initial={{ opacity: 0, height: 0, y: 14 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 14 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="glass mb-2 rounded-[26px] p-4 sm:p-5">
                    <div className="flex items-start gap-4">
                      {/* album art */}
                      <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                        <motion.div
                          className="absolute -inset-1 rounded-2xl opacity-70 blur-md"
                          style={{
                            background:
                              'conic-gradient(from 0deg,#f7e6c4,#f6c9d5,#cbb9ec,#f7e6c4)',
                          }}
                          animate={playing && !reduced ? { rotate: 360 } : undefined}
                          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                        />
                        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/25">
                          <img
                            src="/images/nurse-portrait.jpg"
                            alt="Album artwork — her portrait"
                            className="h-full w-full object-cover object-[50%_25%]"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(246,201,213,0.25),transparent_55%,rgba(20,8,30,0.55))]" />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-[0.14] mix-blend-overlay"
                            style={{
                              backgroundImage:
                                'repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.6) 0 1px, transparent 1px 4px)',
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                              className="h-6 w-6 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm"
                              animate={playing && !reduced ? { rotate: 360 } : undefined}
                              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                            >
                              <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
                            </motion.div>
                          </div>
                        </div>
                        {playing && (
                          <div className="absolute -bottom-1.5 -right-1.5 flex items-center gap-1 rounded-full bg-[#1a0b26]/90 px-2 py-1 ring-1 ring-white/20">
                            <span className="flex gap-[2px]">
                              {[0, 1, 2].map((i) => (
                                <motion.span
                                  key={i}
                                  className="w-[2px] rounded-full bg-champagne"
                                  animate={{ height: [3, 9, 4, 7, 3] }}
                                  transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
                                />
                              ))}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-body text-[8px] uppercase tracking-[0.32em] text-champagne/70">
                          {playing ? 'now playing' : 'paused'}
                        </p>
                        <h3 className="mt-1 truncate font-display text-xl font-light text-pearl">{title}</h3>
                        <p className="truncate font-body text-[10px] font-light tracking-wide text-pearl/45">{subtitle}</p>

                        <div className="mt-2 h-9 w-full opacity-95">
                          <Visualizer bars={20} />
                        </div>
                      </div>
                    </div>

                    {/* progress */}
                    <div className="mt-3">
                      <div
                        ref={trackRef}
                        role="slider"
                        tabIndex={0}
                        aria-label="Seek within the song"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(progress * 100)}
                        onPointerDown={(e) => {
                          if (!duration) return;
                          setDragging(true);
                          trackRef.current?.setPointerCapture?.(e.pointerId);
                          seekFromEvent(e.clientX);
                        }}
                        onPointerMove={(e) => dragging && seekFromEvent(e.clientX)}
                        onPointerUp={() => setDragging(false)}
                        onKeyDown={(e) => {
                          if (!duration) return;
                          if (e.key === 'ArrowRight') seek(Math.min(1, progress + 0.05));
                          if (e.key === 'ArrowLeft') seek(Math.max(0, progress - 0.05));
                        }}
                        className="group relative h-4 cursor-pointer touch-none select-none"
                      >
                        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/15" />
                        <div
                          className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,#f0dcb4,#f6c9d5,#cbb9ec)] shadow-[0_0_12px_rgba(246,201,213,0.7)]"
                          style={{ width: `${(duration ? progress : playing ? 0.32 : 0) * 100}%` }}
                        />
                        {!duration && playing && (
                          <motion.div
                            aria-hidden="true"
                            className="absolute top-1/2 h-[3px] w-10 -translate-y-1/2 rounded-full bg-white/50 blur-[2px]"
                            animate={{ left: ['0%', '70%', '0%'] }}
                            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        )}
                        {duration > 0 && (
                          <div
                            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pearl shadow-[0_0_10px_rgba(255,240,230,0.9)] transition-transform group-hover:scale-125"
                            style={{ left: `${progress * 100}%` }}
                          />
                        )}
                      </div>
                      <div className="mt-0.5 flex justify-between font-body text-[9px] tabular-nums tracking-[0.12em] text-pearl/40">
                        <span>{duration ? fmt(current) : playing ? 'live' : '--:--'}</span>
                        <span>{duration ? fmt(duration) : 'score'}</span>
                      </div>
                    </div>

                    {/* controls */}
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        onClick={() => {
                          if (muted) {
                            setVolume(0.72);
                            setMuted(false);
                          } else {
                            setVolume(0);
                            setMuted(true);
                          }
                        }}
                        aria-label={muted ? 'Unmute' : 'Mute'}
                        className="text-pearl/55 transition hover:text-pearl"
                      >
                        <Volume className="h-4 w-4" muted={muted || volume === 0} />
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={muted ? 0 : volume}
                        onChange={(e) => {
                          setMuted(false);
                          setVolume(Number(e.target.value));
                        }}
                        aria-label="Volume"
                        className="music-range h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-champagne"
                        style={{
                          background: `linear-gradient(90deg, rgba(246,201,213,0.9) ${(muted ? 0 : volume) * 100}%, rgba(255,255,255,0.14) ${
                            (muted ? 0 : volume) * 100
                          }%)`,
                        }}
                      />
                      <button
                        onClick={toggle}
                        aria-label={playing ? 'Pause music' : 'Play music'}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(140deg,#ffe9ef,#f6c9d5_55%,#e9c9bb)] text-[#3a1528] shadow-[0_10px_30px_-8px_rgba(246,201,213,0.8)] transition hover:scale-105"
                      >
                        {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                      </button>
                    </div>

                    {!isRecording && (
                      <p className="mt-3 border-t border-white/10 pt-3 font-body text-[8.5px] leading-relaxed tracking-wide text-pearl/35">
                        Playing an original instrumental score. To hear the authorized recording, drop the file at{' '}
                        <span className="text-champagne/60">public/audio/apsara-jaisi-ho.mp3</span> — it will play automatically.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* collapsed bar */}
              <div className="glass flex items-center gap-3 rounded-full p-2 pr-3 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
                <button
                  onClick={toggle}
                  aria-label={playing ? 'Pause music' : 'Play music'}
                  className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(140deg,#ffe9ef,#f6c9d5_55%,#e9c9bb)] text-[#3a1528] shadow-[0_10px_26px_-10px_rgba(246,201,213,0.9)] transition hover:scale-[1.06]"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                  {playing && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-blush/60"
                      animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                </button>

                <button
                  onClick={() => setOpen((o) => !o)}
                  className="min-w-0 flex-1 text-left"
                  aria-expanded={open}
                  aria-label={open ? 'Hide music player details' : 'Show music player details'}
                >
                  <p className="truncate font-body text-[8px] uppercase tracking-[0.3em] text-champagne/70">
                    {playing ? 'now playing' : 'our little song'}
                  </p>
                  <p className="mt-0.5 truncate font-display text-[15px] font-light text-pearl/90">{title}</p>
                </button>

                <div className="hidden h-7 w-16 shrink-0 items-end opacity-95 sm:block">
                  <Visualizer bars={12} />
                </div>

                <button
                  onClick={() => setOpen((o) => !o)}
                  aria-label={open ? 'Collapse player' : 'Expand player'}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-pearl/55 transition hover:border-champagne/50 hover:text-pearl"
                >
                  <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.4 }}>
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" aria-hidden="true">
                      <path d="M6 14l6-6 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.span>
                </button>
              </div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
