import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { bookingRules } from "@/data/resort";
import { buildMetadata } from "@/lib/site";

type BookingPageProps = {
  searchParams: Promise<{
    package?: string;
  }>;
};

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Booking Request | Cirok Tagaytay",
    description:
      "Send a booking request for your preferred penthouse package and dates at Cirok Tagaytay.",
    path: "/booking",
  });
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const { package: packageSlug } = await searchParams;

  return (
    <div className="section-shell">
      <div className="section-inner grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-5">
          <p className="eyebrow text-moss">Booking Request</p>
          <h1 className="display-title text-5xl text-text md:text-6xl">
            Plan your stay with dates, guests, and penthouse package details in one place.
          </h1>
          <p className="max-w-xl text-base leading-7 text-text-muted md:text-lg">
            Share your preferred dates and we will confirm availability by email.
            Booking requests are saved to the resort dashboard and sent to the team
            right away.
          </p>
          <div className="grid gap-3 pt-2">
            {bookingRules.map((rule) => (
              <p key={rule} className="text-sm leading-6 text-text-muted">
                {rule}
              </p>
            ))}
          </div>
        </div>
        <BookingForm initialPackage={packageSlug} />
      </div>
    </div>
  );
}
