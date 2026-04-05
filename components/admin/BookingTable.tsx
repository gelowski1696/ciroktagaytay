import Link from "next/link";
import type { BookingRecord } from "@/types";
import { formatDate, formatPHP } from "@/lib/utils";
import { BookingStatusBadge } from "@/components/admin/BookingStatusBadge";

export function BookingTable({ bookings }: { bookings: BookingRecord[] }) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-sm border border-dashed border-stone-light bg-white px-6 py-12 text-center">
        <p className="eyebrow text-moss">No Matching Bookings</p>
        <p className="mt-4 font-display text-3xl font-light text-text">
          No records matched the current filters.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-text-muted">
          Try clearing the search, switching the booking status, or viewing all
          packages to see the full record list again.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div className="overflow-hidden rounded-sm border border-stone-light bg-white">
        <div className="hidden overflow-x-auto lg:block">
          <table className="min-w-full border-collapse">
            <thead className="border-b border-stone-light bg-stone-pale/70">
              <tr className="text-left text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
                <th className="px-5 py-4 font-medium">Reference</th>
                <th className="px-5 py-4 font-medium">Guest</th>
                <th className="px-5 py-4 font-medium">Package</th>
                <th className="px-5 py-4 font-medium">Stay</th>
                <th className="px-5 py-4 font-medium">Total</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Created</th>
                <th className="px-5 py-4 font-medium">Record</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-stone-light/70 text-sm text-text last:border-b-0"
                >
                  <td className="px-5 py-4 align-top">
                    <p className="font-medium uppercase tracking-[0.12em]">
                      {booking.reference}
                    </p>
                    <p className="mt-2 text-text-muted">{booking.phone}</p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p className="font-medium">{booking.name}</p>
                    <p className="mt-2 text-text-muted">{booking.email}</p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p>{booking.packageName}</p>
                    <p className="mt-2 text-text-muted">
                      {booking.guests} guest{booking.guests === 1 ? "" : "s"}
                    </p>
                  </td>
                  <td className="px-5 py-4 align-top text-text-muted">
                    <p>{formatDate(booking.checkin)}</p>
                    <p className="mt-2">{formatDate(booking.checkout)}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.16em]">
                      {booking.nights} night{booking.nights === 1 ? "" : "s"}
                    </p>
                  </td>
                  <td className="px-5 py-4 align-top font-medium">
                    {formatPHP(booking.totalPrice)}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <BookingStatusBadge status={booking.status} />
                  </td>
                  <td className="px-5 py-4 align-top text-text-muted">
                    {formatDate(booking.createdAt)}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <Link
                      href={`/admin/bookings/${booking.id}`}
                      className="text-xs font-medium uppercase tracking-[0.16em] text-moss hover:text-moss-light"
                    >
                      View Record
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 p-4 lg:hidden">
          {bookings.map((booking) => (
            <article
              key={booking.id}
              className="rounded-sm border border-stone-light bg-stone-pale/20 px-4 py-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-muted">
                    {booking.reference}
                  </p>
                  <p className="mt-2 text-lg text-text">{booking.name}</p>
                </div>
                <BookingStatusBadge status={booking.status} />
              </div>
              <div className="mt-4 grid gap-2 text-sm leading-6 text-text-muted">
                <p>{booking.packageName}</p>
                <p>
                  {formatDate(booking.checkin)} to {formatDate(booking.checkout)}
                </p>
                <p>
                  {booking.guests} guest{booking.guests === 1 ? "" : "s"} ·{" "}
                  {formatPHP(booking.totalPrice)}
                </p>
                <p>{booking.email}</p>
              </div>
              <Link
                href={`/admin/bookings/${booking.id}`}
                className="mt-5 inline-flex text-xs font-medium uppercase tracking-[0.16em] text-moss"
              >
                Open Record
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
