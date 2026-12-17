import { getLocale } from 'next-intl/server';
import { getContent } from '@/integrations/cms';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/locales';

/** Renders only while an announcement is active (managed in content/CMS). */
export async function AnnouncementBar() {
  const locale = (await getLocale()) as Locale;
  const [a] = await getContent().getActiveAnnouncements();
  if (!a) return null;
  return (
    <div className="relative z-50 bg-sumi text-washi">
      <p className="shell flex min-h-10 flex-wrap items-center justify-center gap-x-3 py-2 text-center text-sm">
        <span>{a.message[locale]}</span>
        {a.link ? (
          <Link href={a.link.href} className="ink-link font-semibold text-blossom">
            {a.link.label[locale]}
          </Link>
        ) : null}
      </p>
    </div>
  );
}
