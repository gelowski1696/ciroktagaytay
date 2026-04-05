"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type {
  AdminAuthState,
  AdminMutationState,
} from "@/app/admin/action-state";
import { clearAdminSession, getAdminSession, setAdminSession } from "@/lib/admin-auth";
import {
  buildGuestStatusEmail,
  getBookingEmailBranding,
  getInlineLogoAttachment,
} from "@/lib/booking-email";
import { createResendClient } from "@/lib/resend";
import {
  getAdminBookingById,
  updateAdminBookingNotes,
  updateAdminBookingStatus,
} from "@/lib/admin-bookings";
import { validateAdminCredentials } from "@/lib/admin-session";
import { formatDate, formatPHP } from "@/lib/utils";
import { adminNotesSchema, adminStatusSchema } from "@/lib/validations";

function revalidateAdminRoutes(bookingId: string) {
  revalidatePath("/admin/bookings");
  revalidatePath(`/admin/bookings/${bookingId}`);
}

async function sendGuestStatusNotification(args: {
  bookingId: string;
  status: "confirmed" | "cancelled";
}) {
  const booking = await getAdminBookingById(args.bookingId);

  if (!booking) {
    return;
  }

  const branding = await getBookingEmailBranding();
  const attachments = await getInlineLogoAttachment();
  const email = buildGuestStatusEmail(
    {
      referenceNumber: booking.reference,
      guestName: booking.name,
      guestEmail: booking.email,
      phone: booking.phone,
      packageName: booking.packageName,
      checkinLabel: formatDate(booking.checkin),
      checkoutLabel: formatDate(booking.checkout),
      guests: booking.guests,
      totalLabel: formatPHP(booking.totalPrice),
      notes: booking.notes?.trim() || "None",
    },
    args.status,
  );

  const resend = createResendClient();

  await resend.emails.send({
    from: branding.from,
    to: booking.email,
    replyTo: branding.replyTo,
    subject: email.subject,
    html: email.html,
    text: email.text,
    attachments,
  });
}

export async function loginAction(
  _previousState: AdminAuthState,
  formData: FormData,
) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const result = validateAdminCredentials(email, password);

  if (!result.success) {
    return {
      error: result.error,
    } satisfies AdminAuthState;
  }

  await setAdminSession(email);
  redirect("/admin/bookings");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function saveAdminNotesAction(
  _previousState: AdminMutationState,
  formData: FormData,
) {
  const parsed = adminNotesSchema.safeParse({
    bookingId: formData.get("bookingId"),
    adminNotes: formData.get("adminNotes"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Could not save admin notes.",
      success: null,
    } satisfies AdminMutationState;
  }

  const session = await getAdminSession();

  if (!session) {
    return {
      error: "Your admin session has expired. Sign in again to continue.",
      success: null,
    } satisfies AdminMutationState;
  }

  try {
    const result = await updateAdminBookingNotes({
      bookingId: parsed.data.bookingId,
      adminNotes: parsed.data.adminNotes,
      actor: session.email,
    });

    revalidateAdminRoutes(parsed.data.bookingId);

    return {
      error: null,
      success: result.message,
    } satisfies AdminMutationState;
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Could not save admin notes.",
      success: null,
    } satisfies AdminMutationState;
  }
}

export async function updateBookingStatusAction(
  _previousState: AdminMutationState,
  formData: FormData,
) {
  const parsed = adminStatusSchema.safeParse({
    bookingId: formData.get("bookingId"),
    action: formData.get("action"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Could not update booking status.",
      success: null,
    } satisfies AdminMutationState;
  }

  const session = await getAdminSession();

  if (!session) {
    return {
      error: "Your admin session has expired. Sign in again to continue.",
      success: null,
    } satisfies AdminMutationState;
  }

  try {
    const result = await updateAdminBookingStatus({
      bookingId: parsed.data.bookingId,
      action: parsed.data.action,
      actor: session.email,
    });

    revalidateAdminRoutes(parsed.data.bookingId);

    try {
      await sendGuestStatusNotification({
        bookingId: parsed.data.bookingId,
        status: parsed.data.action === "confirm" ? "confirmed" : "cancelled",
      });
    } catch {
      return {
        error: null,
        success: `${result.message} Guest status email could not be sent.`,
      } satisfies AdminMutationState;
    }

    return {
      error: null,
      success: result.message,
    } satisfies AdminMutationState;
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Could not update booking status.",
      success: null,
    } satisfies AdminMutationState;
  }
}
