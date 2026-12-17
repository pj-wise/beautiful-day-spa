import { getLocale, getTranslations } from 'next-intl/server';
import { MotionToggle } from '@/components/animation/MotionToggle';
import { CallLink, DirectionsLinks, TextLink } from '@/components/booking/ContactLinks';
import { BranchLinework } from '@/components/botanical/BranchLinework';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { Logo } from '@/components/navigation/Logo';
import { footerExplore, legalNav } from '@/config/navigation';
import { business, openingHours } from '@/content/business';
import { Link } from '@/i18n/navigation';
import { localeTags, type Locale } from '@/i18n/locales';
import { formatTime, hasUniformHours, upcomingClosures } from '@/lib/hours';

export async function SiteFooter() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const tag = localeTags[locale];
  const first = openingHours[0]!;
  const closures = upcomingClosures();
  const dateFmt = new Intl.DateTimeFormat(tag, { month: 'short', day: 'numeric' });

  return (
    <footer className="washi-deep relative overflow-hidden border-t border-stone pb-24 lg:pb-0">
      <BranchLinework side="right" className="absolute -top-2 right-0 hidden w-[24rem] opacity-60 xl:block" />
      <div className="shell relative grid gap-12 py-16 md:grid-cols-12 lg:py-24">
        <div className="md:col-span-6 lg:col-span-3">
          <Link href="/" className="group/logo inline-block">
            <Logo />
            <span className="sr-only">{t('a11y.home')}</span>
          </Link>
          <p className="mt-6 max-w-xs text-text-muted">{t('footer.tagline')}</p>
          <p className="mt-8 max-w-xs font-display text-xl text-cedar italic">“{t('footer.motto')}”</p>
        </div>

        <div className="md:col-span-6 lg:col-span-3">
          <h2 className="eyebrow mb-5">{t('footer.visit')}</h2>
          <address className="not-italic">
            {business.address.street}
            <br />
            {business.address.city}, {business.address.region} {business.address.postalCode}
          </address>
          <div className="mt-3 flex flex-col items-start text-sumi">
            <CallLink location="footer" />
            <TextLink location="footer" />
          </div>
          <DirectionsLinks location="footer" className="mt-1 text-sumi" />
        </div>

        <div className="md:col-span-6 lg:col-span-3">
          <h2 className="eyebrow mb-5">{t('footer.hours')}</h2>
          {hasUniformHours() ? (
            <p>
              {t('home.visit.everyDay')}
              <br />
              {formatTime(first.opens, tag)} – {formatTime(first.closes, tag)}
            </p>
          ) : null}
          <ul className="mt-4 space-y-1 text-sm text-text-muted">
            {closures.map((c) => (
              <li key={c.id}>
                {t('home.visit.closedOn', { holiday: c.name[locale] })} · {dateFmt.format(c.date)}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={t('a11y.footerNav')} className="md:col-span-6 lg:col-span-3">
          <h2 className="eyebrow mb-5">{t('footer.explore')}</h2>
          <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-1">
            {footerExplore.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="draw-link inline-flex min-h-11 items-center text-sumi hover:text-rose md:min-h-9"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="shell relative flex flex-col gap-4 border-t border-stone py-8 text-sm text-text-muted lg:flex-row lg:items-center lg:justify-between">
        <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {legalNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="draw-link inline-flex min-h-11 items-center hover:text-rose"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
          <a
            href={business.social.facebook}
            target="_blank"
            rel="noopener"
            className="draw-link inline-flex min-h-11 items-center hover:text-rose"
          >
            {t('footer.facebook')}
            <span className="sr-only"> {t('a11y.opensInNewTab')}</span>
          </a>
          <LanguageSwitcher variant="inline" />
          <MotionToggle />
        </div>
      </div>
    </footer>
  );
}
