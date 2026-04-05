import type { Metadata } from "next";
import Image from "next/image";
import { ReviewsGrid } from "@/components/reviews/ReviewsGrid";
import { reviewStories } from "@/data/media";
import { buildMetadata } from "@/lib/site";

const guestMoments = [
  "/client_photo1.jpg",
  "/client_photo2.jpg",
  "/client_photo3.jpg",
  "/client_photo4.jpg",
  "/client_photo5.jpg",
  "/client_photo6.jpg",
  "/client_photo7.jpg",
  "/client_photo8.jpg",
  "/client_photo9.jpg",
];

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Guest Reviews | Cirok Tagaytay",
    description:
      "Read guest feedback and browse real group-stay moments from Cirok Tagaytay.",
    path: "/reviews",
  });
}

export default function ReviewsPage() {
  return (
    <div className="section-shell">
      <div className="section-inner space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow text-moss">Guest Reviews</p>
          <h1 className="display-title text-5xl text-text md:text-6xl">
            Guest feedback that speaks to the views, comfort, and group-friendly stay.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
            These review cards and guest moments make the experience feel more real:
            spacious package layouts, scenic views, and stays that work well for families and
            friend groups.
          </p>
        </div>

        <ReviewsGrid reviews={reviewStories} />

        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-stone-light pb-4">
            <div>
              <p className="eyebrow text-stone">Guest Moments</p>
              <h2 className="font-display text-4xl font-light text-text md:text-5xl">
                Real stays, shared meals, and group weekends
              </h2>
            </div>
            <p className="text-sm uppercase tracking-[0.08em] text-text-muted">
              {guestMoments.length} photos
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {guestMoments.map((photo, index) => (
              <div
                key={photo}
                className={`relative overflow-hidden rounded-sm border border-stone-light bg-white ${
                  index % 5 === 0 ? "h-[28rem]" : index % 4 === 0 ? "h-[25rem]" : "h-[22rem]"
                }`}
              >
                <Image
                  src={photo}
                  alt="Guest photo captured during a stay at Cirok Tagaytay"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
