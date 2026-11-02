import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";

const ICONS: IconName[] = ["check", "document", "globe"];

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

  const inner = (
    <>
      <div className="flex items-start justify-between gap-md">
        <span
          className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink shadow-whisper transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
          aria-hidden="true"
        >
          <Icon name={icon} size={22} />
        </span>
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
    </>
  );

  const className =
    "group block h-full rounded-card border border-rule bg-paper p-xl shadow-whisper transition-[border-color,box-shadow,transform] duration-300 hover:border-accent hover:shadow-raised hover:-translate-y-1 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus";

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
