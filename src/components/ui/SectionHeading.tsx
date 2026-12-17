import type { ReactNode } from 'react';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  id?: string;
  className?: string;
  size?: 'display' | 'h1' | 'h2' | 'h3';
};

const sizeClass = {
  display: 'text-[length:var(--text-display)]',
  h1: 'text-[length:var(--text-h1)]',
  h2: 'text-[length:var(--text-h2)]',
  h3: 'text-[length:var(--text-h3)]',
};

export function SectionHeading({
  eyebrow,
  title,
  lede,
  as: Tag = 'h2',
  align = 'left',
  id,
  className = '',
  size,
}: Props) {
  const s = size ?? (Tag === 'h1' ? 'h1' : Tag === 'h2' ? 'h2' : 'h3');
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
      <Tag id={id} className={`font-display ${sizeClass[s]}`}>
        {title}
      </Tag>
      {lede ? <div className={`lede mt-6 ${align === 'center' ? 'mx-auto' : ''} measure`}>{lede}</div> : null}
    </div>
  );
}
