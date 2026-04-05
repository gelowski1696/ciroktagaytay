import { NextResponse } from "next/server";
import type { BookingApiResponse } from "@/types";
import { hasConfirmedBookingOverlap } from "@/lib/booking-availability";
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
    const bookingSummary = `
Reference: ${referenceNumber}
Guest: ${parsed.data.name}
Package: ${pkg.name}
Check-in: ${formatDate(parsed.data.checkin)}
Check-out: ${formatDate(parsed.data.checkout)}
Guests: ${parsed.data.guests}
Total: ${formatPHP(totalPrice)}
Phone: ${parsed.data.phone}
Notes: ${parsed.data.notes?.trim() || "None"}
`.trim();

    await Promise.all([
      resend.emails.send({
        from: "Cirok Tagaytay <onboarding@resend.dev>",
        to: parsed.data.email,
        subject: `Booking request received: ${referenceNumber}`,
        text: `Thank you for choosing Cirok Tagaytay.\n\nWe received your booking request and will review availability shortly.\n\n${bookingSummary}`,
      }),
      resend.emails.send({
        from: "Cirok Tagaytay <onboarding@resend.dev>",
        to: resortEmail,
        subject: `New booking request: ${referenceNumber}`,
        text: `A new booking request has been submitted.\n\n${bookingSummary}`,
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
