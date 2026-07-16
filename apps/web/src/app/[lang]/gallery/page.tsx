import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getGalleryImages } from "@/lib/data/gallery";
import { mediaUrl } from "@/lib/api";
import { shouldUnoptimizeImage } from "@/lib/media";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Indo Legal Services' office, team, and events.",
};

export const revalidate = 60;

export default async function GalleryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const galleryImages = await getGalleryImages();

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Gallery
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            Life at the firm
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            A look at our office, our team, and the moments in between.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image, index) => {
            const src = mediaUrl(image.imageUrl);
            return (
              <figure
                key={`${image.caption}-${index}`}
                className="overflow-hidden rounded-sm border border-line bg-white"
              >
                <div className="relative aspect-[4/3] bg-navy-950/5">
                  {src ? (
                    <Image
                      src={src}
                      alt={image.caption ?? image.category ?? "Gallery image"}
                      fill
                      className="object-cover"
                      unoptimized={shouldUnoptimizeImage(src)}
                      sizes="(max-width: 768px) 50vw, 25vw"
                      loading="lazy"
                    />
                  ) : null}
                </div>
                {(image.caption || image.category) && (
                  <figcaption className="px-3 py-2 text-xs text-ink/55">
                    {image.category ? (
                      <span className="font-semibold uppercase tracking-[0.12em] text-brass-500">
                        {image.category}
                      </span>
                    ) : null}
                    {image.caption ? (
                      <span className={image.category ? " ml-2" : ""}>
                        {image.caption}
                      </span>
                    ) : null}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
        {galleryImages.length === 0 ? (
          <p className="mt-8 text-sm text-ink/50">
            Gallery images will appear here once uploaded from the admin panel.
          </p>
        ) : null}
      </Section>
    </>
  );
}
