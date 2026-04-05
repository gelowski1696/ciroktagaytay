import "server-only";
import type {
  BookingHistoryItem,
  BookingRecord,
  BookingStatus,
} from "@/types";
import { hasConfirmedBookingOverlap } from "@/lib/booking-availability";
import { createServerSupabaseClient } from "@/lib/supabase";

export interface AdminBookingFilters {
  query?: string;
  status?: BookingStatus | "all";
  packageSlug?: string;
}

export interface AdminBookingStats {
  total: number;
  pending: number;
  confirmed: number;
  cancelled: number;
}

export interface AdminBookingDetail {
  booking: BookingRecord | null;
  history: BookingHistoryItem[];
  schemaError: string | null;
}

type BookingRow = {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  room_slug: string;
  room_name: string;
  checkin: string;
  checkout: string;
  nights: number;
  guests: number;
  total_price: number;
  notes: string | null;
  admin_notes?: string | null;
  status: BookingStatus;
  created_at: string;
  updated_at?: string | null;
  confirmed_at?: string | null;
  confirmed_by?: string | null;
  cancelled_at?: string | null;
  cancelled_by?: string | null;
};

type BookingHistoryRow = {
  id: string;
  booking_id: string;
  action: string;
  from_status: BookingStatus | null;
  to_status: BookingStatus | null;
  note: string | null;
  actor: string | null;
  created_at: string;
};

const baseBookingSelect =
  "id, reference, name, email, phone, room_slug, room_name, checkin, checkout, nights, guests, total_price, notes, status, created_at";

const enhancedBookingSelect = `${baseBookingSelect}, admin_notes, updated_at, confirmed_at, confirmed_by, cancelled_at, cancelled_by`;

function mapBooking(record: BookingRow) {
  return {
    id: record.id,
    reference: record.reference,
    name: record.name,
    email: record.email,
    phone: record.phone,
    packageSlug: record.room_slug,
    packageName: record.room_name,
    checkin: record.checkin,
    checkout: record.checkout,
    nights: record.nights,
    guests: record.guests,
    totalPrice: record.total_price,
    notes: record.notes ?? "",
    adminNotes: record.admin_notes ?? "",
    status: record.status,
    createdAt: record.created_at,
    updatedAt: record.updated_at ?? record.created_at,
    confirmedAt: record.confirmed_at ?? null,
    confirmedBy: record.confirmed_by ?? null,
    cancelledAt: record.cancelled_at ?? null,
    cancelledBy: record.cancelled_by ?? null,
  } satisfies BookingRecord;
}

function mapHistory(record: BookingHistoryRow) {
  return {
    id: record.id,
    bookingId: record.booking_id,
    action:
      record.action === "admin_note_updated" || record.action === "status_changed"
        ? record.action
        : "booking_requested",
    fromStatus: record.from_status,
    toStatus: record.to_status,
    note: record.note,
    actor: record.actor,
    createdAt: record.created_at,
  } satisfies BookingHistoryItem;
}

function escapeLike(value: string) {
  return value.replace(/[%*,]/g, " ").trim();
}

function isMissingAdminSchema(error: { message?: string } | null) {
  const message = error?.message?.toLowerCase() ?? "";

  return (
    message.includes("admin_notes") ||
    message.includes("updated_at") ||
    message.includes("confirmed_at") ||
    message.includes("confirmed_by") ||
    message.includes("cancelled_at") ||
    message.includes("cancelled_by") ||
    message.includes("booking_history")
  );
}

function getSchemaUpgradeMessage() {
  return "Run supabase/phase-3-admin-bookings.sql in Supabase to enable admin notes, status history, and confirmation actions.";
}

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

function canCancelConfirmedBooking(checkin: string) {
  return checkin > getTodayInManila();
}

async function fetchBookingRow(id: string) {
  const supabase = createServerSupabaseClient();
  const enhancedResult = await supabase
    .from("bookings")
    .select(enhancedBookingSelect)
    .eq("id", id)
    .maybeSingle();

  if (!enhancedResult.error) {
    return {
      row: enhancedResult.data as BookingRow | null,
      schemaError: null,
    };
  }

  if (!isMissingAdminSchema(enhancedResult.error)) {
    throw enhancedResult.error;
  }

  const fallbackResult = await supabase
    .from("bookings")
    .select(baseBookingSelect)
    .eq("id", id)
    .maybeSingle();

  if (fallbackResult.error) {
    throw fallbackResult.error;
  }

  return {
    row: fallbackResult.data as BookingRow | null,
    schemaError: getSchemaUpgradeMessage(),
  };
}

export async function listAdminBookings(filters: AdminBookingFilters = {}) {
  const supabase = createServerSupabaseClient();
  let query = supabase
    .from("bookings")
    .select(baseBookingSelect)
    .order("created_at", { ascending: false });

  if (filters.status && filters.status !== "all") {
    query = query.eq("status", filters.status);
  }

  if (filters.packageSlug) {
    query = query.eq("room_slug", filters.packageSlug);
  }

  if (filters.query) {
    const search = escapeLike(filters.query);

    if (search) {
      query = query.or(
        `reference.ilike.%${search}%,name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`,
      );
    }
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return (data ?? []).map((record) => mapBooking(record as BookingRow));
}

async function countBookings(status?: BookingStatus) {
  const supabase = createServerSupabaseClient();
  let query = supabase
    .from("bookings")
    .select("id", { count: "exact", head: true });

  if (status) {
    query = query.eq("status", status);
  }

  const { count, error } = await query;

  if (error) {
    throw error;
  }

  return count ?? 0;
}

export async function getAdminBookingStats() {
  const [total, pending, confirmed, cancelled] = await Promise.all([
    countBookings(),
    countBookings("pending"),
    countBookings("confirmed"),
    countBookings("cancelled"),
  ]);

  return {
    total,
    pending,
    confirmed,
    cancelled,
  } satisfies AdminBookingStats;
}

export async function getAdminBookingById(id: string) {
  const result = await fetchBookingRow(id);

  return result.row ? mapBooking(result.row) : null;
}

export async function getAdminBookingDetail(id: string) {
  const { row, schemaError } = await fetchBookingRow(id);

  if (!row) {
    return {
      booking: null,
      history: [],
      schemaError,
    } satisfies AdminBookingDetail;
  }

  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("booking_history")
    .select("id, booking_id, action, from_status, to_status, note, actor, created_at")
    .eq("booking_id", id)
    .order("created_at", { ascending: true });

  if (error && !isMissingAdminSchema(error)) {
    throw error;
  }

  return {
    booking: mapBooking(row),
    history: error ? [] : (data ?? []).map((item) => mapHistory(item as BookingHistoryRow)),
    schemaError: schemaError ?? (error ? getSchemaUpgradeMessage() : null),
  } satisfies AdminBookingDetail;
}

async function insertBookingHistory(args: {
  bookingId: string;
  action: BookingHistoryItem["action"];
  fromStatus?: BookingStatus | null;
  toStatus?: BookingStatus | null;
  note?: string | null;
  actor?: string | null;
}) {
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("booking_history").insert({
    booking_id: args.bookingId,
    action: args.action,
    from_status: args.fromStatus ?? null,
    to_status: args.toStatus ?? null,
    note: args.note ?? null,
    actor: args.actor ?? null,
  });

  if (error) {
    throw error;
  }
}

export async function updateAdminBookingNotes(args: {
  bookingId: string;
  adminNotes: string;
  actor: string;
}) {
  const { row } = await fetchBookingRow(args.bookingId);

  if (!row) {
    throw new Error("Booking record not found.");
  }

  const trimmedNotes = args.adminNotes.trim();
  const currentNotes = row.admin_notes?.trim() ?? "";

  if (trimmedNotes === currentNotes) {
    return {
      success: true,
      message: "Admin notes are already up to date.",
    } as const;
  }

  const supabase = createServerSupabaseClient();
  const timestamp = new Date().toISOString();
  const { error } = await supabase
    .from("bookings")
    .update({
      admin_notes: trimmedNotes,
      updated_at: timestamp,
    })
    .eq("id", args.bookingId);

  if (error) {
    if (isMissingAdminSchema(error)) {
      throw new Error(getSchemaUpgradeMessage());
    }

    throw error;
  }

  try {
    await insertBookingHistory({
      bookingId: args.bookingId,
      action: "admin_note_updated",
      fromStatus: row.status,
      toStatus: row.status,
      note: trimmedNotes || "Admin notes cleared.",
      actor: args.actor,
    });
  } catch (error) {
    if (isMissingAdminSchema(error as { message?: string })) {
      throw new Error(getSchemaUpgradeMessage());
    }

    throw error;
  }

  return {
    success: true,
    message: trimmedNotes
      ? "Admin notes saved to this booking record."
      : "Admin notes cleared from this booking record.",
  } as const;
}

export async function updateAdminBookingStatus(args: {
  bookingId: string;
  action: "confirm" | "cancel";
  actor: string;
}) {
  const { row } = await fetchBookingRow(args.bookingId);

  if (!row) {
    throw new Error("Booking record not found.");
  }

  const nextStatus: BookingStatus =
    args.action === "confirm" ? "confirmed" : "cancelled";

  if (row.status === nextStatus) {
    return {
      success: true,
      message:
        nextStatus === "confirmed"
          ? "This booking is already confirmed."
          : "This booking is already cancelled.",
    } as const;
  }

  if (
    args.action === "cancel" &&
    row.status === "confirmed" &&
    !canCancelConfirmedBooking(row.checkin)
  ) {
    throw new Error(
      "Confirmed bookings can only be cancelled before the check-in date arrives.",
    );
  }

  if (
    args.action === "confirm" &&
    (await hasConfirmedBookingOverlap(
      row.room_slug,
      row.checkin,
      row.checkout,
      row.id,
    ))
  ) {
    throw new Error(
      "Another confirmed booking already covers these dates. Cancel or adjust the conflicting stay first.",
    );
  }

  const timestamp = new Date().toISOString();
  const updatePayload =
    args.action === "confirm"
      ? {
          status: "confirmed" satisfies BookingStatus,
          confirmed_at: timestamp,
          confirmed_by: args.actor,
          updated_at: timestamp,
        }
      : {
          status: "cancelled" satisfies BookingStatus,
          cancelled_at: timestamp,
          cancelled_by: args.actor,
          updated_at: timestamp,
        };

  const supabase = createServerSupabaseClient();
  const { error } = await supabase
    .from("bookings")
    .update(updatePayload)
    .eq("id", args.bookingId);

  if (error) {
    if (isMissingAdminSchema(error)) {
      throw new Error(getSchemaUpgradeMessage());
    }

    throw error;
  }

  try {
    await insertBookingHistory({
      bookingId: args.bookingId,
      action: "status_changed",
      fromStatus: row.status,
      toStatus: nextStatus,
      note:
        args.action === "confirm"
          ? "Booking confirmed by management."
          : "Booking cancelled by management.",
      actor: args.actor,
    });
  } catch (error) {
    if (isMissingAdminSchema(error as { message?: string })) {
      throw new Error(getSchemaUpgradeMessage());
    }

    throw error;
  }

  return {
    success: true,
    message:
      args.action === "confirm"
        ? "Booking confirmed and dates are now blocked on the calendar."
        : "Booking cancelled and removed from confirmed availability.",
  } as const;
}
