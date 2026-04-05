import Image from "next/image";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types";

function cardClasses(size: GalleryImage["size"]) {
  if (size === "wide") {
    return "md:col-span-2 h-[21rem] md:h-[28rem]";
  }

  if (size === "portrait") {
    return "h-[28rem]";
  }

  if (size === "landscape") {
    return "h-[20rem]";
  }

  return "h-[22rem]";
}

export function GalleryGrid({
  images,
  compact = false,
}: {
  images: GalleryImage[];
  compact?: boolean;
}) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-3", compact && "xl:grid-cols-4")}>
      {images.map((image) => (
        <article
          key={image.src}
          className={cn(
            "group overflow-hidden rounded-sm border border-stone-light bg-white",
            cardClasses(image.size),
            compact && image.size === "wide" && "xl:col-span-2",
          )}
        >
          <div className="relative h-full w-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(28,33,21,0.85)_100%)] px-5 py-4 text-cream">
              <p className="eyebrow text-moss-pale">{image.category}</p>
              <h3 className="mt-2 font-display text-3xl font-light">{image.title}</h3>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
