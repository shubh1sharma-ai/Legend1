/** Collapse CMS / paste artifacts so hero and footer copy wraps normally. */
export function normalizeInlineCopy(value: string): string {
  const noZwsp = value.replace(/\u200b/g, "").replace(/\r\n/g, "\n").trim();
  const lines = noZwsp.split("\n").map((line) => line.trim()).filter(Boolean);

  // Pasted copy with a newline after every word/letter — join into one sentence.
  if (lines.length > 2 && lines.every((line) => line.length <= 22)) {
    return lines.join(" ").replace(/\s{2,}/g, " ").trim();
  }

  return noZwsp.replace(/\n+/g, " ").replace(/\s{2,}/g, " ").trim();
}