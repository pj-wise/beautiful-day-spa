'use client';

import { MessageSquareText, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { business } from '@/content/business';
import type { BookingMode, TreatmentSlug } from '@/content/types';
import { bookingProvider } from '@/integrations/booking';
import { track } from '@/integrations/analytics/track';
import { smsHref, telHref } from '@/lib/format';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { buttonClass, type ButtonSize, type ButtonVariant } from '@/components/ui/button';
import { ExternalMark } from '@/components/ui/ExternalMark';
import type { Locale } from '@/i18n/locales';

type Props = {
  mode: BookingMode;
  treatment?: TreatmentSlug;
  /** Analytics location label, e.g. "hero", "menu", "treatment-page". */
  location: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  showSecondary?: boolean;
};

/**
 * The single booking call-to-action. Resolves to the verified online booking provider for
 * online-bookable services, or to a phone / text action for services the spa books by phone.
 * Never simulates availability or confirms appointments.
 */
export function BookingAction({
  mode,
  treatment,
  location,
  label,
  variant = 'primary',
  size = 'md',
  className = '',
  showSecondary = false,
}: Props) {
  const t = useTranslations();
  const locale = useLocale();
  const online = useOnlineStatus();
  const tel = telHref(business.phone.e164);

  if (mode === 'online' && online) {
    return (
      <span className={`inline-flex flex-wrap items-center gap-3 ${className}`}>
        <a
          href={bookingProvider.bookingUrl({ treatment, locale: locale as Locale })}
          target="_blank"
          rel="noopener"
          className={buttonClass(variant, size)}
          data-booking="online"
          onClick={() => track('booking_cta_click', { location, treatment, mode })}
        >
          <span>{label ?? t('cta.bookNow')}</span>
          <ExternalMark label={t('a11y.opensInNewTab')} />
        </a>
        {showSecondary ? (
          <a
            href={tel}
            className="draw-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sumi"
            onClick={() => track('phone_call_click', { location })}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t('cta.callNumber', { phone: business.phone.display })}
          </a>
        ) : null}
      </span>
    );
  }

  const phoneLabel =
    mode === 'online' // offline fallback
      ? t('cta.callToBook')
      : mode === 'call-or-text'
        ? t('cta.callOrText')
        : mode === 'availability-only'
          ? t('cta.askAvailability')
          : t('cta.callToBook');

  return (
    <span className={`inline-flex flex-col items-start gap-2 ${className}`}>
      <span className="inline-flex flex-wrap items-center gap-3">
        <a
          href={tel}
          className={buttonClass(variant, size)}
          data-booking={mode === 'online' ? 'offline-fallback' : mode}
          onClick={() => {
            track('booking_cta_click', { location, treatment, mode });
            track('phone_call_click', { location });
          }}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{label && mode !== 'online' ? label : phoneLabel}</span>
          <span className="sr-only">{business.phone.display}</span>
        </a>
        {mode === 'call-or-text' || mode === 'call' ? (
          <a
            href={smsHref(business.phone.e164)}
            className="draw-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sumi"
            onClick={() => track('text_message_click', { location })}
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            {t('cta.text')}
          </a>
        ) : null}
      </span>
      {!online && mode === 'online' ? (
        <span role="status" className="text-sm text-text-muted">
          {t('booking.offline', { phone: business.phone.display })}
        </span>
      ) : null}
    </span>
  );
}
