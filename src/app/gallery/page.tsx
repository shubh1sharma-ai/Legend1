import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { galleryImages } from "@/lib/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Indo Legal Services' office, team, and events.",
};

export default function GalleryPage() {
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
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-sm border border-line bg-white text-center"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brass-500">
                {image.category}
              </span>
              <span className="text-sm text-ink/40">Image placeholder</span>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink/50">
          These are placeholder tiles — replace with real photos via the
          admin panel (once built) or by adding image files directly.
        </p>
      </Section>
    </>
  );
}
