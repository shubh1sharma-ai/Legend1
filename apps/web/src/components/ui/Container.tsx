import type { ReactNode } from "react";

/**
 * The page's horizontal frame. `--page-gutter` is a clamp, so the gutter grows
 * with the viewport instead of stepping at breakpoints.
 *
 * `wide` is the editorial measure — content sits inside a 1280px column with a
 * deliberately generous margin, which is what gives the Specimen family its
 * whitespace. `full` keeps only the gutter, for full-bleed rules and image bands.
 */
export function Container({
  children,
  className = "",
  width = "wide",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  width?: "wide" | "full" | "text";
  as?: "div" | "section" | "header" | "footer" | "article" | "nav";
}) {
  const max =
    width === "text" ? "max-w-[76ch]" : width === "full" ? "max-w-none" : "max-w-[80rem]";

  return (
    <Tag className={`mx-auto w-full px-gutter ${max} ${className}`}>{children}</Tag>
  );
}
