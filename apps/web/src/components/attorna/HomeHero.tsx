import Image from "next/image";
import Link from "next/link";
import { HeroMark } from "@/components/brand/HeroMark";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import type { Site } from "@/lib/data/site";

/** Scales-of-justice mark + contact card — shared across breakpoints. */
function HeroVisual({ site, className = "" }: { site: Site; className?: string }) {
  return (
    <div
      className={`home-hero__visual relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-[28rem] ${className}`}
    >
      <div
        className="absolute inset-3 rounded-card border border-on-ground-rule bg-ground-2/40 backdrop-blur-sm sm:inset-4"
        aria-hidden="true"
      />
      <HeroMark className="relative z-base mx-auto h-full w-full max-w-[85%] p-md sm:max-w-[22rem] sm:p-xl" />
      <div className="home-hero__float-card absolute -bottom-4 left-1/2 w-[min(100%,15.5rem)] -translate-x-1/2 rounded-card border border-rule bg-paper p-md shadow-raised lg:-bottom-6 lg:-left-6 lg:w-[17.5rem] lg:translate-x-0 lg:p-lg">
        <div className="flex items-start gap-sm">
          <Image
            src="/logo.png"
            alt=""
            width={40}
            height={42}
            className="h-9 w-auto shrink-0"
          />
          <p className="min-w-0 flex-1 text-sm font-medium leading-snug text-ink">{site.tagline}</p>
        </div>
        <a
          href={`tel:${site.phoneHref}`}
          className="mt-md inline-flex items-center gap-xs text-sm font-semibold whitespace-nowrap text-accent-deep"
        >
          <Icon name="phone" size={14} className="shrink-0" />
          <span className="tnum">{site.phone}</span>
        </a>
      </div>
    </div>
  );
}

export function HomeHero({
  site,
  eyebrow,
  title,
  subheading,
  extra,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  yearsActive,
}: {
  site: Site;
  eyebrow: string;
  title: string;
  subheading: string;
  extra: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  yearsActive: number;
}) {
  const headlineSize =
    title.length <= 50 ? "text-display" : title.length <= 90 ? "text-display-s" : "text-3xl";

  return (
    <section className="on-dark-surface relative isolate min-h-[min(92vh,52rem)] overflow-hidden bg-ground text-on-ground">
      {/* Layered atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 20%, oklch(52% 0.1 189 / 0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, oklch(72% 0.115 188 / 0.2), transparent 50%)",
        }}
      />
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-[0.12]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[20%] top-[10%] h-[70%] w-[55%] rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative flex min-h-[min(92vh,52rem)] flex-col justify-center py-20 lg:py-24">
        <div className="home-hero__layout flex w-full flex-col gap-2xl lg:flex-row lg:items-center lg:justify-between lg:gap-4xl">
          <div
            className="home-hero__copy w-full shrink-0 basis-full lg:max-w-[42rem]"
            data-reveal
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <div className="home-hero__eyebrow inline-flex max-w-full flex-wrap items-center gap-sm rounded-pill border border-on-ground-rule bg-ground-2/60 px-md py-2xs backdrop-blur-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent-lift" aria-hidden="true" />
              <span className="font-outlier text-xs uppercase tracking-[0.18em] text-on-ground">
                {eyebrow}
              </span>
            </div>

            <h1
              className={`home-hero__title mt-xl leading-[1.02] !text-on-ground opsz-display ${headlineSize}`}
            >
              {title}
            </h1>

            <p className="home-hero__lede mt-lg text-md leading-relaxed !text-on-ground-2 md:text-lg">
              {subheading}
            </p>
            {extra.trim() ? (
              <p className="home-hero__lede mt-md text-sm leading-relaxed !text-on-ground-2/90 md:text-md">
                {extra}
              </p>
            ) : null}

            <div
              className="mt-xl lg:hidden"
              data-reveal
              style={{ "--i": 1 } as React.CSSProperties}
            >
              <HeroVisual site={site} />
            </div>

            <div className="mt-2xl flex flex-wrap items-center gap-md">
              <Link
                href={primaryHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-xs rounded-card bg-accent px-xl py-sm text-sm font-semibold text-accent-ink shadow-raised transition-[transform,background-color] duration-200 hover:bg-accent-hover hover:translate-y-[-1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:translate-y-0"
              >
                {primaryLabel}
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex min-h-[48px] items-center gap-xs rounded-card border border-on-ground-rule px-lg py-sm text-sm font-medium text-on-ground transition-colors hover:border-accent-lift hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {secondaryLabel}
              </Link>
            </div>

            <div className="mt-2xl flex flex-wrap gap-lg border-t border-on-ground-rule pt-xl">
              <div>
                <p className="tnum font-display text-3xl text-on-ground opsz-display-s">
                  {site.founded}
                </p>
                <p className="mt-2xs text-xs uppercase tracking-wide text-on-ground-2">Founded</p>
              </div>
              <div>
                <p className="tnum font-display text-3xl text-on-ground opsz-display-s">
                  {yearsActive}+
                </p>
                <p className="mt-2xs text-xs uppercase tracking-wide text-on-ground-2">Years</p>
              </div>
              <div className="min-w-0 flex-1 sm:max-w-[14rem]">
                <p className="font-medium text-on-ground">{site.address.city}</p>
                <p className="mt-2xs text-xs text-on-ground-2">Head office</p>
              </div>
            </div>
          </div>

          <div
            className="hidden w-full max-w-md shrink-0 lg:block lg:w-auto"
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <HeroVisual site={site} />
          </div>
        </div>
      </Container>

      <div className="h-1.5 bg-gradient-to-r from-accent-deep via-accent-lift to-accent" aria-hidden="true" />
    </section>
  );
}
