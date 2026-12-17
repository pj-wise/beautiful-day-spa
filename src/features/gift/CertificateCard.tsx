import { getTranslations } from 'next-intl/server';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import { FLOWER_PATH } from '@/components/botanical/geometry';

/**
 * A Japanese-stationery style gift certificate illustration. Purely illustrative ("sample design"):
 * certificates are purchased and issued by the booking provider.
 */
export async function CertificateCard({ className = '' }: { className?: string }) {
  const t = await getTranslations('home.gift');
  return (
    <figure className={`relative ${className}`}>
      <div className="relative aspect-[1.62] w-full rotate-[-2.5deg] bg-paper p-[6%] shadow-[0_30px_60px_-30px_rgba(37,45,41,0.45),0_2px_0_rgba(37,45,41,0.04)] transition-transform duration-[1.2s] ease-[var(--ease-garden)] hover:rotate-[-1deg]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[url('/art/washi.webp')] bg-[length:256px] opacity-80 mix-blend-multiply"
        />
        <div aria-hidden="true" className="absolute inset-[3.2%] border border-sakura/70" />
        <div aria-hidden="true" className="absolute inset-[4.4%] border border-sakura/40" />
        {/* corner sprig */}
        <svg aria-hidden="true" viewBox="0 0 200 120" className="absolute -top-[4%] -right-[3%] w-[44%]">
          <path
            d="M200,8 C160,20 140,30 110,48 S60,80 30,104"
            stroke="var(--color-cedar)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M140,30 C146,46 150,56 150,66" stroke="var(--color-cedar)" strokeWidth="1.2" fill="none" />
          {[
            [110, 46, 1.1],
            [150, 66, 0.9],
            [76, 70, 0.8],
            [168, 22, 0.7],
            [40, 96, 0.6],
          ].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 23})`}>
              <path d={FLOWER_PATH} fill={i % 2 ? 'var(--color-blossom)' : 'var(--color-sakura)'} />
              <circle r="1.6" fill="var(--color-rose)" />
            </g>
          ))}
        </svg>
        {/* hanko-style seal */}
        <div
          aria-hidden="true"
          className="absolute right-[7%] bottom-[10%] flex aspect-square h-[17%] w-auto items-center justify-center rounded-[3px] border-2 border-rose/80 text-rose/80"
        >
          <BlossomMark className="h-[62%] w-[62%]" petal="currentColor" center="var(--color-paper)" />
        </div>

        <div className="relative flex h-full flex-col justify-between">
          <div>
            <p className="text-[clamp(0.55rem,0.4rem+0.4vw,0.72rem)] font-semibold tracking-[0.32em] text-cedar uppercase">
              A Beautiful Day Spa
            </p>
            <p className="mt-[3%] font-display text-[clamp(1.6rem,1rem+2.4vw,2.8rem)] leading-none text-sumi italic">
              {t('certTitle')}
            </p>
          </div>
          <div className="grid max-w-[62%] gap-[0.6em] text-[clamp(0.7rem,0.55rem+0.4vw,0.9rem)] text-cedar">
            <p className="flex items-end gap-2">
              <span className="shrink-0">{t('certFor')}</span>
              <span className="mb-[0.3em] h-px flex-1 bg-cedar/35" />
            </p>
            <p className="flex items-end gap-2">
              <span className="shrink-0">{t('certFrom')}</span>
              <span className="mb-[0.3em] h-px flex-1 bg-cedar/35" />
            </p>
            <p className="font-display text-[1.2em] text-rose italic">{t('certNote')}</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-6 text-center text-xs tracking-[0.2em] text-text-muted uppercase">
        {t('certSample')}
      </figcaption>
    </figure>
  );
}
