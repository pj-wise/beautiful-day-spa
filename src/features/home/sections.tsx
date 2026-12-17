import { Car, Clock, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { BookingAction } from '@/components/booking/BookingAction';
import { BookingNotes } from '@/components/booking/BookingNotes';
import { CallLink, DirectionsLinks, GiftCertificateButton, TextLink } from '@/components/booking/ContactLinks';
import { ArtImage } from '@/components/botanical/ArtImage';
import { BotanicalDivider } from '@/components/botanical/BotanicalDivider';
import { BranchLinework } from '@/components/botanical/BranchLinework';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import { PetalField } from '@/components/botanical/PetalField';
import { buttonClass } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { business, openingHours, parking } from '@/content/business';
import type { Enhancement, Treatment } from '@/content/types';
import { getTreatment } from '@/content/treatments';
import { CertificateCard } from '@/features/gift/CertificateCard';
import { PriceMenu } from '@/features/treatments/PriceMenu';
import { TreatmentDiscovery } from '@/features/treatments/TreatmentDiscovery';
import { categoryOrder, toCard } from '@/features/treatments/view-models';
import { Link } from '@/i18n/navigation';
import { localeTags, type Locale } from '@/i18n/locales';
import { formatTime, hasUniformHours, upcomingClosures } from '@/lib/hours';
import { LazyMap } from '@/features/visit/LazyMap';

export async function Intro() {
  const t = await getTranslations('home.intro');
  return (
    <section aria-labelledby="intro-title" className="relative overflow-hidden py-[clamp(5rem,10vw,9rem)]">
      <BranchLinework side="right" className="absolute -top-4 right-0 w-[min(30rem,70vw)] opacity-80" />
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2 id="intro-title" className="mt-5 font-display text-[length:var(--text-h1)]">
            {t('title')}
          </h2>
        </div>
        <div className="reveal-delay space-y-6 text-[1.075rem] leading-[1.8] lg:col-span-6 lg:col-start-7 lg:pt-16">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-rose">
            {t('p1')}
          </p>
          <p>{t('p2')}</p>
          <p className="flex items-center gap-3 border-t border-stone pt-6 text-sm font-medium text-cedar">
            <BlossomMark className="h-5 w-5 shrink-0" petal="var(--color-sakura)" />
            {t('note')}
          </p>
        </div>
      </div>
    </section>
  );
}

export async function Discovery({ treatments }: { treatments: Treatment[] }) {
  const t = await getTranslations('home.discovery');
  const locale = (await getLocale()) as Locale;
  const artFor = {
    relaxation: 'blossom',
    therapeutic: 'garden',
    traditional: 'ink',
    acupuncture: 'ink',
    couples: 'couples-room',
  } as const;
  const categories = categoryOrder
    .map((id) => ({
      id,
      label: t(`categories.${id}.label`),
      description: t(`categories.${id}.description`),
      items: treatments.filter((x) => x.category === id).map((x) => toCard(x, locale)),
    }))
    .filter((c) => c.items.length > 0);
  const art = Object.fromEntries(
    categories.map((c) => [
      c.id,
      <ArtImage
        key={c.id}
        art={artFor[c.id]}
        sizes="(min-width: 1024px) 26vw, 40vw"
        className={`h-full w-full ${artFor[c.id] === 'couples-room' ? 'object-cover' : 'object-cover'}`}
      />,
    ]),
  );

  return (
    <section
      id="treatments"
      aria-labelledby="discovery-title"
      className="washi-deep scroll-mt-20 py-[clamp(5rem,10vw,8.5rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="discovery-title"
          eyebrow={t('eyebrow')}
          title={t('title')}
          lede={t('lede')}
          className="reveal mb-14 max-w-3xl"
        />
        <TreatmentDiscovery categories={categories} art={art} />
        <div className="mt-12">
          <Link href="/massage-therapy" className="ink-link font-semibold">
            {(await getTranslations('cta'))('seeFullMenu')}
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function Menu({ treatments, enhancements }: { treatments: Treatment[]; enhancements: Enhancement[] }) {
  const t = await getTranslations('home.menu');
  return (
    <section id="menu" aria-labelledby="menu-title" className="relative scroll-mt-20 py-[clamp(5rem,10vw,8.5rem)]">
      <div className="shell">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            id="menu-title"
            eyebrow={t('eyebrow')}
            title={t('title')}
            lede={t('lede')}
            align="center"
            className="reveal"
          />
          <BotanicalDivider className="my-12" />
          <div className="frame bg-paper/70 p-6 sm:p-10 lg:p-14">
            <PriceMenu treatments={treatments} enhancements={enhancements} />
          </div>
        </div>
      </div>
    </section>
  );
}

export async function Couples() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  return (
    <section
      aria-labelledby="couples-title"
      className="relative overflow-hidden bg-sumi py-[clamp(5rem,10vw,8.5rem)] text-washi"
    >
      <div data-decorative aria-hidden="true" className="absolute inset-0 opacity-50">
        <PetalField source={{ x: 0.3, y: -0.05, w: 0.7, h: 0.1 }} density={{ desktop: 10, mobile: 4 }} />
      </div>
      <div className="shell relative grid items-center gap-12 lg:grid-cols-12">
        <figure className="reveal-mask lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2px] ring-1 ring-washi/15">
            <Image
              src="/images/couples-room.jpg"
              alt={t('home.couples.caption')}
              width={464}
              height={310}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-washi/75">{t('home.couples.caption')}</figcaption>
        </figure>
        <div className="reveal lg:col-span-5 lg:col-start-8">
          <p className="eyebrow !text-blossom">{t('home.couples.eyebrow')}</p>
          <h2 id="couples-title" className="mt-5 font-display text-[length:var(--text-h1)] !text-washi">
            {t('home.couples.title')}
          </h2>
          <p className="mt-6 text-[1.075rem] leading-[1.8] text-washi/85">{t('home.couples.body')}</p>
          <p className="mt-4 text-sm text-washi/70">{t('home.couples.availability')}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BookingAction mode="online" treatment="couples-massage" location="couples" variant="light" />
            <Link href="/massage-therapy/couples-massage" className={buttonClass('outline-light')}>
              {t('cta.viewTreatment', { name: getTreatment('couples-massage')?.name[locale] ?? '' })}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function Acupuncture() {
  const t = await getTranslations();
  return (
    <section aria-labelledby="acu-title" className="relative overflow-hidden py-[clamp(5rem,10vw,8.5rem)]">
      <div className="shell grid items-center gap-12 lg:grid-cols-12">
        <div className="reveal order-2 lg:order-1 lg:col-span-6">
          <p className="eyebrow">{t('home.acupuncture.eyebrow')}</p>
          <h2 id="acu-title" className="mt-5 font-display text-[length:var(--text-h1)]">
            {t('home.acupuncture.title')}
          </h2>
          <p className="mt-6 text-[1.075rem] leading-[1.8]">{t('home.acupuncture.body')}</p>
          <p className="mt-6 font-display text-xl text-cedar">{t('home.acupuncture.price')}</p>
          <p className="mt-3 text-sm text-text-muted">
            {t('home.acupuncture.newClients', { phone: business.phone.display })}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <BookingAction mode="call-or-text" treatment="acupuncture" location="home-acupuncture" />
            <Link href="/practitioners" className="ink-link font-semibold">
              {t('cta.meetPractitioners')}
            </Link>
          </div>
          <p className="mt-8 max-w-lg border-l-2 border-sage pl-4 text-sm text-text-muted">
            {t('home.acupuncture.disclaimer')}
          </p>
        </div>
        <div className="reveal-mask order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <div className="mask-arch relative aspect-[10/13] overflow-hidden bg-washi-deep">
            <ArtImage art="ink" sizes="(min-width: 1024px) 38vw, 90vw" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export async function Story() {
  const t = await getTranslations();
  const chapters = [1, 2, 3, 4] as const;
  return (
    <section aria-labelledby="story-title" className="washi-deep relative overflow-hidden py-[clamp(5rem,10vw,8.5rem)]">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="eyebrow">{t('home.story.eyebrow')}</p>
          <h2 id="story-title" className="mt-5 font-display text-[length:var(--text-h1)]">
            {t('home.story.title')}
          </h2>
          <blockquote className="mt-10 border-l-2 border-sakura pl-5 font-display text-2xl text-rose italic">
            “{t('home.story.quote')}”
          </blockquote>
          <Link href="/practitioners" className="ink-link mt-8 inline-block font-semibold">
            {t('cta.readOurStory')}
          </Link>
        </div>
        <ol className="relative space-y-14 lg:col-span-7 lg:col-start-6">
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[0.45rem] w-px bg-gradient-to-b from-sakura via-stone to-transparent"
          />
          {chapters.map((n) => (
            <li key={n} className="reveal relative pl-12">
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-0 flex h-4 w-4 items-center justify-center rounded-full border border-rose bg-washi-deep"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              </span>
              <h3 className="font-display text-[length:var(--text-h3)] text-cedar">
                {t(`home.story.chapter${n}Year`)}
              </h3>
              <p className="mt-3 text-[1.05rem] leading-[1.8]">{t(`home.story.chapter${n}`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export async function Gift() {
  const t = await getTranslations();
  return (
    <section aria-labelledby="gift-title" className="relative overflow-hidden py-[clamp(5rem,10vw,8.5rem)]">
      <div className="shell grid items-center gap-16 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <p className="eyebrow">{t('home.gift.eyebrow')}</p>
          <h2 id="gift-title" className="mt-5 font-display text-[length:var(--text-h1)]">
            {t('home.gift.title')}
          </h2>
          <p className="mt-6 text-[1.075rem] leading-[1.8]">{t('home.gift.body')}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <GiftCertificateButton location="home-gift" />
            <Link href="/gift-certificates" className="ink-link font-semibold">
              {t('nav.gifts')}
            </Link>
          </div>
          <BookingNotes compact className="mt-6" />
        </div>
        <div className="reveal-delay px-2 sm:px-10 lg:col-span-6 lg:col-start-7">
          <CertificateCard />
        </div>
      </div>
    </section>
  );
}

export async function Visit() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const tag = localeTags[locale];
  const first = openingHours[0]!;
  const dateFmt = new Intl.DateTimeFormat(tag, { month: 'long', day: 'numeric' });
  return (
    <section id="visit" aria-labelledby="visit-title" className="washi-deep scroll-mt-20 py-[clamp(5rem,10vw,8.5rem)]">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">{t('home.visit.eyebrow')}</p>
          <h2 id="visit-title" className="mt-5 font-display text-[length:var(--text-h1)]">
            {t('home.visit.title')}
          </h2>
          <address className="mt-6 flex gap-3 text-lg not-italic">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
            <span>
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.postalCode}
            </span>
          </address>
          <DirectionsLinks location="home-visit" className="mt-3 pl-8 text-sumi" />

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="eyebrow mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {t('home.visit.hoursTitle')}
              </dt>
              <dd>
                {hasUniformHours() ? (
                  <p>
                    {t('home.visit.everyDay')}: {formatTime(first.opens, tag)} – {formatTime(first.closes, tag)}
                  </p>
                ) : null}
                <p className="mt-3 text-sm font-semibold text-cedar">{t('home.visit.closuresTitle')}</p>
                <ul className="mt-1 text-sm text-text-muted">
                  {upcomingClosures().map((c) => (
                    <li key={c.id}>
                      {c.name[locale]} · {dateFmt.format(c.date)}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-3 flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t('home.visit.contactTitle')}
              </dt>
              <dd className="flex flex-col items-start">
                <CallLink location="home-visit" />
                <TextLink location="home-visit" />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow mb-3 flex items-center gap-2">
                <Car className="h-4 w-4" aria-hidden="true" />
                {t('home.visit.parkingTitle')}
              </dt>
              <dd>
                <p>{t('home.visit.parkingShort')}</p>
                <Link href="/contact#parking" className="ink-link mt-3 inline-block text-sm font-semibold">
                  {t('cta.visitPage')}
                </Link>
              </dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <LazyMap />
          <p className="sr-only">{parking.academyLot.address}</p>
        </div>
      </div>
    </section>
  );
}

export async function FinalCta() {
  const t = await getTranslations();
  return (
    <section aria-labelledby="final-title" className="relative isolate overflow-hidden py-[clamp(6rem,12vw,10rem)]">
      <div data-decorative aria-hidden="true" className="absolute inset-0 -z-10">
        <picture>
          <source
            type="image/avif"
            srcSet="/art/branch-sprig-800.avif 800w, /art/branch-sprig-1600.avif 1600w"
            sizes="100vw"
          />
          <img
            src="/art/branch-sprig-1600.webp"
            srcSet="/art/branch-sprig-800.webp 800w, /art/branch-sprig-1600.webp 1600w"
            sizes="100vw"
            alt=""
            width={1600}
            height={700}
            loading="lazy"
            decoding="async"
            className="anim-sway absolute top-0 right-0 h-full w-full [transform-origin:100%_0%] object-cover object-right-top opacity-90"
          />
        </picture>
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_30%_60%,var(--color-washi)_30%,rgba(248,245,238,0.65)_60%,rgba(248,245,238,0))]" />
        <PetalField
          source={{ x: 0.55, y: 0, w: 0.45, h: 0.35 }}
          avoid={{ x: 0.05, y: 0.2, w: 0.6, h: 0.65 }}
          density={{ desktop: 12, mobile: 5 }}
        />
      </div>
      <div className="shell text-center">
        <BlossomMark className="mx-auto h-10 w-10" petal="var(--color-rose)" center="var(--color-blossom)" />
        <h2
          id="final-title"
          className="mx-auto mt-6 max-w-3xl font-display text-[length:var(--text-display)] leading-[1.02]"
        >
          {t('home.final.title')}
        </h2>
        <p className="lede measure mx-auto mt-6">{t('home.final.body')}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <BookingAction mode="online" location="final-cta" label={t('cta.bookYourMoment')} size="lg" />
          <CallLink location="final-cta" className={buttonClass('secondary', 'lg')} />
        </div>
      </div>
    </section>
  );
}
