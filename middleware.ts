import { NextResponse, type NextRequest } from "next/server";
import {
  getAdminConfig,
  verifyAdminSessionToken,
} from "@/lib/admin-session";

function buildLoginUrl(request: NextRequest, error?: string) {
  const url = new URL("/admin/login", request.url);

  if (error) {
    url.searchParams.set("error", error);
  }

  return url;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminPage = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  const { isConfigured } = getAdminConfig();
  const session = await verifyAdminSessionToken(
    request.cookies.get("cirok-admin-session")?.value,
  );

  if (pathname === "/admin/login") {
    if (session) {
      return NextResponse.redirect(new URL("/admin/bookings", request.url));
    }

    return NextResponse.next();
  }

  if (!isConfigured) {
    if (isAdminApi) {
      return NextResponse.json(
        { success: false, error: "Admin access is not configured." },
        { status: 503 },
      );
    }

    return NextResponse.redirect(buildLoginUrl(request, "config"));
  }

  if (!session) {
    if (isAdminApi) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    return NextResponse.redirect(buildLoginUrl(request));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
