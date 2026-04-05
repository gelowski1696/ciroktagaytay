import { NextResponse } from "next/server";
import type { BookingApiResponse } from "@/types";
import { hasConfirmedBookingOverlap } from "@/lib/booking-availability";
import {
  buildGuestBookingEmail,
  buildResortBookingEmail,
  getBookingEmailBranding,
  getInlineLogoAttachment,
} from "@/lib/booking-email";
import { packages } from "@/data/packages";
import { createResendClient } from "@/lib/resend";
import { createServerSupabaseClient } from "@/lib/supabase";
import { calculateNights, formatDate, formatPHP, generateRef } from "@/lib/utils";
import { bookingSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json<BookingApiResponse>(
        { success: false, error: "Validation failed" },
        { status: 400 },
      );
    }

    const pkg = packages.find((item) => item.slug === parsed.data.packageSlug);

    if (!pkg) {
      return NextResponse.json<BookingApiResponse>(
        { success: false, error: "Selected package does not exist" },
        { status: 400 },
      );
    }

    const overlap = await hasConfirmedBookingOverlap(
      pkg.slug,
      parsed.data.checkin,
      parsed.data.checkout,
    );

    if (overlap) {
      return NextResponse.json<BookingApiResponse>(
        {
          success: false,
          error:
            "Those dates are no longer available. Please choose a different date range.",
        },
        { status: 409 },
      );
    }

    const nights = calculateNights(parsed.data.checkin, parsed.data.checkout);
    const totalPrice = pkg.price * nights;
    const referenceNumber = generateRef();
    const supabase = createServerSupabaseClient();

    const { error } = await supabase.from("bookings").insert({
      reference: referenceNumber,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      room_slug: pkg.slug,
      room_name: pkg.name,
      checkin: parsed.data.checkin,
      checkout: parsed.data.checkout,
      nights,
      guests: parsed.data.guests,
      total_price: totalPrice,
      notes: parsed.data.notes,
      status: "pending",
    });

    if (error) {
      throw error;
    }

    const resend = createResendClient();
    const resortEmail = process.env.RESORT_EMAIL ?? "ciroktagaytay@gmail.com";
    const checkinLabel = formatDate(parsed.data.checkin);
    const checkoutLabel = formatDate(parsed.data.checkout);
    const totalLabel = formatPHP(totalPrice);
    const notes = parsed.data.notes?.trim() || "None";
    const branding = await getBookingEmailBranding();
    const attachments = await getInlineLogoAttachment();
    const emailDetails = {
      referenceNumber,
      guestName: parsed.data.name,
      guestEmail: parsed.data.email,
      phone: parsed.data.phone,
      packageName: pkg.name,
      checkinLabel,
      checkoutLabel,
      guests: parsed.data.guests,
      totalLabel,
      notes,
    };
    const guestEmail = buildGuestBookingEmail(emailDetails);
    const resortNotification = buildResortBookingEmail(emailDetails);

    await Promise.all([
      resend.emails.send({
        from: branding.from,
        to: parsed.data.email,
        replyTo: branding.replyTo,
        subject: guestEmail.subject,
        html: guestEmail.html,
        text: guestEmail.text,
        attachments,
      }),
      resend.emails.send({
        from: branding.from,
        to: resortEmail,
        replyTo: branding.replyTo,
        subject: resortNotification.subject,
        html: resortNotification.html,
        text: resortNotification.text,
        attachments,
      }),
    ]);

    return NextResponse.json<BookingApiResponse>({
      success: true,
      referenceNumber,
    });
  } catch {
    return NextResponse.json<BookingApiResponse>(
      { success: false, error: "Internal error" },
      { status: 500 },
    );
  }
}
