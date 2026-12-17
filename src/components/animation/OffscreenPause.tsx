'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Marks its subtree `data-offscreen="true"` while scrolled out of view so the CSS ambient
 * animations inside (tree sway, light) pause and stop costing compositor time.
 */
export function OffscreenPause({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.offscreen = entry?.isIntersecting ? 'false' : 'true';
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-decorative aria-hidden="true" className={className}>
      {children}
    </div>
  );
}
