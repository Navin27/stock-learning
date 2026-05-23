import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import * as jose from "jose";

/**
 * Edge-compatible JWT check (jose). Protects learner + admin routes.
 */
const COOKIE = "sl_token";

async function isValidToken(token: string | undefined): Promise<boolean> {
  const secret = process.env.JWT_SECRET;
  if (!token || !secret || secret.length < 16) return false;
  try {
    const key = new TextEncoder().encode(secret);
    await jose.jwtVerify(token, key);
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req: NextRequest) {
  const token = req.cookies.get(COOKIE)?.value;
  const isAuthed = await isValidToken(token);

  const path = req.nextUrl.pathname;
  const needsAuth =
    path.startsWith("/dashboard") ||
    path.startsWith("/learn") ||
    path.startsWith("/tools/simulator");
  const adminPath = path.startsWith("/admin");

  if (needsAuth && !isAuthed) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (adminPath && !isAuthed) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/learn/:path*", "/admin/:path*", "/tools/simulator/:path*"],
};
