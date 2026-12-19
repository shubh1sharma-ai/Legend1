import { getApiBaseUrl } from "./api";

/** CMS/API uploads load like admin (direct URL). Next optimizer often breaks cross-origin API files. */
export function shouldUnoptimizeImage(src: string | null | undefined) {
  if (!src) return false;
  if (/\.svg($|\?)/i.test(src)) return true;
  if (src.includes("localhost") || src.includes("127.0.0.1")) return true;
  if (src.includes("/api/uploads/")) return true;
  if (src.includes("blob.vercel-storage.com")) return true;
  try {
    if (src.startsWith(getApiBaseUrl())) return true;
  } catch {
    /* invalid base — fall through */
  }
  return false;
}
