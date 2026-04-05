import { NextRequest, NextResponse } from "next/server";
import type { AvailabilityResponse, BookingApiResponse } from "@/types";
import { hasConfirmedBookingOverlap } from "@/lib/booking-availability";

export async function GET(request: NextRequest) {
  try {
    const packageSlug = request.nextUrl.searchParams.get("package");
    const checkin = request.nextUrl.searchParams.get("checkin");
    const checkout = request.nextUrl.searchParams.get("checkout");

    if (!packageSlug || !checkin || !checkout) {
      return NextResponse.json<BookingApiResponse>(
        { success: false, error: "Missing required query parameters" },
        { status: 400 },
      );
    }

    const overlap = await hasConfirmedBookingOverlap(packageSlug, checkin, checkout);

    return NextResponse.json<AvailabilityResponse>({
      available: !overlap,
    });
  } catch {
    return NextResponse.json<BookingApiResponse>(
      { success: false, error: "Internal error" },
      { status: 500 },
    );
  }
}
