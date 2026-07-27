/** Prefer Next image optimization for raster uploads; leave SVGs and localhost URLs unoptimized. */
export function shouldUnoptimizeImage(src: string | null | undefined) {
  if (!src) return false;
  if (/\.svg($|\?)/i.test(src)) return true;
  if (src.includes("localhost") || src.includes("127.0.0.1")) return true;
  return false;
}
