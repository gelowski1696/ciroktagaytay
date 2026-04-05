import type { BookingStatus } from "@/types";
import { cn } from "@/lib/utils";

const statusStyles: Record<BookingStatus, string> = {
  pending: "border-earth/20 bg-earth/5 text-earth",
  confirmed: "border-moss/20 bg-moss-pale text-moss",
  cancelled: "border-stone-light bg-stone-pale text-text-muted",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit rounded-sm border px-2.5 py-1 text-[0.72rem] font-medium uppercase tracking-[0.18em]",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}
