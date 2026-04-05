import "server-only";
import type { BlockedRange } from "@/types";
import { createServerSupabaseClient } from "@/lib/supabase";
import { enumerateStayDates } from "@/lib/utils";

type ConfirmedBookingRangeRow = {
  id: string;
  checkin: string;
  checkout: string;
};

export async function getConfirmedBookingRanges(
  packageSlug: string,
  options: {
    excludeBookingId?: string;
    fromDate?: string;
  } = {},
) {
  const supabase = createServerSupabaseClient();
  let query = supabase
    .from("bookings")
    .select("id, checkin, checkout")
    .eq("room_slug", packageSlug)
    .eq("status", "confirmed")
    .order("checkin", { ascending: true });

  if (options.excludeBookingId) {
    query = query.neq("id", options.excludeBookingId);
  }

  if (options.fromDate) {
    query = query.gte("checkout", options.fromDate);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return (data ?? []) as ConfirmedBookingRangeRow[];
}

export async function hasConfirmedBookingOverlap(
  packageSlug: string,
  checkin: string,
  checkout: string,
  excludeBookingId?: string,
) {
  const supabase = createServerSupabaseClient();
  let query = supabase
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .eq("room_slug", packageSlug)
    .eq("status", "confirmed")
    .lt("checkin", checkout)
    .gt("checkout", checkin);

  if (excludeBookingId) {
    query = query.neq("id", excludeBookingId);
  }

  const { count, error } = await query;

  if (error) {
    throw error;
  }

  return (count ?? 0) > 0;
}

export function buildAvailabilityCalendarPayload(
  ranges: Array<Pick<ConfirmedBookingRangeRow, "checkin" | "checkout">>,
) {
  const unavailableDates = Array.from(
    new Set(ranges.flatMap((range) => enumerateStayDates(range.checkin, range.checkout))),
  ).sort((left, right) => left.localeCompare(right));

  const blockedRanges: BlockedRange[] = ranges.map((range) => ({
    checkin: range.checkin,
    checkout: range.checkout,
    status: "confirmed",
  }));

  return {
    unavailableDates,
    blockedRanges,
  };
}
