'use client';

import { buttonClass } from '@/components/ui/button';

export function RetryButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.location.reload()} className={buttonClass('secondary', 'lg')}>
      {label}
    </button>
  );
}
