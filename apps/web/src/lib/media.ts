/** Prefer Next image optimization for raster uploads; leave SVGs unoptimized. */
export function shouldUnoptimizeImage(src: string | null | undefined) {
  if (!src) return false;
  return /\.svg($|\?)/i.test(src);
}
