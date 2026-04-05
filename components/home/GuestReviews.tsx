import Image from "next/image";
import Link from "next/link";
import { ReviewsGrid } from "@/components/reviews/ReviewsGrid";
import { buttonVariants } from "@/components/ui/Button";
import { reviewStories } from "@/data/media";

const guestPhotos = ["/client_photo8.jpg", "/client_photo9.jpg", "/client_photo7.jpg"];

export function GuestReviews() {
  return (
    <section className="section-shell bg-stone-pale/70">
      <div className="section-inner space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow text-moss">Guest Reviews</p>
            <h2 className="display-title text-5xl text-text md:text-6xl">
              Real feedback and real group stays from guests who spent time here.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
              The strongest proof is how guests describe the views, the space, and
              the ease of staying together as a family or group.
            </p>
          </div>
          <Link href="/reviews" className={buttonVariants({ variant: "secondary" })}>
            Read More Reviews
          </Link>
        </div>
        <ReviewsGrid reviews={reviewStories} />
        <div className="grid gap-4 md:grid-cols-3">
          {guestPhotos.map((photo) => (
            <div
              key={photo}
              className="relative h-72 overflow-hidden rounded-sm border border-stone-light bg-white"
            >
              <Image
                src={photo}
                alt="Guests enjoying a group stay at Cirok Tagaytay"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
