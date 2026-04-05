import Image from "next/image";
import type { ReviewStory } from "@/types";

export function ReviewsGrid({ reviews }: { reviews: ReviewStory[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {reviews.map((review) => (
        <article
          key={review.name}
          className="overflow-hidden rounded-sm border border-stone-light bg-white"
        >
          <div className="relative h-80 w-full bg-stone-pale">
            <Image
              src={review.image}
              alt={`Guest review card shared by ${review.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-3 px-5 py-5">
            <p className="eyebrow text-moss">Guest Review</p>
            <h3 className="font-display text-3xl font-light text-text">{review.highlight}</h3>
            <p className="text-sm leading-6 text-text-muted">{review.summary}</p>
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-earth">
              {review.name}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
