"use client";

import { useActionState } from "react";
import { initialAdminMutationState } from "@/app/admin/action-state";
import { saveAdminNotesAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import type { BookingRecord } from "@/types";

export function BookingNotesForm({ booking }: { booking: BookingRecord }) {
  const [state, formAction, isPending] = useActionState(
    saveAdminNotesAction,
    initialAdminMutationState,
  );

  return (
    <section className="grid gap-5 rounded-sm border border-stone-light bg-white px-5 py-6 md:px-6">
      <div className="space-y-3 border-b border-stone-light/70 pb-5">
        <p className="eyebrow text-moss">Admin Notes</p>
        <p className="text-sm leading-7 text-text-muted">
          Save internal follow-ups, payment reminders, or coordination notes that
          should stay inside the management workspace.
        </p>
      </div>

      <form action={formAction} className="grid gap-4">
        <input type="hidden" name="bookingId" value={booking.id} />
        <Textarea
          id="adminNotes"
          name="adminNotes"
          defaultValue={booking.adminNotes ?? ""}
          placeholder="Add private notes for the management team."
          className="min-h-40"
        />
        <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? "Saving..." : "Save Admin Notes"}
        </Button>
      </form>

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
    </section>
  );
}
