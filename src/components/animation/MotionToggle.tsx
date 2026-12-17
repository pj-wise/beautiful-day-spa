'use client';

import { Pause, Play } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMotionPreference } from './MotionPreference';

/** WCAG 2.2.2: a visible control to pause persistent decorative animation. Hidden when motion is already reduced. */
export function MotionToggle({ className = '' }: { className?: string }) {
  const t = useTranslations('a11y');
  const { paused, setPaused, reducedMotion } = useMotionPreference();
  if (reducedMotion) return null;
  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      aria-pressed={paused}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-cedar/25 bg-washi/80 px-3 text-xs font-semibold tracking-wide text-cedar backdrop-blur-sm transition hover:border-cedar/50 hover:bg-washi ${className}`}
    >
      {paused ? (
        <Play className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{paused ? t('playMotion') : t('pauseMotion')}</span>
    </button>
  );
}
