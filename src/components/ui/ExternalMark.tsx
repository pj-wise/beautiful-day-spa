import { ArrowUpRight } from 'lucide-react';

/** Visual + screen-reader cue that a link opens a new tab. */
export function ExternalMark({ label }: { label: string }) {
  return (
    <>
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
      />
      <span className="sr-only"> {label}</span>
    </>
  );
}
