import Link from "next/link";
import { packages } from "@/data/packages";
import type { BookingStatus } from "@/types";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

export function BookingFilters({
  query,
  status,
  packageSlug,
}: {
  query: string;
  status: BookingStatus | "all";
  packageSlug: string;
}) {
  return (
    <form className="grid gap-4 border-b border-stone-light/70 pb-6 lg:grid-cols-[1.2fr_0.65fr_0.75fr_auto] lg:items-end">
      <div className="grid gap-2">
        <label
          htmlFor="q"
          className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-text-muted"
        >
          Search
        </label>
        <Input
          id="q"
          name="q"
          defaultValue={query}
          placeholder="Reference, guest name, email, or phone"
        />
      </div>
      <div className="grid gap-2">
        <label
          htmlFor="status"
          className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-text-muted"
        >
          Status
        </label>
        <Select id="status" name="status" defaultValue={status}>
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </Select>
      </div>
      <div className="grid gap-2">
        <label
          htmlFor="package"
          className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-text-muted"
        >
          Package
        </label>
        <Select id="package" name="package" defaultValue={packageSlug}>
          <option value="">All packages</option>
          {packages.map((pkg) => (
            <option key={pkg.slug} value={pkg.slug}>
              {pkg.name}
            </option>
          ))}
        </Select>
      </div>
      <div className="flex gap-3 lg:justify-end">
        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          Apply Filters
        </Button>
        <Link
          href="/admin/bookings"
          className={buttonVariants({
            variant: "secondary",
            className: "w-full sm:w-auto",
          })}
        >
          Reset
        </Link>
      </div>
    </form>
  );
}
