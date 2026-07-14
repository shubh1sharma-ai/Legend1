import Link from "next/link";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-baseline gap-2 font-serif leading-none"
      aria-label="Indo Legal Services — Home"
    >
      <span
        className={`text-xl font-semibold tracking-tight md:text-2xl ${
          inverted ? "text-white" : "text-navy-950"
        }`}
      >
        Indo Legal Services
      </span>
    </Link>
  );
}
