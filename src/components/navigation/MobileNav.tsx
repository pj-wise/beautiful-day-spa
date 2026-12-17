'use client';

import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BookingAction } from '@/components/booking/BookingAction';
import { CallLink, DirectionsLinks, TextLink } from '@/components/booking/ContactLinks';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import { footerExplore, primaryNav } from '@/config/navigation';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

const EASE = [0.65, 0, 0.35, 1] as const;

/** Lattice pattern evoking a shoji screen's kumiko frame. */
function ShojiPanel({ side }: { side: 'left' | 'right' }) {
  return (
    <div
      aria-hidden="true"
      className="washi absolute inset-y-0 w-1/2 border-cedar/30"
      style={{
        [side]: 0,
        borderRightWidth: side === 'left' ? 1 : 0,
        borderLeftWidth: side === 'right' ? 1 : 0,
        backgroundImage:
          "url('/art/washi.webp'), linear-gradient(to right, rgba(89,70,60,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(89,70,60,0.12) 1px, transparent 1px)",
        backgroundSize: '256px 256px, 25% 100%, 100% 72px',
      }}
    />
  );
}

/**
 * Full-screen mobile navigation inspired by sliding shoji screens.
 * Built on <dialog>: native focus containment, Escape to close, background made inert.
 */
export function MobileNav({ tone }: { tone: 'dark' | 'light' }) {
  const t = useTranslations();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const openMenu = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    setOpen(true);
  };

  const finishClose = useCallback(() => {
    dialogRef.current?.close();
    document.documentElement.style.overflow = '';
    triggerRef.current?.focus();
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  // Close on route change.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onCancel = (e: Event) => {
      e.preventDefault(); // animate out instead of snapping shut
      setOpen(false);
    };
    d.addEventListener('cancel', onCancel);
    return () => d.removeEventListener('cancel', onCancel);
  }, []);

  const panel = reduce ? { duration: 0 } : { duration: 0.75, ease: EASE };
  const ink = tone === 'dark' ? 'text-sumi' : 'text-washi';

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 ${ink} lg:hidden`}
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
        <span className="sr-only">{t('a11y.openMenu')}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={t('a11y.mobileNav')}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
      >
        <AnimatePresence onExitComplete={finishClose}>
          {open ? (
            <motion.div key="shoji" className="relative h-full w-full" initial="closed" animate="open" exit="closed">
              <motion.div
                className="absolute inset-0"
                variants={{ closed: { x: '-50%' }, open: { x: 0 } }}
                transition={panel}
              >
                <ShojiPanel side="left" />
              </motion.div>
              <motion.div
                className="absolute inset-0"
                variants={{ closed: { x: '50%' }, open: { x: 0 } }}
                transition={panel}
              >
                <ShojiPanel side="right" />
              </motion.div>

              <motion.div
                className="relative flex h-full flex-col overflow-y-auto px-6 pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))]"
                variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
                transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.4 }}
              >
                <div className="flex items-center justify-between">
                  <Link href="/" className="group/logo" onClick={closeMenu}>
                    <Logo />
                    <span className="sr-only">{t('a11y.home')}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={closeMenu}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center text-sumi"
                    autoFocus
                  >
                    <X className="h-6 w-6" aria-hidden="true" />
                    <span className="sr-only">{t('a11y.closeMenu')}</span>
                  </button>
                </div>

                <nav aria-label={t('a11y.mainNav')} className="mt-10">
                  <ul className="space-y-1">
                    {[{ key: 'home', href: '/' } as const, ...primaryNav].map((item, i) => (
                      <motion.li
                        key={item.href}
                        variants={{ closed: { opacity: 0, x: -12 }, open: { opacity: 1, x: 0 } }}
                        transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.5 + i * 0.06 }}
                      >
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={pathname === item.href ? 'page' : undefined}
                          className="flex min-h-12 items-baseline gap-4 py-1 font-display text-[2.1rem] text-sumi aria-[current=page]:text-rose"
                        >
                          <span aria-hidden="true" className="w-6 font-sans text-xs tracking-widest text-cedar/70">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          {t(`nav.${item.key}`)}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-8">
                  <BookingAction
                    mode="online"
                    location="mobile-menu"
                    label={t('cta.bookYourMoment')}
                    size="lg"
                    className="w-full [&>a]:w-full"
                  />
                </div>

                <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                  {footerExplore
                    .filter((f) => !primaryNav.some((p) => p.href === f.href))
                    .map((f) => (
                      <Link
                        key={f.href}
                        href={f.href}
                        onClick={closeMenu}
                        className="inline-flex min-h-11 items-center text-sumi hover:text-rose"
                      >
                        {t(`nav.${f.key}`)}
                      </Link>
                    ))}
                </div>

                <div className="rule my-6" />
                <div className="flex flex-wrap items-center gap-x-6 text-sumi">
                  <CallLink location="mobile-menu" />
                  <TextLink location="mobile-menu" />
                </div>
                <DirectionsLinks location="mobile-menu" className="text-sumi" />
                <div className="mt-6">
                  <LanguageSwitcher variant="inline" />
                </div>
                <BlossomMark
                  className="pointer-events-none absolute right-6 bottom-8 h-24 w-24 opacity-[0.08]"
                  petal="var(--color-rose)"
                />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </dialog>
    </>
  );
}
