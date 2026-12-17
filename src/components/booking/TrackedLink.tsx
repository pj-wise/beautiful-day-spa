'use client';

import type { AnchorHTMLAttributes } from 'react';
import { track } from '@/integrations/analytics/track';
import type { AnalyticsEvent } from '@/integrations/analytics/events';

type Props<E extends AnalyticsEvent> = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: E['name'];
  eventProps: E['props'];
  external?: boolean;
};

/** A plain anchor that records a privacy-safe analytics event on click. */
export function TrackedLink<E extends AnalyticsEvent>({
  event,
  eventProps,
  external,
  onClick,
  children,
  ...rest
}: Props<E>) {
  return (
    <a
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      onClick={(e) => {
        track(event, eventProps);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
