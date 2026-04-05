"use client";

import { useActionState } from "react";
import { initialAdminMutationState } from "@/app/admin/action-state";
import { updateBookingStatusAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import type { BookingRecord } from "@/types";
import { formatDateTime } from "@/lib/utils";

function getTodayInManila() {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const parts = formatter.formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value ?? "0000";
  const month = parts.find((part) => part.type === "month")?.value ?? "00";
  const day = parts.find((part) => part.type === "day")?.value ?? "00";

  return `${year}-${month}-${day}`;
}

export function BookingActionPanel({ booking }: { booking: BookingRecord }) {
  const [state, formAction, isPending] = useActionState(
    updateBookingStatusAction,
    initialAdminMutationState,
  );
  const canCancelConfirmed =
    booking.status === "confirmed" && booking.checkin > getTodayInManila();
  const showPendingActions = booking.status === "pending";
  const showCancelConfirmedAction = canCancelConfirmed;
  const showActions = showPendingActions || showCancelConfirmedAction;

  return (
    <section className="grid gap-5 rounded-sm border border-stone-light bg-white px-5 py-6 md:px-6">
      <div className="space-y-3 border-b border-stone-light/70 pb-5">
        <p className="eyebrow text-moss">Status Actions</p>
        <p className="text-sm leading-7 text-text-muted">
          {showPendingActions
            ? "Confirm this request when the booking is approved, or cancel it to free the dates from internal review."
            : showCancelConfirmedAction
              ? "This booking is already confirmed, but you can still cancel it before the check-in date arrives."
              : "This record already has a final status, so booking actions are hidden."}
        </p>
      </div>

      {showActions ? (
        <form action={formAction} className="grid gap-4">
          <input type="hidden" name="bookingId" value={booking.id} />
          <div
            className={`grid gap-3 ${
              showPendingActions ? "sm:grid-cols-2" : "sm:grid-cols-1"
            }`}
          >
            {showPendingActions ? (
              <Button
                type="submit"
                name="action"
                value="confirm"
                disabled={isPending}
                className="w-full"
              >
                {isPending ? "Updating..." : "Confirm Booking"}
              </Button>
            ) : null}
            {showPendingActions || showCancelConfirmedAction ? (
              <Button
                type="submit"
                name="action"
                value="cancel"
                variant="secondary"
                disabled={isPending}
                className="w-full"
              >
                {isPending ? "Updating..." : "Cancel Booking"}
              </Button>
            ) : null}
          </div>
        </form>
      ) : null}

      {state.error ? (
        <p className="rounded-sm border border-earth/20 bg-earth/5 px-4 py-3 text-sm leading-7 text-earth">
          {state.error}
        </p>
      ) : null}

      {state.success ? (
        <p className="rounded-sm border border-moss/20 bg-moss-pale px-4 py-3 text-sm leading-7 text-moss">
          {state.success}
        </p>
      ) : null}

      <div className="grid gap-3 border-t border-stone-light/70 pt-5 text-sm leading-7 text-text-muted">
        {booking.confirmedAt ? (
          <p>
            Confirmed on {formatDateTime(booking.confirmedAt)}
            {booking.confirmedBy ? ` by ${booking.confirmedBy}` : ""}.
          </p>
        ) : null}
        {booking.cancelledAt ? (
          <p>
            Cancelled on {formatDateTime(booking.cancelledAt)}
            {booking.cancelledBy ? ` by ${booking.cancelledBy}` : ""}.
          </p>
        ) : null}
        {booking.status === "confirmed" && !canCancelConfirmed ? (
          <p>
            This confirmed stay can no longer be cancelled because the check-in date
            has already arrived.
          </p>
        ) : null}
        {!booking.confirmedAt && !booking.cancelledAt ? (
          <p>The booking is still waiting for management action.</p>
        ) : null}
      </div>
    </section>
  );
}
