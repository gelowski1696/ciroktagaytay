"use client";

import { DayPicker, type DateRange } from "react-day-picker";
import { enUS } from "react-day-picker/locale";
import { addDays, formatDate, parseDateString, toDateKey } from "@/lib/utils";

type DatePickerProps = {
  checkin: string;
  checkout: string;
  min: string;
  unavailableDates: string[];
  isLoading: boolean;
  error: string | null;
  onChange: (range: { checkin: string; checkout: string }) => void;
};

export function DatePicker({
  checkin,
  checkout,
  min,
  unavailableDates,
  isLoading,
  error,
  onChange,
}: DatePickerProps) {
  const selectedRange: DateRange | undefined = checkin
    ? {
        from: parseDateString(checkin),
        to: checkout ? parseDateString(checkout) : undefined,
      }
    : undefined;

  const unavailableSet = new Set(unavailableDates);
  const minDate = parseDateString(min);
  const endMonth = addDays(minDate, 540);

  return (
    <div className="grid gap-4 rounded-sm border border-stone-light bg-stone-pale/20 p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-sm border border-stone-light bg-white px-4 py-3">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
            Check-In
          </p>
          <p className="mt-2 text-base text-text">
            {checkin ? formatDate(checkin) : "Select arrival"}
          </p>
        </div>
        <div className="rounded-sm border border-stone-light bg-white px-4 py-3">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
            Check-Out
          </p>
          <p className="mt-2 text-base text-text">
            {checkout ? formatDate(checkout) : "Select departure"}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-sm border border-stone-light bg-white p-3">
        <DayPicker
          mode="range"
          locale={enUS}
          selected={selectedRange}
          onSelect={(range) => {
            if (!range?.from) {
              onChange({ checkin: "", checkout: "" });
              return;
            }

            const nextCheckin = toDateKey(range.from);

            if (!range.to || toDateKey(range.to) <= nextCheckin) {
              onChange({ checkin: nextCheckin, checkout: "" });
              return;
            }

            onChange({
              checkin: nextCheckin,
              checkout: toDateKey(range.to),
            });
          }}
          disabled={(date) =>
            toDateKey(date) < min || unavailableSet.has(toDateKey(date))
          }
          modifiers={{
            booked: (date) => unavailableSet.has(toDateKey(date)),
          }}
          modifiersClassNames={{
            booked: "rdp-booked",
          }}
          excludeDisabled
          resetOnSelect
          showOutsideDays
          fixedWeeks
          defaultMonth={checkin ? parseDateString(checkin) : minDate}
          startMonth={minDate}
          endMonth={endMonth}
          className="booking-calendar"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.16em] text-text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-stone-light bg-white" />
          Available
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-moss bg-moss-pale" />
          Selected
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-earth/20 bg-earth/5" />
          Booked
        </span>
      </div>

      {isLoading ? (
        <p className="text-sm text-text-muted">Loading booked dates...</p>
      ) : null}

      {error ? <p className="text-sm text-earth">{error}</p> : null}
    </div>
  );
}
