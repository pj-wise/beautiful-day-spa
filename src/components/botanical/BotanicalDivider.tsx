import { FLOWER_PATH } from './geometry';

/**
 * A hairline rule with a small flowering twig — the recurring section divider.
 * Draws itself on scroll in supporting browsers (CSS only). Decorative.
 */
export function BotanicalDivider({
  className = '',
  align = 'center',
}: {
  className?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div
      data-decorative
      aria-hidden="true"
      className={`flex items-center gap-4 text-cedar/70 ${align === 'center' ? 'justify-center' : ''} ${className}`}
    >
      <span className="h-px w-16 bg-stone sm:w-28" />
      <svg viewBox="0 0 120 40" className="draw-on-view h-8 w-24 overflow-visible" fill="none">
        <path
          pathLength={1}
          d="M4,30 C30,28 52,22 70,14 S104,6 116,4"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          pathLength={1}
          d="M52,22 C54,15 60,10 66,9"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          pathLength={1}
          d="M84,10 C88,15 92,18 98,19"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <g transform="translate(66 9) scale(0.62)" fill="var(--color-sakura)">
          <path d={FLOWER_PATH} />
        </g>
        <g
          transform="translate(98 19) scale(0.46) rotate(20)"
          fill="var(--color-blossom)"
          stroke="var(--color-sakura)"
          strokeWidth="0.6"
        >
          <path d={FLOWER_PATH} />
        </g>
        <circle cx="116" cy="4" r="2" fill="var(--color-sakura)" />
      </svg>
      <span className="h-px w-16 bg-stone sm:w-28" />
    </div>
  );
}
