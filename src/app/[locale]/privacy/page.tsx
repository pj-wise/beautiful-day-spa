import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { privacySections } from '@/content/legal';
import { LegalPage } from '@/features/legal/LegalPage';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacyPage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/privacy', locale });
}

export default async function Page(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations('privacyPage');
  return <LegalPage title={t('title')} path="/privacy" sections={privacySections} locale={locale} />;
}
