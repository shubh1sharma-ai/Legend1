/**
 * Deterministic seeds for the generated placeholder artwork.
 *
 * Everything here must be stable for a given input: these run on the server for
 * the initial HTML and again on the client during hydration, so anything random
 * would produce a mismatch. Same slug in, same mark out, forever.
 */

/** FNV-1a. Small, fast, and good enough spread for picking between 3–4 options. */
export function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** Stable pick from a list, keyed by a string. */
export function pickFrom<T>(seed: string, options: readonly T[]): T {
  return options[hashString(seed) % options.length];
}

/**
 * Up to two initials from a person's name.
 *
 * Skips the honorifics and post-nominals common on Indian legal profiles, so
 * "Adv. Priya Sharma" gives PS rather than AP, and "Rajesh Kumar, Sr. Adv."
 * gives RK.
 */
const NAME_NOISE = new Set([
  "adv",
  "advocate",
  "mr",
  "mrs",
  "ms",
  "dr",
  "prof",
  "sr",
  "jr",
  "smt",
  "shri",
  "hon",
  "justice",
  "ca",
  "cs",
]);

export function initialsFrom(name: string): string {
  const parts = name
    .split(/[\s,]+/)
    .map((part) => part.replace(/[^\p{L}]/gu, ""))
    .filter((part) => part.length > 0 && !NAME_NOISE.has(part.toLowerCase()));

  if (parts.length === 0) return name.slice(0, 2).toUpperCase() || "—";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
