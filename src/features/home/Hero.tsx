import { getTranslations } from 'next-intl/server';
import { OffscreenPause } from '@/components/animation/OffscreenPause';
import { MotionToggle } from '@/components/animation/MotionToggle';
import { BookingAction } from '@/components/booking/BookingAction';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import { PetalField } from '@/components/botanical/PetalField';
import { srcSet, TRANSPARENT_PIXEL } from '@/components/botanical/ArtImage';
import { buttonClass } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

const DESKTOP = [1280, 1920, 2400];
const MOBILE = [640, 828, 1080];
const MQ_MOBILE = '(max-width: 767px)';

/** A desktop-only art layer; phones receive a 1px placeholder so nothing extra is downloaded. */
function DesktopLayer({ name, className }: { name: string; className: string }) {
  return (
    <picture>
      <source media={MQ_MOBILE} srcSet={TRANSPARENT_PIXEL} />
      <source type="image/avif" srcSet={srcSet(name, DESKTOP, 'avif')} sizes="100vw" />
      <source type="image/webp" srcSet={srcSet(name, DESKTOP, 'webp')} sizes="100vw" />
      <img src={`/art/${name}-1920.webp`} alt="" width={2400} height={1400} decoding="async" className={className} />
    </picture>
  );
}

export async function Hero() {
  const t = await getTranslations();
  const layer = 'absolute inset-0 h-full w-full object-cover object-[50%_0%] md:object-[78%_100%]';

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-washi"
    >
      {/* ── Garden environment (decorative) ───────────────────────────── */}
      <OffscreenPause className="absolute inset-0 -z-10">
        <picture>
          <source media={MQ_MOBILE} type="image/avif" srcSet={srcSet('hero-mobile', MOBILE, 'avif')} sizes="100vw" />
          <source media={MQ_MOBILE} type="image/webp" srcSet={srcSet('hero-mobile', MOBILE, 'webp')} sizes="100vw" />
          <source type="image/avif" srcSet={srcSet('hero-garden', DESKTOP, 'avif')} sizes="100vw" />
          <source type="image/webp" srcSet={srcSet('hero-garden', DESKTOP, 'webp')} sizes="100vw" />
          <img
            src="/art/hero-garden-1920.webp"
            alt=""
            width={2400}
            height={1400}
            fetchPriority="high"
            decoding="async"
            className={layer}
          />
        </picture>

        <div className="parallax-slow absolute inset-0">
          <div className="anim-sway absolute inset-0">
            <DesktopLayer name="hero-tree" className={layer} />
          </div>
        </div>

        {/* Very slow shift of morning light through the canopy */}
        <div className="anim-daylight absolute inset-0 bg-[radial-gradient(60%_55%_at_72%_18%,rgba(255,243,220,0.55),transparent_70%)]" />

        <PetalField
          source={{ x: 0.5, y: 0.02, w: 0.48, h: 0.55 }}
          avoid={{ x: 0, y: 0.18, w: 0.47, h: 0.75 }}
          density={{ desktop: 24, mobile: 8 }}
        />

        <div className="parallax-fast absolute inset-0">
          <div className="anim-sway-front absolute inset-0">
            <DesktopLayer name="hero-tree-front" className={layer} />
          </div>
        </div>

        {/* Ivory wash guarantees text contrast independent of the artwork */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-washi)_0%,var(--color-washi)_38%,rgba(248,245,238,0.86)_52%,rgba(248,245,238,0)_70%)] md:bg-[linear-gradient(90deg,var(--color-washi)_0%,rgba(248,245,238,0.94)_28%,rgba(248,245,238,0.7)_42%,rgba(248,245,238,0)_58%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-washi via-washi/70 to-transparent" />
      </OffscreenPause>

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div className="shell flex flex-1 flex-col justify-end pt-28 pb-28 md:justify-center md:pt-32 md:pb-24">
        <div className="max-w-[34rem] lg:max-w-[38rem]">
          <p className="eyebrow flex items-center gap-3">
            <BlossomMark className="h-4 w-4" petal="var(--color-rose)" />
            {t('home.hero.eyebrow')}
          </p>
          <h1 id="hero-title" className="mt-6 font-display text-[length:var(--text-display)] text-sumi">
            <span className="block">{t('home.hero.titleA')}</span>
            <span className="block text-rose italic md:pl-[0.6em]">{t('home.hero.titleB')}</span>
          </h1>
          <p className="lede mt-7 max-w-md text-sumi-soft">{t('home.hero.lede')}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <BookingAction mode="online" location="hero" label={t('cta.bookYourMoment')} size="lg" />
            <Link href="/#treatments" className={buttonClass('secondary', 'lg')}>
              {t('cta.exploreTreatments')}
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem] font-medium text-cedar">
            {(['family', 'certified', 'fullHour'] as const).map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-sakura" />
                {t(`trust.${k}`)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pointer-events-none absolute right-4 bottom-24 z-10 md:right-8 md:bottom-8">
        <MotionToggle className="pointer-events-auto" />
      </div>
    </section>
  );
}
