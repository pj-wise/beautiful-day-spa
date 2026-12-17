'use client';
import type { AnalyticsEvent, AnalyticsProviderId } from './events';

declare global {
  interface Window {
    plausible?: (name: string, opts?: { props?: Record<string, unknown> }) => void;
    umami?: { track: (name: string, data?: Record<string, unknown>) => void };
  }
}

const provider = (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || 'none') as AnalyticsProviderId;

/** Fire-and-forget. Never throws, never blocks navigation, no-ops when analytics is disabled. */
export function track<E extends AnalyticsEvent>(name: E['name'], props: E['props']): void {
  try {
    if (typeof window === 'undefined') return;
    if (navigator.doNotTrack === '1') return;
    if (provider === 'plausible') window.plausible?.(name, { props });
    else if (provider === 'umami') window.umami?.track(name, props);
    if (process.env.NODE_ENV === 'development') console.debug('[analytics]', name, props);
  } catch {
    /* analytics must never break the page */
  }
}
