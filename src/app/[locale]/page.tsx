import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/JsonLd';
import { Hero } from '@/features/home/Hero';
import { Acupuncture, Couples, Discovery, FinalCta, Gift, Intro, Menu, Story, Visit } from '@/features/home/sections';
import { getContent } from '@/integrations/cms';
import type { Locale } from '@/i18n/locales';
import { localBusinessJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    ...pageMetadata({ title: t('homeTitle'), description: t('homeDescription'), path: '/', locale }),
    title: { absolute: t('homeTitle') },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getContent();
  const [treatments, enhancements] = await Promise.all([content.getTreatments(), content.getEnhancements()]);

  return (
    <>
      <JsonLd data={localBusinessJsonLd(locale)} />
      <Hero />
      <Intro />
      <Discovery treatments={treatments} />
      <Menu treatments={treatments} enhancements={enhancements} />
      <Couples />
      <Acupuncture />
      <Story />
      <Gift />
      <Visit />
      <FinalCta />
    </>
  );
}
