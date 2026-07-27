import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { WordmarkPlaceholder } from "@/components/media/Placeholders";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { mediaUrl } from "@/lib/api";
import { getClients, getSectorsServed, type Client } from "@/lib/data/clients";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { shouldUnoptimizeImage } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = await getDictionary(raw);
  return buildPageMetadata({
    lang: raw,
    path: "/clients",
    title: dict.clients.title,
    description: dict.clients.metaDescription,
  });
}

/**
 * Macrostructure: 10 · Specimen (marketing family), with a T2 hairline logo wall.
 *
 * Logos sit in hairline-ruled cells with no card boxes and no shadows. Where a
 * client has no uploaded logo the name is set in the display face instead — a
 * real wordmark or nothing, never a placeholder rectangle pretending to be a
 * brand.
 */
export default async function ClientsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;

  const [clients, sectors, dict] = await Promise.all([
    getClients(),
    getSectorsServed(),
    getDictionary(lang),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={dict.clients.eyebrow}
        title={dict.clients.headline}
        lede={dict.clients.lead}
      />

      <Section>
        <Container>
          {clients.length === 0 ? (
            <p className="max-w-[52ch] text-md text-ink-3">{dict.clients.empty}</p>
          ) : (
            <div className="grid grid-cols-2 border-l border-t border-rule sm:grid-cols-3 lg:grid-cols-4">
              {clients.map((client, position) => (
                <ClientCell key={`${client.name}-${position}`} client={client} index={position} />
              ))}
            </div>
          )}
        </Container>
      </Section>

      {sectors.length > 0 ? (
        <Section tone="paper-2" pad="tight">
          <Container>
            <h2 className="text-xl leading-tight opsz-display-s md:text-2xl">
              {dict.clients.sectorsTitle}
            </h2>
            <ul className="mt-xl grid gap-x-4xl md:grid-cols-2">
              {sectors.map((sector, position) => (
                <li
                  key={sector}
                  data-reveal
                  style={{ "--i": position % 2 } as React.CSSProperties}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-md border-t border-rule py-md"
                >
                  <span className="tnum font-outlier text-xs text-ink-3">
                    {String(position + 1).padStart(2, "0")}
                  </span>
                  <span className="text-pretty">{sector}</span>
                </li>
              ))}
            </ul>
            <Rule />
          </Container>
        </Section>
      ) : null}
    </>
  );
}

function ClientCell({ client, index }: { client: Client; index: number }) {
  const src = mediaUrl(client.logoUrl);

  const body = (
    <>
      <div className="flex h-24 w-full items-center justify-center">
        {src ? (
          <Image
            src={src}
            alt={client.name}
            width={160}
            height={64}
            style={{ width: "auto", height: "auto" }}
            unoptimized={shouldUnoptimizeImage(src)}
            // Monochrome until hover: a wall of full-colour logos fights the
            // page's single-accent discipline.
            className="max-h-16 w-auto object-contain opacity-70 grayscale transition-[filter,opacity] duration-[220ms] ease-out group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none"
          />
        ) : (
          <WordmarkPlaceholder name={client.name} />
        )}
      </div>

      {client.sector ? (
        <p className="mt-xs text-center font-outlier text-xs uppercase tracking-[0.14em] text-ink-3">
          {client.sector}
        </p>
      ) : null}
    </>
  );

  const cell =
    "group flex flex-col items-center justify-center border-b border-r border-rule p-lg transition-colors duration-[220ms] ease-out";

  if (client.websiteUrl) {
    return (
      <a
        href={client.websiteUrl}
        target="_blank"
        rel="noreferrer noopener"
        data-reveal
        style={{ "--i": index % 4 } as React.CSSProperties}
        className={`${cell} hover:bg-paper-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus`}
      >
        {body}
        <span className="mt-2xs inline-flex items-center gap-2xs text-xs text-accent-deep opacity-0 transition-opacity duration-[220ms] group-hover:opacity-100 group-focus-visible:opacity-100">
          {new URL(client.websiteUrl).hostname.replace(/^www\./, "")}
          <Icon name="arrow-up-right" size={12} />
        </span>
      </a>
    );
  }

  return (
    <div
      data-reveal
      style={{ "--i": index % 4 } as React.CSSProperties}
      className={cell}
    >
      {body}
    </div>
  );
}
