import { NextRequest, NextResponse } from "next/server";
import type {
  AvailabilityCalendarResponse,
  BookingApiResponse,
} from "@/types";
import {
  buildAvailabilityCalendarPayload,
  getConfirmedBookingRanges,
} from "@/lib/booking-availability";
import { toDateKey } from "@/lib/utils";

function getTodayDateKey() {
  return toDateKey(new Date());
}

export async function GET(request: NextRequest) {
  try {
    const packageSlug = request.nextUrl.searchParams.get("package");

    if (!packageSlug) {
      return NextResponse.json<BookingApiResponse>(
        { success: false, error: "Missing required query parameters" },
        { status: 400 },
      );
    }

    const ranges = await getConfirmedBookingRanges(packageSlug, {
      fromDate: getTodayDateKey(),
    });

    return NextResponse.json<AvailabilityCalendarResponse>(
      buildAvailabilityCalendarPayload(ranges),
    );
  } catch {
    return NextResponse.json<BookingApiResponse>(
      { success: false, error: "Internal error" },
      { status: 500 },
    );
  }
}
