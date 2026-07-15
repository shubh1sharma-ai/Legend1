import Image from "next/image";
import Link from "next/link";

export function Logo({
  inverted = false,
  showWordmark = true,
}: {
  inverted?: boolean;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label="Indo Legal Services — Home"
    >
      <Image
        src={inverted ? "/logo-on-dark.png" : "/logo.png"}
        alt="Indo Legal Services"
        width={48}
        height={51}
        className="h-10 w-auto md:h-11"
        priority
      />
      {showWordmark ? (
        <span
          className={`hidden font-serif text-lg font-semibold tracking-tight sm:inline md:text-xl ${
            inverted ? "text-white" : "text-navy-950"
          }`}
        >
          Indo Legal Services
        </span>
      ) : null}
    </Link>
  );
}
