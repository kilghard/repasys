import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const url = request.nextUrl.clone();

  // Extract subdomain
  // Handle both production (id.repasys.be) and local dev (id.localhost:3000)
  const isLocalhost = hostname.includes("localhost");
  const parts = hostname.split(".");

  let subdomain: string | null = null;

  if (isLocalhost) {
    // e.g. id.localhost:3000
    if (parts.length > 1 && parts[0] !== "localhost") {
      subdomain = parts[0];
    }
  } else {
    // e.g. id.repasys.be
    if (parts.length > 2) {
      subdomain = parts[0];
    }
  }

  if (subdomain === "id") {
    // Rewrite to /id/... path
    url.pathname = `/id${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
};
