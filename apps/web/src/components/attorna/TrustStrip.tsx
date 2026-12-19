import type { Client } from "@/lib/data/clients";
import { mediaUrl } from "@/lib/api";
import { TrustMarquee } from "./TrustMarquee";

/**
 * Slow marquee of client logos (CMS). Falls back to sector chips when no logos.
 */
export function TrustStrip({
  label,
  clients,
  sectors,
}: {
  label: string;
  clients: Client[];
  sectors: string[];
}) {
  const withLogos = clients.filter(
    (c) =>
      c.name.trim() !== "Add Client Name" && Boolean(mediaUrl(c.logoUrl))
  );

  if (withLogos.length === 0 && sectors.length === 0) return null;

  return (
    <section className="border-y border-rule bg-paper-2 py-lg" aria-label={label}>
      <p className="text-center font-outlier text-xs uppercase tracking-[0.2em] text-ink-3">
        {label}
      </p>

      {withLogos.length > 0 ? (
        <TrustMarquee clients={clients} />
      ) : (
        <div className="mx-auto mt-md flex max-w-5xl flex-wrap justify-center gap-sm px-gutter">
          {sectors.slice(0, 8).map((sector) => (
            <span
              key={sector}
              className="rounded-pill border border-rule bg-paper px-md py-2xs text-xs font-medium text-ink-2"
            >
              {sector}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
