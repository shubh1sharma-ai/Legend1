"use client";

import type { Client } from "@/lib/data/clients";
import { mediaUrl } from "@/lib/api";
import { buildSeamlessMarquee } from "@/lib/marquee";
import { TrustMarqueeLogo } from "./TrustMarqueeLogo";

const SEED_PLACEHOLDER_NAME = "Add Client Name";

function marqueeClients(clients: Client[]): Client[] {
  return clients.filter(
    (c) =>
      c.name.trim() !== SEED_PLACEHOLDER_NAME && Boolean(mediaUrl(c.logoUrl))
  );
}

/**
 * Seamless infinite marquee — one track, duplicated items, translate -50%.
 */
export function TrustMarquee({ clients }: { clients: Client[] }) {
  const eligible = marqueeClients(clients);
  if (eligible.length === 0) return null;

  const loop = buildSeamlessMarquee(eligible, 14);

  return (
    <div className="trust-marquee mt-md">
      <div className="trust-marquee-track">
        {loop.map((client, i) => {
          const logo = mediaUrl(client.logoUrl)!;
          return (
            <div
              key={`${client.name}-${i}`}
              className="flex h-14 min-w-[9rem] shrink-0 items-center justify-center px-lg opacity-80 grayscale transition-[opacity,filter] duration-200 hover:opacity-100 hover:grayscale-0"
            >
              <TrustMarqueeLogo src={logo} alt={client.name} />
            </div>
          );
        })}
      </div>
    </div>
  );
}