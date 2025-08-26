export type Platform = 'TWITTER' | 'META' | 'LINKEDIN';

export function PlatformBadge({ kind }: { kind: Platform }) {
  const map: Record<Platform, string> = {
    TWITTER: 'X/Twitter',
    META: 'Meta',
    LINKEDIN: 'LinkedIn',
  };
  
  return (
    <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm bg-[#FBF9F7]">
      <span className="h-2 w-2 rounded-full bg-neutral-400" />
      {map[kind]}
    </span>
  );
}
