'use client';

import { Check, ChevronDown, Languages } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { localeLabels, locales, type Locale } from '@/i18n/locales';
import { track } from '@/integrations/analytics/track';

/** Accessible language disclosure. Languages are always shown by name, never by flag. */
export function LanguageSwitcher({
  tone = 'dark',
  variant = 'dropdown',
}: {
  tone?: 'dark' | 'light';
  variant?: 'dropdown' | 'inline';
}) {
  const t = useTranslations('a11y');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Keep the visitor on the same page in the new language.
  const href = pathname;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'inline') {
    return (
      <nav aria-label={t('languageSelector')}>
        <ul className="flex flex-wrap items-center gap-x-1 text-sm">
          {locales.map((l, i) => (
            <li key={l} className="flex items-center">
              {i > 0 ? (
                <span aria-hidden="true" className="px-2 text-stone">
                  |
                </span>
              ) : null}
              <Link
                href={href}
                locale={l}
                lang={l}
                hrefLang={l}
                aria-current={l === locale ? 'true' : undefined}
                onClick={() => l !== locale && track('language_change', { from: locale, to: l })}
                className={`inline-flex min-h-11 items-center px-1 ${l === locale ? 'font-semibold text-rose underline decoration-sakura decoration-2 underline-offset-8' : 'text-sumi hover:text-rose'}`}
              >
                {localeLabels[l]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  const ink = tone === 'dark' ? 'text-sumi' : 'text-washi';
  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold ${ink} hover:text-rose`}
      >
        <Languages className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">{t('languageSelector')}: </span>
        <span lang={locale}>{localeLabels[locale]}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: -6, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, y: -4, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="washi absolute right-0 z-50 mt-2 w-48 border border-stone p-1.5 shadow-[0_18px_40px_-20px_rgba(37,45,41,0.35)]"
          >
            <ul className="divide-y divide-stone-light">
              {locales.map((l) => (
                <li key={l}>
                  <Link
                    href={href}
                    locale={l}
                    lang={l}
                    hrefLang={l}
                    aria-current={l === locale ? 'true' : undefined}
                    onClick={() => {
                      if (l !== locale) track('language_change', { from: locale, to: l });
                      setOpen(false);
                    }}
                    className="flex min-h-11 items-center justify-between px-3 text-sm text-sumi hover:bg-blossom-50 hover:text-rose"
                  >
                    <span>{localeLabels[l]}</span>
                    {l === locale ? <Check className="h-4 w-4 text-rose" aria-hidden="true" /> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
