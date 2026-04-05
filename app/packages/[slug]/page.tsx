import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PackageGallery } from "@/components/packages/PackageGallery";
import { StructuredData } from "@/components/seo/StructuredData";
import { buttonVariants } from "@/components/ui/Button";
import { bookingRules } from "@/data/resort";
import { packages } from "@/data/packages";
import {
  absoluteUrl,
  buildMetadata,
  createBreadcrumbSchema,
  siteConfig,
} from "@/lib/site";
import { formatPHP } from "@/lib/utils";

type PackageDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: PackageDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packages.find((item) => item.slug === slug);

  if (!pkg) {
    return buildMetadata({ title: "Package Not Found | Cirok Tagaytay" });
  }

  return buildMetadata({
    title: `${pkg.name} | Cirok Tagaytay`,
    description: pkg.description,
    path: `/packages/${pkg.slug}`,
    image: pkg.images[0],
    keywords: [pkg.name, "Tagaytay penthouse package", `up to ${pkg.maxGuests} guests`],
  });
}

export default async function PackageDetailPage({ params }: PackageDetailPageProps) {
  const { slug } = await params;
  const pkg = packages.find((item) => item.slug === slug);

  if (!pkg) {
    notFound();
  }

  const schema = [
    createBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Packages", path: "/packages" },
      { name: pkg.name, path: `/packages/${pkg.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: pkg.name,
      description: pkg.longDescription,
      image: pkg.images.map((image) => absoluteUrl(image)),
      brand: {
        "@type": "Brand",
        name: siteConfig.name,
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "PHP",
        price: pkg.price,
        availability: "https://schema.org/InStock",
        url: absoluteUrl(`/packages/${pkg.slug}`),
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Guest capacity",
          value: `Up to ${pkg.maxGuests} guests`,
        },
        {
          "@type": "PropertyValue",
          name: "Package highlight",
          value: pkg.highlight,
        },
      ],
    },
  ];

  return (
    <div className="section-shell">
      <StructuredData data={schema} />
      <div className="section-inner space-y-12">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <PackageGallery pkg={pkg} />
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="eyebrow text-moss">{pkg.highlight}</p>
              <h1 className="display-title text-5xl text-text md:text-6xl">
                {pkg.name}
              </h1>
              <p className="text-base leading-7 text-text-muted md:text-lg">
                {pkg.longDescription}
              </p>
            </div>
            <div className="space-y-3 border-y border-stone-light py-6">
              <div className="flex items-center justify-between text-sm text-text-muted">
                <span>Package rate</span>
                <span className="font-medium text-text">{formatPHP(pkg.price)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-text-muted">
                <span>Guests</span>
                <span className="font-medium text-text">Up to {pkg.maxGuests}</span>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {pkg.features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-sm border border-stone-light bg-white/80 px-4 py-3 text-sm text-text-muted"
                >
                  {feature}
                </li>
              ))}
            </ul>
            <div className="rounded-sm border border-stone-light bg-stone-pale/70 px-5 py-5">
              <p className="eyebrow text-moss">Stay Notes</p>
              <div className="mt-4 grid gap-2">
                {bookingRules.map((rule) => (
                  <p key={rule} className="text-sm leading-6 text-text-muted">
                    {rule}
                  </p>
                ))}
              </div>
            </div>
            <Link
              href={`/booking?package=${pkg.slug}`}
              className={buttonVariants({ className: "w-full sm:w-auto" })}
            >
              Reserve This Package
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
