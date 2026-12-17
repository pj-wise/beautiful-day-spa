/** Cherry-blossom loading indicator — only for genuine loading states. */
export function BloomLoader({ label }: { label: string }) {
  return (
    <span role="status" className="inline-flex items-center gap-3">
      <span className="bloom-loader relative inline-block h-5 w-5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className="absolute top-0 left-1/2 h-2.5 w-1.5 -translate-x-1/2 rounded-full bg-sakura"
            style={{ transformOrigin: '50% 10px', rotate: `${i * 72}deg` }}
          />
        ))}
      </span>
      <span className="text-sm">{label}</span>
    </span>
  );
}
