import type { MetadataRoute } from "next";
import { practiceAreas } from "@/lib/data/practice-areas";
import { locales } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { absoluteUrl } from "@/lib/seo/site-url";
import { apiGetOrNull } from "@/lib/api";

const staticPaths = [
  "/",
  "/about",
  "/practice-areas",
  "/people",
  "/insights",
  "/careers",
  "/contact",
  "/clients",
  "/testimonials",
  "/gallery",
  "/notable-matters",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",
];

type SlugItem = { slug: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [people, insights, jobs] = await Promise.all([
    apiGetOrNull<SlugItem[]>("/api/people"),
    apiGetOrNull<SlugItem[]>("/api/insights"),
    apiGetOrNull<SlugItem[]>("/api/jobs"),
  ]);

  const dynamicPaths = [
    ...practiceAreas.map((a) => `/practice-areas/${a.slug}`),
    ...(people ?? []).map((p) => `/people/${p.slug}`),
    ...(insights ?? []).map((i) => `/insights/${i.slug}`),
    ...(jobs ?? []).map((j) => `/careers`), // list page covers openings; no job detail routes yet
  ];

  // Deduplicate careers if added above
  const allBare = Array.from(new Set([...staticPaths, ...dynamicPaths]));

  const entries: MetadataRoute.Sitemap = [];
  for (const lang of locales) {
    for (const bare of allBare) {
      const path = localePath(lang, bare);
      entries.push({
        url: absoluteUrl(path),
        lastModified: new Date(),
        changeFrequency: bare === "/" ? "weekly" : "monthly",
        priority: bare === "/" ? 1 : bare.split("/").length <= 2 ? 0.8 : 0.6,
        alternates: {
          languages: {
            en: absoluteUrl(localePath("en", bare)),
            hi: absoluteUrl(localePath("hi", bare)),
          },
        },
      });
    }
  }

  return entries;
}
