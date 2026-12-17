'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { BookingAction } from '@/components/booking/BookingAction';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { Logo } from '@/components/navigation/Logo';
import { MobileNav } from '@/components/navigation/MobileNav';
import { primaryNav } from '@/config/navigation';
import { Link, usePathname } from '@/i18n/navigation';

/**
 * Header: transparent over the home hero, settling into warm ivory once the visitor scrolls.
 * Text stays dark in both states — the hero's left side is always a calm ivory wash.
 */
export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const overlay = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = !overlay || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-700 ease-[var(--ease-garden)] ${
        solid ? 'bg-washi/92 shadow-[0_1px_0_var(--color-stone-light)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div
        className={`shell flex items-center justify-between gap-6 transition-[height] duration-700 ${solid ? 'h-[4.5rem]' : 'h-20 lg:h-24'}`}
      >
        <Link href="/" className="group/logo -m-1 p-1">
          <Logo />
          <span className="sr-only">{t('a11y.home')}</span>
        </Link>

        <nav aria-label={t('a11y.mainNav')} className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {primaryNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`draw-link inline-flex min-h-11 items-center px-2 text-[0.92rem] font-medium tracking-[0.02em] text-sumi hover:text-rose ${active ? '[background-size:100%_1px] text-rose' : ''}`}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <div className="hidden lg:block">
            <BookingAction mode="online" location="header" label={t('nav.book')} size="sm" />
          </div>
          <MobileNav tone="dark" />
        </div>
      </div>
    </header>
  );
}
