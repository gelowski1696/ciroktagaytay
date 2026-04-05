"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { buttonVariants } from "@/components/ui/Button";
import type { BookingHistoryItem, BookingRecord } from "@/types";
import { cn, formatDateTime } from "@/lib/utils";

function describeHistoryItem(item: BookingHistoryItem) {
  if (item.action === "admin_note_updated") {
    return "Admin notes updated";
  }

  if (item.action === "status_changed") {
    if (item.toStatus === "confirmed") {
      return "Booking confirmed";
    }

    if (item.toStatus === "cancelled") {
      return "Booking cancelled";
    }

    return "Booking status changed";
  }

  return "Booking requested";
}

function TimelineEntries({
  booking,
  history,
}: {
  booking: BookingRecord;
  history: BookingHistoryItem[];
}) {
  const entries = useMemo(
    () => [
      {
        id: `request-${booking.id}`,
        label: "Booking requested",
        note: booking.notes?.trim() ? `Guest note: ${booking.notes.trim()}` : null,
        actor: booking.name,
        createdAt: booking.createdAt,
      },
      ...history.map((item) => ({
        id: item.id,
        label: describeHistoryItem(item),
        note: item.note,
        actor: item.actor,
        createdAt: item.createdAt,
      })),
    ],
    [booking, history],
  );

  return (
    <div className="grid gap-5">
      {entries.map((entry, index) => (
        <div key={entry.id} className="relative pl-6">
          {index < entries.length - 1 ? (
            <span className="absolute left-[5px] top-6 h-[calc(100%+1.25rem)] w-px bg-stone-light" />
          ) : null}
          <span className="absolute left-0 top-1.5 h-3 w-3 rounded-sm border border-moss bg-moss-pale" />
          <div className="grid gap-1">
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-text">
              {entry.label}
            </p>
            <p className="text-sm text-text-muted">{formatDateTime(entry.createdAt)}</p>
            {entry.actor ? (
              <p className="text-sm leading-7 text-text-muted">By {entry.actor}</p>
            ) : null}
            {entry.note ? (
              <p className="text-sm leading-7 text-text-muted">{entry.note}</p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export function BookingTimeline({
  booking,
  history,
}: {
  booking: BookingRecord;
  history: BookingHistoryItem[];
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={buttonVariants({
          variant: "secondary",
          className: "w-full sm:w-auto",
        })}
      >
        View History
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(44,44,42,0.42)] p-3 sm:items-center sm:p-6"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[86vh] w-full max-w-3xl overflow-hidden rounded-sm border border-stone-light bg-white"
            >
              <div className="flex items-start justify-between gap-4 border-b border-stone-light px-5 py-5 md:px-6">
                <div className="space-y-2">
                  <p className="eyebrow text-moss">History</p>
                  <h2 className="font-display text-3xl font-light text-text md:text-4xl">
                    {booking.reference}
                  </h2>
                  <p className="text-sm leading-7 text-text-muted">
                    Timeline of request activity and internal admin updates for this
                    record.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "secondary" }),
                    "min-w-0 px-4 py-2 text-xs",
                  )}
                >
                  Close
                </button>
              </div>

              <div className="max-h-[calc(86vh-7.5rem)] overflow-y-auto px-5 py-5 md:px-6">
                <TimelineEntries booking={booking} history={history} />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
