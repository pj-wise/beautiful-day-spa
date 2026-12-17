import { getTranslations } from 'next-intl/server';
import { BotanicalDivider } from '@/components/botanical/BotanicalDivider';
import { buttonClass } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations();
  return (
    <section className="washi flex min-h-[80vh] items-center pt-28 pb-20">
      <div className="shell text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-6 font-display text-[length:var(--text-h1)]">{t('notFound.title')}</h1>
        <p className="lede measure mx-auto mt-6">{t('notFound.body')}</p>
        <BotanicalDivider className="my-10" />
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className={buttonClass('primary')}>
            {t('notFound.home')}
          </Link>
          <Link href="/massage-therapy" className={buttonClass('secondary')}>
            {t('cta.exploreTreatments')}
          </Link>
          <Link href="/contact" className={buttonClass('ghost')}>
            {t('nav.contact')}
          </Link>
        </div>
      </div>
    </section>
  );
}
