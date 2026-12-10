import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getEngine, type MusicState } from './audio';

interface MusicContextValue extends MusicState {
  toggle: () => void;
  play: () => void;
  pause: () => void;
  setVolume: (v: number) => void;
  seek: (r: number) => void;
  engine: ReturnType<typeof getEngine>;
}

const MusicContext = createContext<MusicContextValue | null>(null);

const initial: MusicState = {
  playing: false,
  mode: 'ambient',
  status: 'idle',
  current: 0,
  duration: 0,
  volume: 0.72,
  level: 0,
};

export function MusicProvider({ children }: { children: ReactNode }) {
  const engine = useMemo(() => getEngine(), []);
  const [state, setState] = useState<MusicState>(initial);

  useEffect(() => {
    const unsub = engine.subscribe(setState);
    const id = window.setInterval(() => {
      if (engine.playing) setState(engine.snapshot());
    }, 500);
    return () => {
      unsub();
      window.clearInterval(id);
    };
  }, [engine]);

  const play = useCallback(() => {
    void engine.play();
  }, [engine]);
  const pause = useCallback(() => engine.pause(), [engine]);
  const toggle = useCallback(() => {
    if (engine.playing) engine.pause();
    else void engine.play();
  }, [engine]);

  const value = useMemo<MusicContextValue>(
    () => ({
      ...state,
      engine,
      play,
      pause,
      toggle,
      setVolume: (v: number) => engine.setVolume(v),
      seek: (r: number) => engine.seek(r),
    }),
    [state, engine, play, pause, toggle]
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside MusicProvider');
  return ctx;
}
