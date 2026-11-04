import type { ReactNode } from "react";
import { SitePhotoBackdrop } from "@/components/media/SitePhoto";
import { Container } from "@/components/ui/Container";
import type { SitePhoto } from "@/lib/site-images";

/**
 * Attorna-style inner page hero: dark band, display title, brass rule.
 * CMS routes and metadata stay unchanged — this is presentation only.
 */
export function PageHeader({
  eyebrow,
  title,
  lede,
  meta,
  aside,
  size = "default",
  backgroundPhoto,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  meta?: ReactNode;
  aside?: ReactNode;
  size?: "default" | "compact";
  /** Optional stock header photography; layout unchanged (full-bleed under scrim). */
  backgroundPhoto?: SitePhoto;
}) {
  const large = size === "default";

  return (
    <header className="on-dark-surface relative overflow-hidden bg-ground text-on-ground">
      {backgroundPhoto ? (
        <div className="pointer-events-none absolute inset-0">
          <SitePhotoBackdrop photo={backgroundPhoto} scrimClassName="bg-ground/88" />
        </div>
      ) : null}
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-[0.15]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 100% 0%, oklch(52% 0.1 189 / 0.25), transparent 55%)",
        }}
      />
      <Container
        className={`relative grid gap-xl ${
          large ? "py-16 md:py-24" : "py-12 md:py-16"
        } ${aside ? "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" : ""}`}
      >
        <div className="min-w-0">
          {eyebrow ? (
            <p className="font-outlier text-xs uppercase tracking-[0.2em] text-accent-lift">
              {eyebrow}
            </p>
          ) : null}

          <h1
            className={`text-balance leading-[1.05] !text-on-ground opsz-display ${
              eyebrow ? "mt-md" : ""
            } ${large ? "text-display-s md:text-display" : "text-2xl md:text-3xl"}`}
          >
            {title}
          </h1>

          {lede ? (
            <p className="mt-lg max-w-[56ch] text-pretty text-md leading-relaxed !text-on-ground-2">
              {lede}
            </p>
          ) : null}

          {meta ? (
            <div className="mt-lg flex flex-wrap items-center gap-x-lg gap-y-xs text-sm text-on-ground-2">
              {meta}
            </div>
          ) : null}
        </div>

        {aside ? <div className="shrink-0">{aside}</div> : null}
      </Container>
      <div className="h-1 bg-accent" aria-hidden="true" />
    </header>
  );
}
