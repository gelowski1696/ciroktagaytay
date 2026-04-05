import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/site";

type BookingConfirmationPageProps = {
  searchParams: Promise<{
    ref?: string;
  }>;
};

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Booking Confirmation | Cirok Tagaytay",
    description: "Your booking request has been received by Cirok Tagaytay.",
    path: "/booking/confirmation",
    noIndex: true,
  });
}

export default async function BookingConfirmationPage({
  searchParams,
}: BookingConfirmationPageProps) {
  const { ref } = await searchParams;

  return (
    <div className="section-shell">
      <div className="section-inner max-w-3xl">
        <div className="rounded-sm border border-stone-light bg-white px-8 py-12 text-center shadow-[0_18px_60px_rgba(44,44,42,0.08)]">
          <p className="eyebrow text-moss">Request Received</p>
          <h1 className="display-title mt-4 text-5xl text-text md:text-6xl">
            Your stay inquiry is on its way to our team.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-text-muted md:text-lg">
            We have saved your booking request and will follow up through email with
            availability details and next steps.
          </p>
          <div className="mx-auto mt-8 max-w-md rounded-sm border border-stone-light bg-stone-pale px-6 py-5">
            <p className="eyebrow text-stone">Reference Number</p>
            <p className="mt-3 font-body text-2xl font-medium tracking-[0.08em] text-text">
              {ref ?? "Pending"}
            </p>
          </div>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/packages" className={buttonVariants()}>
              Explore More Packages
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "secondary" })}
            >
              Contact The Resort
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
