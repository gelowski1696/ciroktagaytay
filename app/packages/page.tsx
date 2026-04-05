import type { Metadata } from "next";
import { PackageCard } from "@/components/packages/PackageCard";
import { packages } from "@/data/packages";
import { buildMetadata } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Packages | Cirok Tagaytay",
    description:
      "Browse penthouse stay packages for 2 to 10 guests at Cirok Tagaytay.",
    path: "/packages",
  });
}

export default function PackagesPage() {
  return (
    <div className="section-shell">
      <div className="section-inner space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow text-moss">Stay Among The Trees</p>
          <h1 className="display-title text-5xl text-text md:text-6xl">
            Penthouse packages shaped around your group size, bedroom access, and stay style.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
            Choose the package that matches your group, from a smaller 2-to-5 guest
            booking to the full 8-to-10 guest penthouse setup.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </div>
    </div>
  );
}
