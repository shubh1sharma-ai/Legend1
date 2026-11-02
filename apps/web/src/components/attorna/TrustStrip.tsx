import Image from "next/image";
import type { Client } from "@/lib/data/clients";
import { mediaUrl } from "@/lib/api";
import { shouldUnoptimizeImage } from "@/lib/media";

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
  const withLogos = clients.filter((c) => Boolean(mediaUrl(c.logoUrl)));

  if (withLogos.length === 0 && sectors.length === 0) return null;

  return (
    <section className="border-y border-rule bg-paper-2 py-lg" aria-label={label}>
      <p className="text-center font-outlier text-xs uppercase tracking-[0.2em] text-ink-3">
        {label}
      </p>

      {withLogos.length > 0 ? (
        <div className="trust-marquee mt-md">
          <div className="trust-marquee-track">
            {[...withLogos, ...withLogos].map((client, i) => {
              const logo = mediaUrl(client.logoUrl)!;
              return (
                <div
                  key={`${client.name}-${i}`}
                  className="flex h-14 min-w-[9rem] items-center justify-center px-lg opacity-80 grayscale transition-[opacity,filter] duration-200 hover:opacity-100 hover:grayscale-0"
                >
                  <Image
                    src={logo}
                    alt={client.name}
                    width={120}
                    height={48}
                    className="max-h-10 w-auto object-contain"
                    unoptimized={shouldUnoptimizeImage(logo)}
                  />
                </div>
              );
            })}
          </div>
        </div>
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
