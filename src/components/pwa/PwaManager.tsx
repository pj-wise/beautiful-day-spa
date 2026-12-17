'use client';

import { Serwist } from '@serwist/window';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { buttonClass } from '@/components/ui/button';
import { BlossomMark } from '@/components/botanical/BlossomMark';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const VISITS_KEY = 'bds-visits';
const DISMISS_KEY = 'bds-install-dismissed';
const DISMISS_DAYS = 45;

/**
 * Registers the service worker, offers a refresh when an update is waiting, and — only for
 * returning visitors who have browsed a few pages — shows a gentle install suggestion.
 */
export function PwaManager() {
  const t = useTranslations('pwa');
  const [updateReady, setUpdateReady] = useState(false);
  const [installEvt, setInstallEvt] = useState<BeforeInstallPromptEvent | null>(null);
  const swRef = useRef<Serwist | null>(null);
  const reloadRequested = useRef(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    const sw = new Serwist('/serwist/sw.js', { scope: '/', type: 'module' });
    swRef.current = sw;
    sw.addEventListener('waiting', () => setUpdateReady(true));
    // Reload only when the visitor asked for the update — never on the first install.
    sw.addEventListener('controlling', () => {
      if (reloadRequested.current) window.location.reload();
    });
    void sw.register();
  }, []);

  useEffect(() => {
    let visits = 0;
    try {
      const session = sessionStorage.getItem('bds-session');
      visits = Number(localStorage.getItem(VISITS_KEY) || '0');
      if (!session) {
        visits += 1;
        localStorage.setItem(VISITS_KEY, String(visits));
        sessionStorage.setItem('bds-session', '1');
      }
    } catch {
      return;
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      try {
        const dismissed = Number(localStorage.getItem(DISMISS_KEY) || '0');
        const recentlyDismissed = Date.now() - dismissed < DISMISS_DAYS * 864e5;
        // Never interrupt first-time visitors.
        if (visits < 2 || recentlyDismissed) return;
      } catch {
        return;
      }
      const evt = e as BeforeInstallPromptEvent;
      window.setTimeout(() => setInstallEvt(evt), 20000);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const dismissInstall = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setInstallEvt(null);
  };

  return (
    <>
      {updateReady ? (
        <div
          role="status"
          className="fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-md items-center justify-between gap-4 border border-stone bg-paper p-4 shadow-xl lg:bottom-6"
        >
          <p className="text-sm">{t('updateAvailable')}</p>
          <button
            type="button"
            className={buttonClass('secondary', 'sm')}
            onClick={() => {
              reloadRequested.current = true;
              swRef.current?.messageSkipWaiting();
            }}
          >
            {t('reload')}
          </button>
        </div>
      ) : null}
      {installEvt && !updateReady ? (
        <aside
          aria-labelledby="install-title"
          className="washi fixed inset-x-4 bottom-24 z-50 mx-auto max-w-md border border-stone p-5 shadow-[0_24px_50px_-24px_rgba(37,45,41,0.45)] lg:right-6 lg:bottom-6 lg:left-auto"
        >
          <button
            type="button"
            onClick={dismissInstall}
            className="absolute top-2 right-2 inline-flex min-h-11 min-w-11 items-center justify-center text-cedar"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{t('dismiss')}</span>
          </button>
          <div className="flex gap-4 pr-6">
            <BlossomMark className="h-10 w-10 shrink-0" petal="var(--color-rose)" center="var(--color-blossom)" />
            <div>
              <h2 id="install-title" className="font-display text-2xl">
                {t('installTitle')}
              </h2>
              <p className="mt-1 text-sm text-text-muted">{t('installBody')}</p>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  className={buttonClass('primary', 'sm')}
                  onClick={async () => {
                    await installEvt.prompt();
                    await installEvt.userChoice;
                    setInstallEvt(null);
                  }}
                >
                  {t('install')}
                </button>
                <button type="button" className={buttonClass('ghost', 'sm')} onClick={dismissInstall}>
                  {t('dismiss')}
                </button>
              </div>
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
}
