import type { Metadata } from "next";
import { BookingFilters } from "@/components/admin/BookingFilters";
import { BookingTable } from "@/components/admin/BookingTable";
import { packages } from "@/data/packages";
import {
  getAdminBookingStats,
  listAdminBookings,
} from "@/lib/admin-bookings";
import { buildMetadata } from "@/lib/site";
import type { BookingStatus } from "@/types";

type AdminBookingsPageProps = {
  searchParams: Promise<{
    q?: string;
    status?: string;
    package?: string;
  }>;
};

function normalizeStatus(status: string | undefined) {
  const allowed: Array<BookingStatus | "all"> = [
    "all",
    "pending",
    "confirmed",
    "cancelled",
  ];

  return allowed.includes((status ?? "all") as BookingStatus | "all")
    ? ((status ?? "all") as BookingStatus | "all")
    : "all";
}

function normalizePackage(packageSlug: string | undefined) {
  if (!packageSlug) {
    return "";
  }

  return packages.some((pkg) => pkg.slug === packageSlug) ? packageSlug : "";
}

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Admin Bookings | Cirok Tagaytay",
    description:
      "Internal booking records, filters, and request monitoring for Cirok Tagaytay.",
    path: "/admin/bookings",
    noIndex: true,
  });
}

export default async function AdminBookingsPage({
  searchParams,
}: AdminBookingsPageProps) {
  const { q, status, package: packageSlug } = await searchParams;
  const filters = {
    query: q?.trim() ?? "",
    status: normalizeStatus(status),
    packageSlug: normalizePackage(packageSlug),
  };

  let loadError: string | null = null;
  let bookings = [] as Awaited<ReturnType<typeof listAdminBookings>>;
  let stats = {
    total: 0,
    pending: 0,
    confirmed: 0,
    cancelled: 0,
  };

  try {
    [bookings, stats] = await Promise.all([
      listAdminBookings(filters),
      getAdminBookingStats(),
    ]);
  } catch {
    loadError = "Could not load booking records from Supabase right now.";
  }

  const statCards = [
    {
      label: "Total records",
      value: stats.total,
      tone: "text-text",
    },
    {
      label: "Pending",
      value: stats.pending,
      tone: "text-earth",
    },
    {
      label: "Confirmed",
      value: stats.confirmed,
      tone: "text-moss",
    },
    {
      label: "Cancelled",
      value: stats.cancelled,
      tone: "text-text-muted",
    },
  ];

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 border-b border-stone-light pb-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow text-moss">Bookings</p>
            <h1 className="font-display text-3xl font-light text-text md:text-4xl">
              Internal booking records
            </h1>
            <p className="text-sm leading-7 text-text-muted">
              Review requests, filter records, and monitor current booking status.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="min-w-[8rem] rounded-sm border border-stone-light bg-white px-4 py-3"
              >
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-text-muted">
                  {card.label}
                </p>
                <p className={`mt-2 text-lg font-medium ${card.tone}`}>{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 rounded-sm border border-stone-light bg-white px-5 py-6 md:px-6">
        <BookingFilters
          query={filters.query}
          status={filters.status}
          packageSlug={filters.packageSlug}
        />
        {loadError ? (
          <div className="rounded-sm border border-earth/20 bg-earth/5 px-5 py-4 text-sm leading-7 text-earth">
            {loadError}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-4 text-sm text-text-muted">
              <p>
                Showing <span className="text-text">{bookings.length}</span> record
                {bookings.length === 1 ? "" : "s"}
              </p>
              <p className="hidden md:block">
                Protected route: only signed-in admins can view this workspace.
              </p>
            </div>
            <BookingTable bookings={bookings} />
          </>
        )}
      </section>
    </div>
  );
}
