import Image from "next/image";
import type { Package } from "@/types";

export function PackageGallery({ pkg }: { pkg: Package }) {
  return (
    <div className="grid gap-4">
      <div className="overflow-hidden rounded-sm border border-stone-light bg-stone-pale">
        <Image
          src={pkg.images[0]}
          alt={`${pkg.name} featured view`}
          width={1400}
          height={1000}
          className="h-[420px] w-full object-cover"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {pkg.images.slice(1).map((image, index) => (
          <div
            key={image}
            className="overflow-hidden rounded-sm border border-stone-light bg-stone-pale"
          >
            <Image
              src={image}
              alt={`${pkg.name} detail ${index + 2}`}
              width={900}
              height={700}
              className="h-56 w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
