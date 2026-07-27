/**
 * The divider language for the whole site.
 *
 * Sections separate with hairlines, not card borders and not shadows — that is
 * what makes the page read as printed rather than as a dashboard. A bordered box
 * inside a bordered box (card-in-card) is banned by design.md, and this component
 * is the alternative wherever the instinct to reach for a border shows up.
 *
 * `animate` opts into the rule-draw primitive: the line scales in from the left
 * when it enters the viewport, driven by the shared observer in RevealRoot.
 */
export function Rule({
  tone = "default",
  weight = "hair",
  animate = false,
  index,
  className = "",
}: {
  tone?: "default" | "strong" | "accent" | "inverse";
  weight?: "hair" | "thick";
  animate?: boolean;
  /** Stagger position. Feeds `--i`, which the CSS turns into a transition delay. */
  index?: number;
  className?: string;
}) {
  const tones = {
    default: "bg-rule",
    strong: "bg-rule-strong",
    accent: "bg-accent",
    inverse: "bg-on-ground-rule",
  };

  return (
    <span
      aria-hidden="true"
      data-rule-draw={animate ? "" : undefined}
      style={index === undefined ? undefined : ({ "--i": index } as React.CSSProperties)}
      className={`block w-full ${weight === "thick" ? "h-[2px]" : "h-px"} ${
        tones[tone]
      } ${className}`}
    />
  );
}
