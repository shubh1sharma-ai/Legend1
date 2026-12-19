/** Duplicate items so the trust marquee track is wide enough to loop without gaps. */
export function buildSeamlessMarquee<T>(items: T[], minItemsPerHalf = 12): T[] {
  if (items.length === 0) return [];
  const copies = Math.max(1, Math.ceil(minItemsPerHalf / items.length));
  const half = Array.from({ length: copies }, () => items).flat();
  return [...half, ...half];
}
