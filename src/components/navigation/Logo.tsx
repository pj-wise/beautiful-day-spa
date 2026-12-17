import { BlossomMark } from '@/components/botanical/BlossomMark';

/** Typographic logo with the blossom mark. */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const ink = tone === 'dark' ? 'text-sumi' : 'text-washi';
  return (
    <span className={`flex items-center gap-3 ${ink}`}>
      <BlossomMark
        className="h-8 w-8 shrink-0 text-rose transition-transform duration-[1.6s] ease-[var(--ease-garden)] group-hover/logo:rotate-[72deg]"
        petal="var(--color-rose)"
        center="var(--color-blossom)"
      />
      <span className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-display)] text-[0.78rem] tracking-[0.32em] uppercase">
          A Beautiful
        </span>
        <span className="font-[family-name:var(--font-display)] text-[1.45rem] tracking-[0.01em] italic">Day Spa</span>
      </span>
    </span>
  );
}
