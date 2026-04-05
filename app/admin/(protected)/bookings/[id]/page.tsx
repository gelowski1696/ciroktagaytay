import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingActionPanel } from "@/components/admin/BookingActionPanel";
import { BookingNotesForm } from "@/components/admin/BookingNotesForm";
import { BookingStatusBadge } from "@/components/admin/BookingStatusBadge";
import { BookingTimeline } from "@/components/admin/BookingTimeline";
import { buttonVariants } from "@/components/ui/Button";
import { getAdminBookingDetail } from "@/lib/admin-bookings";
import { buildMetadata } from "@/lib/site";
import { formatDate, formatPHP } from "@/lib/utils";

type AdminBookingDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Booking Record | Cirok Tagaytay Admin",
    description:
      "Booking record detail for the internal Cirok Tagaytay admin workspace.",
    path: "/admin/bookings",
    noIndex: true,
  });
}

export default async function AdminBookingDetailPage({
  params,
}: AdminBookingDetailPageProps) {
  const { id } = await params;

  const detail = await getAdminBookingDetail(id);

  if (!detail.booking) {
    notFound();
  }

  const booking = detail.booking;

  return (
    <div className="grid gap-8">
      <section className="grid gap-5 border-b border-stone-light pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/bookings"
            className={buttonVariants({
              variant: "secondary",
              className: "w-full justify-center sm:w-auto",
            })}
          >
            Back To Bookings
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <BookingTimeline booking={booking} history={detail.history} />
            <BookingStatusBadge status={booking.status} />
          </div>
        </div>
        <div className="space-y-3">
          <p className="eyebrow text-moss">Booking Record</p>
          <h1 className="font-display text-4xl font-light text-text md:text-5xl">
            {booking.reference}
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-text-muted md:text-base">
            Core stay details, internal notes, and booking actions in one minimal
            view.
          </p>
        </div>
      </section>

      {detail.schemaError ? (
        <section className="rounded-sm border border-earth/20 bg-earth/5 px-5 py-4 text-sm leading-7 text-earth">
          {detail.schemaError}
        </section>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-6">
          <section className="grid gap-5 rounded-sm border border-stone-light bg-white px-5 py-6 md:px-6">
            <div className="grid gap-4 border-b border-stone-light/70 pb-5 md:grid-cols-2">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Guest Name
                </p>
                <p className="mt-2 text-lg text-text">{booking.name}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Email
                </p>
                <p className="mt-2 text-lg text-text">{booking.email}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Phone
                </p>
                <p className="mt-2 text-lg text-text">{booking.phone}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Submitted
                </p>
                <p className="mt-2 text-lg text-text">{formatDate(booking.createdAt)}</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Package
                </p>
                <p className="mt-2 text-lg text-text">{booking.packageName}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Guests
                </p>
                <p className="mt-2 text-lg text-text">{booking.guests}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Check-In
                </p>
                <p className="mt-2 text-lg text-text">{formatDate(booking.checkin)}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Check-Out
                </p>
                <p className="mt-2 text-lg text-text">{formatDate(booking.checkout)}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Nights
                </p>
                <p className="mt-2 text-lg text-text">{booking.nights}</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                  Total Price
                </p>
                <p className="mt-2 text-lg text-text">{formatPHP(booking.totalPrice)}</p>
              </div>
            </div>
          </section>

          <section className="grid gap-5 rounded-sm border border-stone-light bg-white px-5 py-6 md:px-6">
            <div className="space-y-3 border-b border-stone-light/70 pb-5">
              <p className="eyebrow text-moss">Guest Notes</p>
              <p className="text-sm leading-7 text-text-muted">
                Special requests submitted through the booking form.
              </p>
            </div>
            <div className="rounded-sm border border-stone-light bg-stone-pale/20 px-4 py-4 text-sm leading-7 text-text-muted">
              {booking.notes?.trim()
                ? booking.notes
                : "No special requests were included with this booking request."}
            </div>
          </section>
        </div>

        <div className="grid gap-6">
          <BookingActionPanel booking={booking} />
          <BookingNotesForm booking={booking} />
        </div>
      </div>
    </div>
  );
}
