'use client';

import { Gift, MapPin, MessageSquareText, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { business, mapLinks } from '@/content/business';
import { bookingProvider } from '@/integrations/booking';
import { track } from '@/integrations/analytics/track';
import { smsHref, telHref } from '@/lib/format';
import { buttonClass, type ButtonSize, type ButtonVariant } from '@/components/ui/button';
import { ExternalMark } from '@/components/ui/ExternalMark';
import type { Locale } from '@/i18n/locales';

const linkCls = 'draw-link inline-flex min-h-11 items-center gap-2 font-semibold';

export function CallLink({
  location,
  className = linkCls,
  showNumber = true,
}: {
  location: string;
  className?: string;
  showNumber?: boolean;
}) {
  const t = useTranslations('cta');
  return (
    <a
      href={telHref(business.phone.e164)}
      className={className}
      onClick={() => track('phone_call_click', { location })}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{showNumber ? business.phone.display : t('call')}</span>
    </a>
  );
}

export function TextLink({ location, className = linkCls }: { location: string; className?: string }) {
  const t = useTranslations('cta');
  return (
    <a
      href={smsHref(business.phone.e164)}
      className={className}
      onClick={() => track('text_message_click', { location })}
    >
      <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{t('text')}</span>
    </a>
  );
}

export function DirectionsLinks({ location, className = '' }: { location: string; className?: string }) {
  const t = useTranslations();
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-6 gap-y-1 ${className}`}>
      <a
        href={mapLinks.google}
        target="_blank"
        rel="noopener"
        className={`group/btn ${linkCls}`}
        onClick={() => track('directions_click', { location, provider: 'google' })}
      >
        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t('cta.googleMaps')}</span>
        <ExternalMark label={t('a11y.opensInNewTab')} />
      </a>
      <a
        href={mapLinks.apple}
        target="_blank"
        rel="noopener"
        className={`group/btn ${linkCls}`}
        onClick={() => track('directions_click', { location, provider: 'apple' })}
      >
        <span>{t('cta.appleMaps')}</span>
        <ExternalMark label={t('a11y.opensInNewTab')} />
      </a>
    </span>
  );
}

export function GiftCertificateButton({
  location,
  variant = 'primary',
  size = 'md',
  className = '',
}: {
  location: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <a
      href={bookingProvider.giftCertificateUrl({ locale: locale as Locale })}
      target="_blank"
      rel="noopener"
      className={buttonClass(variant, size, className)}
      data-gift="link"
      onClick={() => track('gift_certificate_click', { location })}
    >
      <Gift className="h-4 w-4" aria-hidden="true" />
      <span>{t('cta.buyGift')}</span>
      <ExternalMark label={t('a11y.opensInNewTab')} />
    </a>
  );
}
