'use client';

import { MapPinned } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { mapLinks, parking } from '@/content/business';
import { track } from '@/integrations/analytics/track';
import { buttonClass } from '@/components/ui/button';

/**
 * Privacy-friendly map: shows the spa's own parking map until the visitor chooses to load the
 * interactive Google map (no third-party request before that choice).
 */
export function LazyMap({ className = '' }: { className?: string }) {
  const t = useTranslations('contactPage');
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`frame relative overflow-hidden bg-paper ${className}`}>
      {loaded ? (
        <iframe
          title={t('mapFrameTitle')}
          src={mapLinks.embed}
          className="aspect-[4/3] h-auto w-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="relative">
          <Image
            src={parking.mapImage}
            alt={t('parkingMapAlt')}
            width={1067}
            height={800}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-auto w-full"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 bg-gradient-to-t from-washi via-washi/95 to-transparent p-5 pt-12 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-xs text-text-muted">{t('mapNotice')}</p>
            <button
              type="button"
              className={buttonClass('secondary', 'sm', 'bg-washi')}
              onClick={() => {
                setLoaded(true);
                track('map_load', {});
              }}
            >
              <MapPinned className="h-4 w-4" aria-hidden="true" />
              {t('mapLoad')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
