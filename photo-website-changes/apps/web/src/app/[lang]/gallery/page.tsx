import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { ImageSlot } from "@/components/media/Placeholders";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { mediaUrl } from "@/lib/api";
import { getGalleryImages, type GalleryImage } from "@/lib/data/gallery";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { shouldUnoptimizeImage } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { galleryFallbackPhotos, pageHeaderPhotos } from "@/lib/site-images";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = await getDictionary(raw);
  return buildPageMetadata({
    lang: raw,
    path: "/gallery",
    title: dict.gallery.title,
    description: dict.gallery.metaDescription,
  });
}

/**
 * Macrostructure: 08 · Photographic (visual family).
 *
 * Images run at varying sizes in a mosaic rather than as a uniform four-up grid
 * of identical thumbnails — the size variation is the rhythm, and it stops the
 * page reading as a contact sheet. Captions sit under the image as plate lines,
 * not as card footers, and there are no frames.
 *
 * With no uploads the page renders labelled aspect-ratio slots at the same
 * rhythm, so the layout is legible before any photograph exists and it is
 * obvious to whoever manages the CMS what shape of file each slot wants.
 */
export default async function GalleryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [images, dict] = await Promise.all([getGalleryImages(), getDictionary(lang)]);

  // The mosaic. Every third plate runs wide, every fifth runs tall, so a long
  // gallery keeps varying instead of settling into a grid.
  const spanFor = (index: number) => {
    if (index % 7 === 0) return "sm:col-span-2 aspect-[16/9]";
    if (index % 5 === 2) return "aspect-[3/4]";
    return "aspect-[4/3]";
  };

  return (
    <>
      <PageHeader
        eyebrow={dict.gallery.eyebrow}
        title={dict.gallery.headline}
        lede={dict.gallery.lead}
        backgroundPhoto={pageHeaderPhotos.gallery}
      />

      <Section>
        <Container>
          {images.length === 0 ? (
            <>
              <p className="mb-xl max-w-[52ch] text-md text-ink-3">{dict.gallery.empty}</p>
              <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3">
                {galleryFallbackPhotos.map((photo, index) => {
                  const spanClass = spanFor(index);
                  const wide = spanClass.includes("col-span-2");
                  return (
                    <figure
                      key={photo.src}
                      data-reveal
                      style={{ "--i": index % 4 } as React.CSSProperties}
                      className={wide ? "sm:col-span-2" : ""}
                    >
                      <div className={`relative w-full overflow-hidden bg-paper-2 ${spanClass}`}>
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover"
                          sizes={
                            wide
                              ? "(min-width: 640px) 66vw, 100vw"
                              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          }
                          loading={index < 2 ? "eager" : "lazy"}
                          priority={index === 0}
                        />
                      </div>
                    </figure>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image, index) => (
                <Plate
                  key={`${image.imageUrl}-${index}`}
                  image={image}
                  index={index}
                  spanClass={spanFor(index)}
                  fallbackLabel={dict.gallery.slotLabel}
                />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}

function Plate({
  image,
  index,
  spanClass,
  fallbackLabel,
}: {
  image: GalleryImage;
  index: number;
  spanClass: string;
  fallbackLabel: string;
}) {
  const src = mediaUrl(image.imageUrl);
  const wide = spanClass.includes("col-span-2");

  return (
    <figure
      data-reveal
      style={{ "--i": index % 4 } as React.CSSProperties}
      className={wide ? "sm:col-span-2" : ""}
    >
      <div className={`relative w-full overflow-hidden bg-paper-2 ${spanClass}`}>
        {src ? (
          <Image
            src={src}
            alt={image.caption ?? image.category ?? ""}
            fill
            className="object-cover"
            unoptimized={shouldUnoptimizeImage(src)}
            sizes={wide ? "(min-width: 640px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            // Never lazy-load what is likely to be the LCP element.
            loading={index < 2 ? "eager" : "lazy"}
            priority={index === 0}
          />
        ) : (
          <ImageSlot label={fallbackLabel} className="absolute inset-0 h-full" />
        )}
      </div>

      {image.caption || image.category ? (
        <figcaption className="mt-sm flex flex-wrap items-baseline gap-x-sm gap-y-2xs text-xs">
          {image.category ? (
            <span className="font-outlier uppercase tracking-[0.14em] text-accent-deep">
              {image.category}
            </span>
          ) : null}
          {image.caption ? <span className="text-ink-3">{image.caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
