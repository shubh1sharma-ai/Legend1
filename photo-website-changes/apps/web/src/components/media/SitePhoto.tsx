import Image from "next/image";
import type { SitePhoto as SitePhotoType } from "@/lib/site-images";

/**
 * Full-bleed decorative photo with a dark scrim — keeps text readable on existing dark surfaces.
 */
export function SitePhotoBackdrop({
  photo,
  priority = false,
  scrimClassName = "bg-ground/80",
}: {
  photo: SitePhotoType;
  priority?: boolean;
  scrimClassName?: string;
}) {
  return (
    <>
      <Image
        src={photo.src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
        aria-hidden
      />
      <div className={`pointer-events-none absolute inset-0 ${scrimClassName}`} aria-hidden="true" />
    </>
  );
}
