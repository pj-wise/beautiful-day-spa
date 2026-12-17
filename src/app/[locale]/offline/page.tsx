import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import { BotanicalDivider } from '@/components/botanical/BotanicalDivider';
import { buttonClass } from '@/components/ui/button';
import { business } from '@/content/business';
import { telHref } from '@/lib/format';
import { initPage, type LocaleParams } from '@/lib/page';
import { RetryButton } from './RetryButton';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'offline' });
  return { title: t('metaTitle'), robots: { index: false, follow: false } };
}

/** Precached by the service worker and shown when a page can't be reached offline. */
export default async function OfflinePage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations();
  return (
    <section className="washi flex min-h-[85vh] items-center pt-28 pb-20">
      <div className="shell max-w-2xl text-center">
        <BlossomMark className="mx-auto h-12 w-12" petal="var(--color-sakura)" center="var(--color-rose)" />
        <h1 className="mt-8 font-display text-[length:var(--text-h1)]">{t('offline.title')}</h1>
        <p className="lede mx-auto mt-6">{t('offline.body')}</p>
        <BotanicalDivider className="my-10" />
        <p className="text-lg">{t('offline.call', { phone: business.phone.display })}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={telHref(business.phone.e164)} className={buttonClass('primary', 'lg')}>
            {t('cta.callNumber', { phone: business.phone.display })}
          </a>
          <RetryButton label={t('offline.retry')} />
        </div>
      </div>
    </section>
  );
}
