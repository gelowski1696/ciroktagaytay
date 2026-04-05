import Link from "next/link";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { buttonVariants } from "@/components/ui/Button";
import { galleryImages } from "@/data/media";

export function GalleryShowcase() {
  const previewImages = galleryImages.slice(0, 8);

  return (
    <section className="section-shell">
      <div className="section-inner space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow text-moss">Gallery</p>
          <h2 className="display-title text-5xl text-text md:text-6xl">
            A clearer look at the package spaces, views, and atmosphere around the stay.
          </h2>
            <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
              Browse the spaces, scenery, and shared moments that shape a Cirok
              Tagaytay weekend.
            </p>
          </div>
          <Link href="/gallery" className={buttonVariants({ variant: "secondary" })}>
            View Full Gallery
          </Link>
        </div>
        <GalleryGrid images={previewImages} compact />
      </div>
    </section>
  );
}
