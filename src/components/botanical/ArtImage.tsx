import Image from 'next/image';
import type { ArtKey } from '@/content/types';

/** Generated, licence-free artwork shipped as pre-optimized AVIF/WebP (see scripts/generate-art.mjs). */
const ART: Record<Exclude<ArtKey, 'couples-room'>, { name: string; widths: number[]; w: number; h: number }> = {
  stones: { name: 'vignette-stones', widths: [700, 1400], w: 1400, h: 1000 },
  blossom: { name: 'vignette-blossom', widths: [700, 1400], w: 1400, h: 1000 },
  ink: { name: 'vignette-ink', widths: [600, 1000], w: 1000, h: 1300 },
  garden: { name: 'hero-mobile', widths: [640, 828, 1080], w: 1080, h: 1600 },
};

export const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export function srcSet(name: string, widths: number[], ext: 'avif' | 'webp') {
  return widths.map((w) => `/art/${name}-${w}.${ext} ${w}w`).join(', ');
}

type Props = {
  art: ArtKey;
  className?: string;
  sizes?: string;
  /** Meaningful alt only for real photographs; generated artwork is decorative. */
  alt?: string;
  priority?: boolean;
};

export function ArtImage({
  art,
  className = '',
  sizes = '(min-width: 1024px) 45vw, 100vw',
  alt = '',
  priority = false,
}: Props) {
  if (art === 'couples-room') {
    return (
      <Image
        src="/images/couples-room.jpg"
        alt={alt}
        width={464}
        height={310}
        sizes="(min-width: 1024px) 464px, 100vw"
        className={className}
        priority={priority}
      />
    );
  }
  const a = ART[art];
  const largest = a.widths[a.widths.length - 1]!;
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(a.name, a.widths, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(a.name, a.widths, 'webp')} sizes={sizes} />
      <img
        src={`/art/${a.name}-${largest}.webp`}
        alt={alt}
        width={a.w}
        height={a.h}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
