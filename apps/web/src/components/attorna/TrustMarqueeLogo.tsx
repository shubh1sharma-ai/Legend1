"use client";

import Image from "next/image";
import { useState } from "react";
import { WordmarkPlaceholder } from "@/components/media/Placeholders";
import { shouldUnoptimizeImage } from "@/lib/media";

export function TrustMarqueeLogo({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <WordmarkPlaceholder
        name={alt}
        className="min-h-10 text-sm text-ink-2"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={120}
      height={48}
      className="max-h-10 w-auto object-contain"
      unoptimized={shouldUnoptimizeImage(src)}
      onError={() => setFailed(true)}
    />
  );
}
