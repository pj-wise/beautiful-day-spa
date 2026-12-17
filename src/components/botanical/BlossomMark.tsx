import { FLOWER_PATH } from './geometry';

type Props = { className?: string; petal?: string; center?: string; title?: string };

/** The cherry-blossom brand mark. Decorative unless a title is supplied. */
export function BlossomMark({ className, petal = 'currentColor', center = 'var(--color-sakura)', title }: Props) {
  const stamens = Array.from({ length: 10 }, (_, k) => {
    const a = (k / 10) * Math.PI * 2 + 0.3;
    return { x: (Math.cos(a) * 3.4).toFixed(2), y: (Math.sin(a) * 3.4).toFixed(2) };
  });
  return (
    <svg
      viewBox="-11 -11 22 22"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path d={FLOWER_PATH} fill={petal} />
      {stamens.map((s, i) => (
        <g key={i}>
          <line x1="0" y1="0" x2={s.x} y2={s.y} stroke={center} strokeWidth="0.32" strokeLinecap="round" />
          <circle cx={s.x} cy={s.y} r="0.45" fill={center} />
        </g>
      ))}
      <circle r="1.15" fill={center} />
    </svg>
  );
}
