import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { absoluteUrl, getSiteUrl } from "./site-url";

type PageMetaInput = {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  image?: string | null;
  type?: "website" | "article";
};

/** Build title/description + Open Graph / Twitter / canonical / hreflang for a page. */
export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  image,
  type = "website",
}: PageMetaInput): Metadata {
  const bare = path.startsWith("/") ? path : `/${path}`;
  const canonicalPath = localePath(lang, bare === "/" ? "/" : bare);
  const url = absoluteUrl(canonicalPath);
  const enUrl = absoluteUrl(localePath("en", bare === "/" ? "/" : bare));
  const hiUrl = absoluteUrl(localePath("hi", bare === "/" ? "/" : bare));
  const ogImage = image || absoluteUrl("/logo-on-dark.png");

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: enUrl,
        hi: hiUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      type,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: lang === "hi" ? ["en_IN"] : ["hi_IN"],
      url,
      siteName: "Indo Legal Services",
      title,
      description,
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function rootMetadataBase(): Metadata {
  return {
    metadataBase: new URL(getSiteUrl()),
  };
}
