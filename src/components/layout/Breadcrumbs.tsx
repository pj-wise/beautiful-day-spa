import { ChevronRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { JsonLd } from '@/components/seo/JsonLd';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/locales';
import { breadcrumbJsonLd } from '@/lib/jsonld';

export async function Breadcrumbs({ items }: { items: Array<{ name: string; path: string }> }) {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const all = [{ name: t('nav.home'), path: '/' }, ...items];
  return (
    <>
      <nav aria-label={t('a11y.breadcrumb')} className="text-sm text-text-muted">
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1">
                {i > 0 ? <ChevronRight className="h-3.5 w-3.5 text-cedar-soft" aria-hidden="true" /> : null}
                {last ? (
                  <span aria-current="page" className="text-sumi">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="draw-link inline-flex min-h-11 items-center hover:text-rose sm:min-h-0"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(all, locale)} />
    </>
  );
}
