import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryImages } from "@/data/media";
import { buildMetadata } from "@/lib/site";

const categories = ["Resort Views", "Interiors", "Guest Moments"] as const;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Gallery | Cirok Tagaytay",
    description:
      "Explore the resort views, package interiors, and guest moments captured at Cirok Tagaytay.",
    path: "/gallery",
  });
}

export default function GalleryPage() {
  return (
    <div className="section-shell">
      <div className="section-inner space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow text-moss">Gallery</p>
          <h1 className="display-title text-5xl text-text md:text-6xl">
            Every space, view, and guest moment in one visual walk-through.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
            This gallery gathers the packages, shared spaces, scenery, amenities, and
            guest photos you added so visitors can get a fuller feel for the stay.
          </p>
        </div>

        {categories.map((category) => {
          const images = galleryImages.filter((image) => image.category === category);

          return (
            <section key={category} className="space-y-6">
              <div className="flex items-end justify-between gap-4 border-b border-stone-light pb-4">
                <div>
                  <p className="eyebrow text-stone">{category}</p>
                  <h2 className="font-display text-4xl font-light text-text md:text-5xl">
                    {category}
                  </h2>
                </div>
                <p className="text-sm uppercase tracking-[0.08em] text-text-muted">
                  {images.length} photos
                </p>
              </div>
              <GalleryGrid images={images} />
            </section>
          );
        })}
      </div>
    </div>
  );
}
