const API_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:4000";

export function getApiBaseUrl() {
  return API_URL.replace(/\/$/, "");
}

/** Turn an API-relative upload path into an absolute URL for <img>/next/image. */
export function mediaUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${getApiBaseUrl()}${path.startsWith("/") ? "" : "/"}${path}`;
}

const isDev = process.env.NODE_ENV === "development";

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${getApiBaseUrl()}${path}`, {
    ...(isDev ? { cache: "no-store" } : { next: { revalidate: 60 } }),
  });
  if (!res.ok) {
    throw new Error(`API ${path} failed: ${res.status}`);
  }
  const text = await res.text();
  if (!text) {
    throw new Error(`API ${path} returned empty response`);
  }
  return JSON.parse(text) as T;
}

export async function apiGetOrNull<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${getApiBaseUrl()}${path}`, {
      ...(isDev ? { cache: "no-store" } : { next: { revalidate: 60 } }),
    });
    if (res.status === 404) return null;
    if (!res.ok) return null;
    const text = await res.text();
    if (!text) return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}
