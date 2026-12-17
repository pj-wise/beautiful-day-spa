import type { ReactNode } from 'react';
import { BranchLinework } from '@/components/botanical/BranchLinework';
import { Breadcrumbs } from './Breadcrumbs';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs: Array<{ name: string; path: string }>;
  aside?: ReactNode;
  children?: ReactNode;
};

/** Interior page header: breadcrumb, editorial title, calm washi background with a linework branch. */
export function PageHeader({ eyebrow, title, lede, crumbs, aside, children }: Props) {
  return (
    <header className="washi relative overflow-hidden pt-28 pb-14 lg:pt-36 lg:pb-20">
      <BranchLinework side="right" className="absolute top-16 -right-10 w-[min(34rem,80vw)] opacity-70 lg:top-20" />
      <div className="shell relative">
        <Breadcrumbs items={crumbs} />
        <div className={`mt-10 grid gap-10 ${aside ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-3xl'}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 font-display text-[length:var(--text-h1)]">{title}</h1>
            {lede ? <div className="lede measure mt-6">{lede}</div> : null}
            {children}
          </div>
          {aside ? <div className="lg:col-span-4 lg:col-start-9">{aside}</div> : null}
        </div>
      </div>
    </header>
  );
}
