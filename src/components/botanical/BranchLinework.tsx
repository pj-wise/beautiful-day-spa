import { FLOWER_PATH } from './geometry';

/**
 * Delicate sumi-e style linework branch that enters a section from an edge. Decorative.
 * `side` controls which edge it grows from.
 */
export function BranchLinework({ side = 'right', className = '' }: { side?: 'left' | 'right'; className?: string }) {
  const flip = side === 'left' ? 'scale(-1 1) translate(-400 0)' : undefined;
  const blooms: Array<[number, number, number, number]> = [
    [258, 62, 0.95, 10],
    [196, 96, 0.8, 40],
    [318, 120, 0.7, 70],
    [150, 52, 0.6, 15],
    [112, 118, 0.55, 50],
  ];
  return (
    <svg
      data-decorative
      aria-hidden="true"
      viewBox="0 0 400 200"
      className={`draw-on-view pointer-events-none ${className}`}
      fill="none"
    >
      <g transform={flip}>
        <path
          pathLength={1}
          d="M400,40 C340,52 300,70 250,78 S160,92 96,124 S40,150 10,166"
          stroke="var(--color-cedar)"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          pathLength={1}
          d="M300,70 C312,92 318,108 318,120"
          stroke="var(--color-cedar)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          pathLength={1}
          d="M250,78 C254,70 256,66 258,62"
          stroke="var(--color-cedar)"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          pathLength={1}
          d="M196,96 C176,80 162,62 150,52"
          stroke="var(--color-cedar)"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          pathLength={1}
          d="M150,104 C136,110 122,114 112,118"
          stroke="var(--color-cedar)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />
        {blooms.map(([x, y, s, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <path d={FLOWER_PATH} fill={i % 2 ? 'var(--color-blossom)' : 'var(--color-sakura)'} opacity="0.95" />
            <circle r="1.4" fill="var(--color-rose)" />
          </g>
        ))}
        <circle cx="10" cy="166" r="2.4" fill="var(--color-sakura)" />
        <circle cx="74" cy="132" r="2" fill="var(--color-blossom)" stroke="var(--color-sakura)" />
      </g>
    </svg>
  );
}
