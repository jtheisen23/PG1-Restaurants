import { NextResponse, type NextRequest } from "next/server";
import { auth, authConfigured } from "@/auth";
import { MANAGE_COOKIE, manageGateConfigured, manageTokenValid } from "@/manage-gate";

const CREW_PREFIX = "/crew";
const MANAGE_PREFIX = "/manage";
const UNLOCK_PATH = "/manage/unlock";

/**
 * Gates the intranet, with two different doors:
 *
 *   /crew   — Google Workspace SSO (@pg1restaurants.com).
 *   /manage — a single shared password, as the old Wix site had it.
 *
 * Both fail closed: if the relevant secrets are missing, the route shows the
 * locked page rather than its contents.
 */
export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const wantsManage =
    pathname === MANAGE_PREFIX || pathname.startsWith(`${MANAGE_PREFIX}/`);

  if (wantsManage) {
    // The unlock form itself has to stay reachable, or there's no way in.
    if (pathname === UNLOCK_PATH) return NextResponse.next();

    if (!manageGateConfigured) {
      return NextResponse.rewrite(new URL("/locked", request.url));
    }

    const token = request.cookies.get(MANAGE_COOKIE)?.value;
    if (await manageTokenValid(token)) return NextResponse.next();

    const unlockUrl = new URL(UNLOCK_PATH, request.url);
    unlockUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(unlockUrl);
  }

  const wantsCrew =
    pathname === CREW_PREFIX || pathname.startsWith(`${CREW_PREFIX}/`);

  if (!wantsCrew) return NextResponse.next();

  if (!authConfigured) {
    return NextResponse.rewrite(new URL("/locked", request.url));
  }

  const session = await auth();

  if (!session?.user?.email) {
    const signInUrl = new URL("/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/crew/:path*", "/manage/:path*"],
};
