'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'bds-motion';

type Ctx = {
  /** True when decorative animation may run: no reduced-motion preference and not paused. */
  motionEnabled: boolean;
  reducedMotion: boolean;
  paused: boolean;
  setPaused: (paused: boolean) => void;
};

const MotionContext = createContext<Ctx>({
  motionEnabled: false,
  reducedMotion: true,
  paused: false,
  setPaused: () => {},
});

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  // Server render assumes reduced motion, so no decorative canvas is ever server-rendered.
  const reducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => true,
  );
  const [paused, setPausedState] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate a persisted preference after mount
      if (localStorage.getItem(STORAGE_KEY) === 'paused') setPausedState(true);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'paused' : 'auto';
  }, [paused]);

  const setPaused = useCallback((next: boolean) => {
    setPausedState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'paused' : 'auto');
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({ motionEnabled: !reducedMotion && !paused, reducedMotion, paused, setPaused }),
    [reducedMotion, paused, setPaused],
  );
  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export const useMotionPreference = () => useContext(MotionContext);

/** Inline, render-blocking snippet that applies a saved "paused" preference before first paint. */
export const motionBootScript = `try{if(localStorage.getItem('${STORAGE_KEY}')==='paused')document.documentElement.dataset.motion='paused'}catch(e){}`;
