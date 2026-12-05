import { NextResponse, type NextRequest } from "next/server";
import { auth, authConfigured } from "@/auth";
import { brandSlugFromManagePath, intranetIdForBrand } from "@/intranet-access";
import { manageCookieName, manageGateConfigured, manageTokenValid } from "@/manage-gate";

const CREW_PREFIX = "/crew";
const MANAGE_PREFIX = "/manage";
const UNLOCK_PATH = "/manage/unlock";

/**
 * Gates the intranet, with two different doors:
 *
 *   /crew/*          — Google Workspace SSO (@pg1restaurants.com).
 *   /manage/<brand>  — that brand's shared password, as the old sites had it.
 *
 * Both fail closed: if the relevant secrets are missing, the route shows the
 * locked page rather than its contents. The management pages also re-check
 * their cookie themselves (see src/lib/intranet-page.ts), so a path this
 * function reads differently from the router still can't render unguarded.
 */
export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const wantsManage =
    pathname === MANAGE_PREFIX || pathname.startsWith(`${MANAGE_PREFIX}/`);

  if (wantsManage) {
    // The brand picker and the unlock form hold nothing protected, and the
    // unlock form has to stay reachable or there's no way in.
    if (pathname === MANAGE_PREFIX || pathname === UNLOCK_PATH) {
      return NextResponse.next();
    }

    // Not a brand with a management area: nothing to protect, the page 404s.
    const slug = brandSlugFromManagePath(pathname);
    const scope = slug ? intranetIdForBrand(slug) : undefined;
    if (!scope) return NextResponse.next();

    if (!manageGateConfigured(scope)) {
      return NextResponse.rewrite(new URL("/locked", request.url));
    }

    const token = request.cookies.get(manageCookieName(scope))?.value;
    if (await manageTokenValid(scope, token)) return NextResponse.next();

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
