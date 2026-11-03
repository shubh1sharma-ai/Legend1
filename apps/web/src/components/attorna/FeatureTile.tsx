import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { featureTilePhotos } from "@/lib/site-images";

const ICONS: IconName[] = ["check", "document", "globe"];

function FeatureIcon({ index, icon }: { index: number; icon: IconName }) {
  const photo = featureTilePhotos[index % featureTilePhotos.length];

  return (
    <span
      className="relative inline-flex h-14 w-14 shrink-0 overflow-hidden rounded-full shadow-whisper transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
      aria-hidden="true"
    >
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="56px"
        className="object-cover"
        aria-hidden
      />
      <span className="absolute inset-0 bg-accent/80" aria-hidden="true" />
      <span className="relative z-base inline-flex h-full w-full items-center justify-center text-on-ground">
        <Icon name={icon} size={22} />
      </span>
    </span>
  );
}

export function FeatureTile({
  title,
  body,
  href,
  learnMore,
  index = 0,
}: {
  title: string;
  body: string;
  href?: string;
  learnMore: string;
  index?: number;
}) {
  const icon = ICONS[index % ICONS.length];
  const num = String(index + 1).padStart(2, "0");
  const cardPhoto = featureTilePhotos[index % featureTilePhotos.length];

  const inner = (
    <>
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-card opacity-[0.12]"
        aria-hidden="true"
      >
        <Image src={cardPhoto.src} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-card bg-paper/88" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-start justify-between gap-md">
          <FeatureIcon index={index} icon={icon} />
          <span className="tnum font-outlier text-xs text-ink-3">{num}</span>
        </div>
        <h3 className="mt-lg text-balance text-lg leading-snug text-ink opsz-display-s md:text-xl">
          {title}
        </h3>
        <p className="mt-md text-pretty text-sm leading-relaxed text-ink-2">{body}</p>
        {href ? (
          <span className="mt-lg inline-flex items-center gap-2xs text-sm font-semibold text-accent-deep">
            {learnMore}
            <Icon name="arrow-right" size={14} />
          </span>
        ) : null}
      </div>
    </>
  );

  const className =
    "group relative block h-full overflow-hidden rounded-card border border-rule bg-paper p-xl shadow-whisper transition-[border-color,box-shadow,transform] duration-300 hover:border-accent hover:shadow-raised hover:-translate-y-1 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus";

  if (href) {
    return (
      <Link href={href} data-reveal style={{ "--i": index } as React.CSSProperties} className={className}>
        {inner}
      </Link>
    );
  }

  return (
    <div data-reveal style={{ "--i": index } as React.CSSProperties} className={className}>
      {inner}
    </div>
  );
}
