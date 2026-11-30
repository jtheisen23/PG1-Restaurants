import { NextResponse, type NextRequest } from "next/server";
import { auth, authConfigured, isManager } from "@/auth";

const CREW_PREFIX = "/crew";
const MANAGE_PREFIX = "/manage";

/**
 * Gates the intranet. Fails closed: if Google SSO is not fully configured,
 * every protected route shows the locked page rather than its contents.
 */
export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected =
    pathname === CREW_PREFIX ||
    pathname.startsWith(`${CREW_PREFIX}/`) ||
    pathname === MANAGE_PREFIX ||
    pathname.startsWith(`${MANAGE_PREFIX}/`);

  if (!isProtected) return NextResponse.next();

  if (!authConfigured) {
    return NextResponse.rewrite(new URL("/locked", request.url));
  }

  const session = await auth();

  if (!session?.user?.email) {
    const signInUrl = new URL("/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  const wantsManage =
    pathname === MANAGE_PREFIX || pathname.startsWith(`${MANAGE_PREFIX}/`);

  if (wantsManage && !isManager(session.user.email)) {
    const denied = new URL(CREW_PREFIX, request.url);
    denied.searchParams.set("denied", "manage");
    return NextResponse.redirect(denied);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/crew/:path*", "/manage/:path*"],
};
