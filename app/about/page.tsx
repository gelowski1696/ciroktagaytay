import type { Metadata } from "next";
import { bookingRules, penthouseAmenities, ratePackages } from "@/data/resort";
import { formatPHP } from "@/lib/utils";
import { buildMetadata } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "About | Cirok Tagaytay",
    description:
      "Learn more about the penthouse amenities, rates, and stay details at Cirok Tagaytay.",
    path: "/about",
  });
}

export default function AboutPage() {
  return (
    <div className="section-shell">
      <div className="section-inner space-y-14">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            <p className="eyebrow text-moss">About The Stay</p>
            <h1 className="display-title text-5xl text-text md:text-6xl">
              A scenic Tagaytay penthouse built for family stays, barkadas, and longer weekends.
            </h1>
          <p className="text-base leading-7 text-text-muted md:text-lg">
              Cirok Tagaytay offers a flexible penthouse setup instead of separate
              accommodation categories. Guests book by package size, then receive the matching
              bedroom access while keeping the same living area, balconies, views,
              and core amenities.
          </p>
          </div>
          <div className="grid gap-4">
            {bookingRules.map((rule) => (
              <div
                key={rule}
                className="rounded-sm border border-stone-light bg-white px-6 py-5 text-base leading-7 text-text-muted"
              >
                {rule}
              </div>
            ))}
          </div>
        </div>

        <section className="space-y-6">
          <p className="eyebrow text-moss">About The Resort</p>
          <h2 className="display-title text-4xl text-text md:text-5xl">
            Penthouse amenities
          </h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {penthouseAmenities.map((amenity) => (
              <div
                key={amenity.title}
                className="rounded-sm border border-stone-light bg-white px-6 py-5"
              >
                <h3 className="font-display text-3xl font-light text-text">
                  {amenity.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-text-muted">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <p className="eyebrow text-moss">Rates</p>
          <h2 className="display-title text-4xl text-text md:text-5xl">
            Package rates per night
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {ratePackages.map((rate) => (
              <div
                key={rate.name}
                className="rounded-sm border border-stone-light bg-stone-pale/70 px-6 py-6"
              >
                <p className="eyebrow text-stone">{rate.access}</p>
                <h3 className="mt-3 font-display text-4xl font-light text-text">
                  {rate.name}
                </h3>
                <p className="mt-4 font-display text-5xl font-light text-earth">
                  {formatPHP(rate.price)}
                </p>
                <p className="mt-2 text-sm uppercase tracking-[0.08em] text-text-muted">
                  per night
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
