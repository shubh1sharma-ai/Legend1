/** Collapse CMS / paste artifacts so hero and footer copy wraps normally. */
export function normalizeInlineCopy(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\n+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}