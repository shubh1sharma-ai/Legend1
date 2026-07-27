import { hashString, initialsFrom } from "@/lib/placeholder";

/**
 * What renders where a CMS image is absent — design.md § Imagery + placeholders.
 *
 * The rule these all obey: never stock photography, never an AI-generated image,
 * and never a bare grey void either. A page with no uploads yet should still look
 * like a considered page, and it should be obvious to whoever manages the CMS
 * exactly which slots are waiting for a file.
 *
 * All three are deterministic — the same person, article, or slot renders the
 * same artwork on every build and on both server and client.
 */

/* ── People without a photoUrl ──────────────────────────────────────────── */

/**
 * Initials set in the display face over a duotone ground, cut by the same block
 * geometry the hero mark uses. Four tone pairs, picked by slug, so a leadership
 * grid does not come out as four identical tiles.
 */
export function MonogramTile({
  name,
  seed,
  className = "",
}: {
  name: string;
  seed: string;
  className?: string;
}) {
  const pairs = [
    { bg: "var(--color-ground)", block: "var(--color-accent)", ink: "var(--color-on-ground)" },
    { bg: "var(--color-sage)", block: "var(--color-ground-2)", ink: "var(--color-paper)" },
    { bg: "var(--color-accent-deep)", block: "var(--color-sage)", ink: "var(--color-paper)" },
    { bg: "var(--color-ground-2)", block: "var(--color-sage)", ink: "var(--color-on-ground)" },
  ];
  const hash = hashString(seed);
  const tone = pairs[hash % pairs.length];
  // Nudge the block so tiles in a row don't line up.
  const offset = 6 + (hash >> 3) % 22;

  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <svg
        viewBox="0 0 300 380"
        className="h-full w-full"
        role="img"
        aria-label={`${name} — photograph to follow`}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="300" height="380" fill={tone.bg} />
        <rect x={offset} y="250" width="86" height="130" fill={tone.block} opacity="0.55" />
        <rect x={offset + 96} y="300" width="46" height="80" fill={tone.block} opacity="0.35" />
        <text
          x="150"
          y="176"
          textAnchor="middle"
          fill={tone.ink}
          fontFamily="var(--font-display)"
          fontSize="104"
          fontWeight="500"
          letterSpacing="-4"
          style={{ fontVariationSettings: '"opsz" 96' }}
        >
          {initialsFrom(name)}
        </text>
      </svg>
    </div>
  );
}

/* ── Insights without a coverImageUrl ───────────────────────────────────── */

/**
 * A geometric mark generated from the slug, drawn from the logo's block
 * vocabulary. Every article gets its own, so an insights index looks intentional
 * before a single cover image has been uploaded — and each article stays visually
 * recognisable once you've seen it.
 */
export function SlugMark({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  const hash = hashString(slug);
  const bits = [hash & 7, (hash >> 3) & 7, (hash >> 6) & 7, (hash >> 9) & 7];
  const tones = ["var(--color-accent)", "var(--color-sage)", "var(--color-ground-2)"];

  // Four columns of blocks at slug-derived heights. Constrained so the result is
  // always a balanced composition rather than an occasional empty frame.
  const columns = bits.map((bit, index) => {
    const height = 26 + bit * 13;
    return {
      x: 18 + index * 42,
      y: 132 - height / 2 + ((index % 2 === 0 ? -1 : 1) * (bit % 4) * 6),
      height,
      fill: tones[(bit + index) % tones.length],
    };
  });

  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <svg
        viewBox="0 0 200 264"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="200" height="264" fill="var(--color-paper-2)" />
        <g>
          {columns.map((column) => (
            <rect
              key={column.x}
              x={column.x}
              y={column.y}
              width="30"
              height={column.height}
              fill={column.fill}
              opacity="0.9"
            />
          ))}
        </g>
        <line
          x1="0"
          y1="212"
          x2="200"
          y2="212"
          stroke="var(--color-rule-strong)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/* ── Gallery, and any other slot awaiting a real photograph ─────────────── */

/**
 * A labelled aspect-ratio slot. Says out loud that an image belongs here and has
 * not been supplied — which is honest, and which tells whoever is filling the CMS
 * what shape of file to upload.
 */
export function ImageSlot({
  label = "Image to supply",
  ratio = "4 / 3",
  className = "",
}: {
  label?: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      style={{ aspectRatio: ratio }}
      className={`relative flex w-full items-end overflow-hidden border border-rule bg-paper-2 ${className}`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full text-rule"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.25" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.25" />
      </svg>
      <p className="relative m-md font-outlier text-xs uppercase tracking-[0.14em] text-ink-3">
        {label}
      </p>
    </div>
  );
}

/* ── Clients without a logoUrl ──────────────────────────────────────────── */

/** The client's name, set in the display face and ruled. No fake logo. */
export function WordmarkPlaceholder({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center px-md py-lg text-center ${className}`}
    >
      <span className="font-display text-lg leading-tight text-ink-3 opsz-display-s">
        {name}
      </span>
    </div>
  );
}
