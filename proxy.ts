import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "@/lib/session";

// Next.js 16 renamed `middleware.ts` to `proxy.ts` (functionality unchanged,
// now defaults to the Node.js runtime). This does an *optimistic* check only
// — every admin Server Action and page still calls verifySession()/DAL
// itself, since Proxy should never be the only line of defense.
const SESSION_COOKIE = "ils_admin_session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const isLoginRoute = pathname === "/admin/login";
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await decrypt(token);

  if (!session && !isLoginRoute) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (session && isLoginRoute) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
