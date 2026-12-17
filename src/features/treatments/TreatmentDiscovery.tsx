'use client';

import { ArrowRight, Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from '@/i18n/navigation';
import type { TreatmentCategory } from '@/content/types';
import { track } from '@/integrations/analytics/track';
import type { TreatmentCard } from './view-models';

type Props = {
  categories: Array<{ id: TreatmentCategory; label: string; description: string; items: TreatmentCard[] }>;
  /** Pre-rendered artwork per category (server components passed through as nodes). */
  art: Partial<Record<TreatmentCategory, React.ReactNode>>;
};

/**
 * "What does today call for?" — choose a feeling, see the matching treatments.
 * WAI-ARIA tabs pattern with automatic activation; all panels are server-rendered into the
 * DOM so content remains available to search engines and no-JS visitors (hidden, not absent).
 */
export function TreatmentDiscovery({ categories, art }: Props) {
  const t = useTranslations();
  const reduce = useReducedMotion();
  const base = useId();
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (i: number, focus = false) => {
    const n = (i + categories.length) % categories.length;
    setActive(n);
    setTouched(true);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: categories.length - 1,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={t('home.discovery.title')}
        onKeyDown={onKey}
        className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
      >
        {categories.map((c, i) => {
          const selected = i === active;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${c.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${c.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`group relative shrink-0 snap-start text-left transition-colors duration-500 lg:border-b lg:border-stone lg:py-6 lg:pl-8 ${
                selected ? 'text-sumi' : 'text-text-muted hover:text-sumi'
              } min-h-11 rounded-full border border-stone px-5 py-2.5 aria-selected:border-rose aria-selected:bg-rose aria-selected:text-white lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-0 lg:aria-selected:border-stone lg:aria-selected:bg-transparent lg:aria-selected:text-sumi`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-1/2 left-0 hidden h-px -translate-y-1/2 bg-rose transition-all duration-700 ease-[var(--ease-garden)] lg:block ${selected ? 'w-5' : 'w-0 group-hover:w-2.5'}`}
              />
              <span className="block font-display text-lg whitespace-nowrap lg:text-[1.7rem] lg:whitespace-normal">
                {c.label}
              </span>
              <span
                className={`mt-1 hidden text-sm leading-relaxed transition-opacity duration-500 lg:block ${selected ? 'opacity-100' : 'opacity-70'}`}
              >
                {c.description}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative lg:col-span-8">
        {categories.map((c, i) => {
          const selected = i === active;
          return (
            <div
              key={c.id}
              role="tabpanel"
              id={`${base}-panel-${c.id}`}
              aria-labelledby={`${base}-tab-${c.id}`}
              hidden={!selected}
              tabIndex={0}
              className="focus-visible:outline-offset-8"
            >
              <motion.div
                key={selected ? `${c.id}-active` : c.id}
                initial={reduce || !selected || !touched ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
                className="grid gap-8 md:grid-cols-5"
              >
                <div className="frame relative hidden aspect-[4/5] overflow-hidden md:col-span-2 md:block">
                  {art[c.id]}
                </div>
                <ul className="divide-y divide-stone border-y border-stone md:col-span-3">
                  {c.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        onClick={() => track('treatment_select', { treatment: item.slug, location: 'discovery' })}
                        className="group/item flex items-start justify-between gap-6 py-6"
                      >
                        <span className="min-w-0">
                          <span className="block font-display text-[length:var(--text-h3)] leading-tight text-sumi transition-colors duration-500 group-hover/item:text-rose">
                            {item.name}
                          </span>
                          <span className="mt-1.5 block text-[0.95rem] text-text-muted">{item.tagline}</span>
                          <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cedar">
                            {item.durationLabel ? (
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                {t('price.minutes', { count: item.durationLabel })}
                              </span>
                            ) : null}
                            {item.fromCash ? (
                              <span>
                                {t('home.discovery.from')}{' '}
                                <strong className="font-semibold text-sumi">{item.fromCash}</strong>{' '}
                                {t('home.discovery.cashShort')}
                              </span>
                            ) : item.priceNote ? (
                              <span>{item.priceNote}</span>
                            ) : null}
                            <span className="text-text-muted">
                              ·{' '}
                              {t(
                                `booking.mode${item.bookingMode === 'online' ? 'Online' : item.bookingMode === 'call' ? 'Call' : item.bookingMode === 'call-or-text' ? 'CallOrText' : 'Availability'}`,
                              )}
                            </span>
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone text-sumi transition-all duration-500 group-hover/item:border-rose group-hover/item:bg-rose group-hover/item:text-white"
                        >
                          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover/item:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
