'use client';

import { CalendarHeart, MapPin, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { business, mapLinks } from '@/content/business';
import { bookingProvider } from '@/integrations/booking';
import { track } from '@/integrations/analytics/track';
import { telHref } from '@/lib/format';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import type { Locale } from '@/i18n/locales';

/**
 * Persistent mobile actions: Call · Directions · Book Now. Respects the safe area; the page
 * reserves equal space at the bottom (see layout) so it never covers content.
 */
export function MobileActionBar() {
  const t = useTranslations();
  const locale = useLocale();
  const online = useOnlineStatus();
  const item =
    'flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[0.72rem] font-semibold tracking-wide';
  return (
    <nav
      aria-label={t('a11y.mobileActions')}
      className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-stone bg-washi/95 backdrop-blur-md lg:hidden"
    >
      <div className="flex items-stretch">
        <a
          href={telHref(business.phone.e164)}
          className={`${item} text-sumi`}
          onClick={() => track('phone_call_click', { location: 'mobile-bar' })}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          {t('cta.call')}
        </a>
        <a
          href={mapLinks.google}
          target="_blank"
          rel="noopener"
          className={`${item} border-x border-stone-light text-sumi`}
          onClick={() => track('directions_click', { location: 'mobile-bar', provider: 'google' })}
        >
          <MapPin className="h-5 w-5" aria-hidden="true" />
          {t('cta.directions')}
          <span className="sr-only">{t('a11y.opensInNewTab')}</span>
        </a>
        {online ? (
          <a
            href={bookingProvider.bookingUrl({ locale: locale as Locale })}
            target="_blank"
            rel="noopener"
            className={`${item} bg-rose text-white`}
            onClick={() => track('booking_cta_click', { location: 'mobile-bar', mode: 'online' })}
          >
            <CalendarHeart className="h-5 w-5" aria-hidden="true" />
            {t('cta.bookNow')}
            <span className="sr-only">{t('a11y.opensInNewTab')}</span>
          </a>
        ) : (
          <a href={telHref(business.phone.e164)} className={`${item} bg-rose text-white`}>
            <Phone className="h-5 w-5" aria-hidden="true" />
            {t('cta.callToBook')}
          </a>
        )}
      </div>
    </nav>
  );
}
